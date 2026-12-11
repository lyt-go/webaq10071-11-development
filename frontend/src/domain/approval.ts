import type { ActionResult, EntryRow } from '@/data/types'

// 页面性能摘要发布审批领域模型。
// 一次「发布许可」只绑定一次原次导航采样（聚合分析模块的一条记录），
// 同一路径多次导航各自持有独立许可，撤回其中一笔不影响另一笔。

export type LicenseStatus = '有效' | '已撤回'
export type ClaimStatus = '等候中' | '已领取'

export interface ReleaseLicense {
  id: number
  licenseNo: string
  pagePath: string
  /** 原次导航采样，指向 summary 模块某条记录的 id */
  summaryId: number
  /** 领取回执上冗余的登记编号，方便与采样原件核对 */
  registrationNo: string
  /** 采样所属版本，同一路径的 show-A / show-B 靠它区分 */
  showVersion: string
  status: LicenseStatus
  approvedAt: string
  approvedBy: string
  revokedAt: string
  revokedBy: string
  note: string
}

export interface ClaimSnapshot {
  licenseNo: string
  licenseId: number
  /** 领取时刻许可的状态，许可之后撤回也不改写这份历史记录 */
  licenseStatusAtFulfillment: LicenseStatus
  summary: {
    id: number
    页面路径: string
    采样次数: string
    中位耗时: string
    登记编号: string
    生效版本: string
    负责人: string
    附注: string
  }
}

export interface ClaimRequest {
  id: number
  claimNo: string
  /** 按页面路径申请，申请本身不预选任何一次导航 */
  pagePath: string
  releaseRound: string
  requestedAt: string
  claimant: string
  status: ClaimStatus
  /** 领取时刻才绑定具体许可与原次采样 */
  licenseId: number | null
  summaryId: number | null
  fulfilledAt: string
  note: string
  snapshot: ClaimSnapshot | null
}

export interface NavigationCandidate {
  row: EntryRow
  pagePath: string
  registrationNo: string
  showVersion: string
  median: number
  samples: number
  activeLicense: ReleaseLicense | null
  /** 该次导航是否持有当前仍有效的批准 */
  claimable: boolean
}

const SNAPSHOT_FIELDS = ['页面路径', '采样次数', '中位耗时', '登记编号', '生效版本', '负责人', '附注'] as const

function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => Math.max(max, Number(item.id) || 0), 0) + 1
}

function padNo(value: number): string {
  return String(value).padStart(4, '0')
}

export function navigationOf(row: EntryRow): {
  pagePath: string
  registrationNo: string
  showVersion: string
  median: number
  samples: number
} {
  return {
    pagePath: String(row['页面路径'] ?? ''),
    registrationNo: String(row['登记编号'] ?? ''),
    showVersion: String(row['生效版本'] ?? ''),
    median: Number(row['中位耗时']) || 0,
    samples: Number(row['采样次数']) || 0,
  }
}

function activeLicenseFor(licenses: ReleaseLicense[], summaryId: number): ReleaseLicense | null {
  return licenses.find((license) => license.summaryId === summaryId && license.status === '有效') ?? null
}

/** 汇总每次导航采样及其当前许可状态；可按页面路径过滤。 */
export function navigationCandidates(
  summaries: EntryRow[],
  licenses: ReleaseLicense[],
  pagePath?: string,
): NavigationCandidate[] {
  const keyword = pagePath?.trim() ?? ''
  return summaries
    .filter((row) => keyword === '' || String(row['页面路径'] ?? '').includes(keyword))
    .map((row) => {
      const nav = navigationOf(row)
      const activeLicense = activeLicenseFor(licenses, Number(row.id))
      return { row, ...nav, activeLicense, claimable: activeLicense !== null }
    })
}

/** 公开报告只收录持有有效许可的导航，未独立获批的测量绝不混进来。 */
export function publicReport(
  summaries: EntryRow[],
  licenses: ReleaseLicense[],
): NavigationCandidate[] {
  return navigationCandidates(summaries, licenses).filter((candidate) => candidate.claimable)
}

/** 给定路径下没有有效许可的导航数量，公开页面要把它们与已批准结果分开列示。 */
export function unapprovedNavigationCount(
  summaries: EntryRow[],
  licenses: ReleaseLicense[],
  pagePath?: string,
): number {
  return navigationCandidates(summaries, licenses, pagePath).filter((candidate) => !candidate.claimable).length
}

export function unapprovedNavigations(
  summaries: EntryRow[],
  licenses: ReleaseLicense[],
  pagePath?: string,
): NavigationCandidate[] {
  return navigationCandidates(summaries, licenses, pagePath).filter((candidate) => !candidate.claimable)
}

/** 一次申请可领取的许可：同一路径下当前全部有效许可，不预选、领取时任选一笔。 */
export function claimableLicensesForPath(
  licenses: ReleaseLicense[],
  pagePath: string,
): ReleaseLicense[] {
  return licenses.filter((license) => license.status === '有效' && license.pagePath === pagePath.trim())
}

export interface ApproveInput {
  summaries: EntryRow[]
  licenses: ReleaseLicense[]
  summaryId: number
  approvedBy: string
  note: string
  now: string
}

/** 按原次导航批准：每次导航各自发一笔许可，同一路径可以并存多笔有效批准。 */
export function approveNavigation(input: ApproveInput): {
  result: ActionResult
  licenses: ReleaseLicense[]
  license?: ReleaseLicense
} {
  const row = input.summaries.find((item) => Number(item.id) === input.summaryId)
  if (!row) {
    return { result: { ok: false, message: '没有找到该次导航采样，无法批准' }, licenses: input.licenses }
  }
  if (activeLicenseFor(input.licenses, input.summaryId)) {
    return {
      result: { ok: false, message: '该次导航已存在有效批准，不能重复发放许可' },
      licenses: input.licenses,
    }
  }
  const nav = navigationOf(row)
  const id = nextId(input.licenses)
  const license: ReleaseLicense = {
    id,
    licenseNo: `LIC-${padNo(id)}`,
    pagePath: nav.pagePath,
    summaryId: Number(row.id),
    registrationNo: nav.registrationNo,
    showVersion: nav.showVersion,
    status: '有效',
    approvedAt: input.now,
    approvedBy: input.approvedBy.trim() || '审批人员',
    revokedAt: '',
    revokedBy: '',
    note: input.note.trim(),
  }
  return {
    result: { ok: true, message: `已按原次导航 ${nav.registrationNo}（${nav.showVersion}）发放许可 ${license.licenseNo}` },
    licenses: [...input.licenses, license],
    license,
  }
}

export interface RevokeInput {
  licenses: ReleaseLicense[]
  licenseId: number
  revokedBy: string
  now: string
}

/** 撤回一笔许可；同路径其它导航的许可保持有效。 */
export function revokeLicense(input: RevokeInput): { result: ActionResult; licenses: ReleaseLicense[] } {
  const index = input.licenses.findIndex((item) => item.id === input.licenseId)
  if (index < 0) {
    return { result: { ok: false, message: '没有找到这笔发布许可' }, licenses: input.licenses }
  }
  const target = input.licenses[index]
  if (target.status !== '有效') {
    return { result: { ok: false, message: `许可 ${target.licenseNo} 已撤回，不能重复撤回` }, licenses: input.licenses }
  }
  const revoked: ReleaseLicense = {
    ...target,
    status: '已撤回',
    revokedAt: input.now,
    revokedBy: input.revokedBy.trim() || '审批人员',
  }
  const next = [...input.licenses]
  next[index] = revoked
  return {
    result: { ok: true, message: `许可 ${target.licenseNo}（${target.showVersion}）已撤回，同路径其它批准不受影响` },
    licenses: next,
  }
}

export interface CreateClaimInput {
  claims: ClaimRequest[]
  pagePath: string
  releaseRound: string
  claimant: string
  note: string
  now: string
}

/** 登记领取申请：只认页面路径与本轮发布，不绑定任何一次具体导航。 */
export function createClaim(input: CreateClaimInput): {
  result: ActionResult
  claims: ClaimRequest[]
  claim?: ClaimRequest
} {
  const pagePath = input.pagePath.trim()
  if (!pagePath.startsWith('/')) {
    return { result: { ok: false, message: '页面路径必须以「/」开头' }, claims: input.claims }
  }
  if (!input.releaseRound.trim()) {
    return { result: { ok: false, message: '需要填写本轮发布标识' }, claims: input.claims }
  }
  const id = nextId(input.claims)
  const claim: ClaimRequest = {
    id,
    claimNo: `CLM-${padNo(id)}`,
    pagePath,
    releaseRound: input.releaseRound.trim(),
    requestedAt: input.now,
    claimant: input.claimant.trim() || '发布领取人',
    status: '等候中',
    licenseId: null,
    summaryId: null,
    fulfilledAt: '',
    note: input.note.trim(),
    snapshot: null,
  }
  return {
    result: { ok: true, message: `申请 ${claim.claimNo} 已登记，等候该页面的有效批准，申请未预选任何导航` },
    claims: [...input.claims, claim],
    claim,
  }
}

export interface FulfillInput {
  claims: ClaimRequest[]
  licenses: ReleaseLicense[]
  summaries: EntryRow[]
  claimId: number
  licenseId: number
  now: string
}

/** 领取：从同路径当前有效许可中选定一笔，把许可回执与原次采样快照钉在申请上。 */
export function fulfillClaim(input: FulfillInput): {
  result: ActionResult
  claims: ClaimRequest[]
  claim?: ClaimRequest
} {
  const claim = input.claims.find((item) => item.id === input.claimId)
  if (!claim) {
    return { result: { ok: false, message: '没有找到这份领取申请' }, claims: input.claims }
  }
  if (claim.status !== '等候中') {
    return { result: { ok: false, message: `申请 ${claim.claimNo} 已领取，不能重复领取` }, claims: input.claims }
  }
  const license = input.licenses.find((item) => item.id === input.licenseId)
  if (!license) {
    return { result: { ok: false, message: '没有找到所选发布许可' }, claims: input.claims }
  }
  if (license.status !== '有效') {
    return { result: { ok: false, message: `许可 ${license.licenseNo} 已撤回，不能凭它领取` }, claims: input.claims }
  }
  if (license.pagePath !== claim.pagePath) {
    return {
      result: { ok: false, message: `许可 ${license.licenseNo} 属于 ${license.pagePath}，与申请路径 ${claim.pagePath} 不一致` },
      claims: input.claims,
    }
  }
  const row = input.summaries.find((item) => Number(item.id) === license.summaryId)
  if (!row) {
    return { result: { ok: false, message: '许可指向的原次导航采样已不存在，无法领取' }, claims: input.claims }
  }
  const snapshot: ClaimSnapshot = {
    licenseNo: license.licenseNo,
    licenseId: license.id,
    licenseStatusAtFulfillment: license.status,
    summary: {
      id: Number(row.id),
      页面路径: String(row['页面路径'] ?? ''),
      采样次数: String(row['采样次数'] ?? ''),
      中位耗时: String(row['中位耗时'] ?? ''),
      登记编号: String(row['登记编号'] ?? ''),
      生效版本: String(row['生效版本'] ?? ''),
      负责人: String(row['负责人'] ?? ''),
      附注: String(row['附注'] ?? ''),
    },
  }
  const fulfilled: ClaimRequest = {
    ...claim,
    status: '已领取',
    licenseId: license.id,
    summaryId: license.summaryId,
    fulfilledAt: input.now,
    snapshot,
  }
  return {
    result: {
      ok: true,
      message: `申请 ${claim.claimNo} 已领取 ${license.licenseNo} 对应的 ${snapshot.summary.登记编号}（${snapshot.summary.生效版本}），回执与原次采样已绑定`,
    },
    claims: input.claims.map((item) => (item.id === claim.id ? fulfilled : item)),
    claim: fulfilled,
  }
}

export interface ReceiptVerification {
  ok: boolean
  message: string
  claimNo: string
  licenseNo: string
  currentLicenseStatus: LicenseStatus | '未找到'
  /** 下载内容是否与领取时钉住的原次采样完全一致 */
  contentMatchesReceipt: boolean
  /** 本下载中未批准导航的条数；合法回执下载恒为 0 */
  unapprovedNavigationCount: number
  /** 许可当前已撤回，但领取当时合法，历史摘要仍可核查 */
  historicalApproval: boolean
}

/** 核验一份已领取申请的许可回执与下载内容是否对得上。 */
export function verifyClaimReceipt(
  claim: ClaimRequest,
  licenses: ReleaseLicense[],
  summaries: EntryRow[],
): ReceiptVerification {
  const base: ReceiptVerification = {
    ok: false,
    message: '',
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot?.licenseNo ?? '',
    currentLicenseStatus: '未找到',
    contentMatchesReceipt: false,
    unapprovedNavigationCount: 1,
    historicalApproval: false,
  }
  if (claim.status !== '已领取' || !claim.snapshot || claim.licenseId === null || claim.summaryId === null) {
    return { ...base, message: '申请尚未领取，没有可核验的许可回执' }
  }
  const license = licenses.find((item) => item.id === claim.licenseId)
  const currentStatus: LicenseStatus | '未找到' = license ? license.status : '未找到'
  const row = summaries.find((item) => Number(item.id) === claim.summaryId)
  const contentMatchesReceipt =
    !!row &&
    SNAPSHOT_FIELDS.every((field) => String(row[field] ?? '') === claim.snapshot!.summary[field]) &&
    Number(row.id) === claim.snapshot.summary.id

  const approvedAtFulfillment = claim.snapshot.licenseStatusAtFulfillment === '有效'
  const unapprovedNavigationCount = approvedAtFulfillment ? 0 : 1
  const historicalApproval = approvedAtFulfillment && currentStatus !== '有效'

  const ok = contentMatchesReceipt && approvedAtFulfillment
  let message: string
  if (!contentMatchesReceipt) {
    message = '下载内容与许可回执指向的原次采样不一致，已拦截'
  } else if (currentStatus === '有效') {
    message = `回执 ${claim.snapshot.licenseNo} 当前仍有效，下载内容与原次采样 ${claim.snapshot.summary.登记编号} 对得上`
  } else if (historicalApproval) {
    message = `许可 ${claim.snapshot.licenseNo} 现已${currentStatus}，但领取当时有效；历史批准与原次采样 ${claim.snapshot.summary.登记编号} 仍可核查，下载不会关联到其它导航`
  } else {
    message = `许可 ${claim.snapshot.licenseNo} 在领取时即非有效状态，该回执不能作为批准结果`
  }
  return {
    ok,
    message,
    claimNo: claim.claimNo,
    licenseNo: claim.snapshot.licenseNo,
    currentLicenseStatus: currentStatus,
    contentMatchesReceipt,
    unapprovedNavigationCount,
    historicalApproval,
  }
}

export interface ClaimDownload {
  filename: string
  content: string
  verification: ReceiptVerification
}

/** 正式下载：内容只取回执钉住的那一次采样，未批准导航数为零才放行。 */
export function buildClaimDownload(
  claim: ClaimRequest,
  licenses: ReleaseLicense[],
  summaries: EntryRow[],
  now: string,
): { result: ActionResult; download?: ClaimDownload } {
  const verification = verifyClaimReceipt(claim, licenses, summaries)
  if (!verification.ok) {
    return { result: { ok: false, message: verification.message } }
  }
  const payload = {
    artifact: '页面性能摘要发布下载',
    downloadedAt: now,
    receipt: {
      claimNo: claim.claimNo,
      licenseNo: verification.licenseNo,
      licenseId: claim.licenseId,
      summaryId: claim.summaryId,
      releaseRound: claim.releaseRound,
      claimant: claim.claimant,
      requestedAt: claim.requestedAt,
      fulfilledAt: claim.fulfilledAt,
      licenseStatusAtFulfillment: claim.snapshot!.licenseStatusAtFulfillment,
      currentLicenseStatus: verification.currentLicenseStatus,
      historicalApproval: verification.historicalApproval,
    },
    content: claim.snapshot!.summary,
    verification: {
      ok: verification.ok,
      message: verification.message,
      contentMatchesReceipt: verification.contentMatchesReceipt,
      currentLicenseStatus: verification.currentLicenseStatus,
      unapprovedNavigationCount: verification.unapprovedNavigationCount,
    },
  }
  return {
    result: { ok: true, message: verification.message },
    download: {
      filename: `performance-summary-${claim.claimNo}-${claim.snapshot!.summary.登记编号}.json`,
      content: `${JSON.stringify(payload, null, 2)}\n`,
      verification,
    },
  }
}
