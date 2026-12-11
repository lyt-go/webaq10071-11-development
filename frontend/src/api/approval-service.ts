import { SEED_ROWS } from '@/data/seed'
import { listRows } from '@/data/local-store'
import type { ActionResult, EntryRow } from '@/data/types'
import {
  approveNavigation,
  buildClaimDownload,
  claimableLicensesForPath,
  createClaim,
  fulfillClaim,
  navigationCandidates,
  publicReport,
  revokeLicense,
  unapprovedNavigationCount,
  unapprovedNavigations,
  verifyClaimReceipt,
  type ClaimDownload,
  type ClaimRequest,
  type NavigationCandidate,
  type ReceiptVerification,
  type ReleaseLicense,
} from '@/domain/approval'

// 发布许可与领取申请各自独立持久化，刷新、重开浏览器后仍在。
export const LICENSE_STORE_KEY = 'load-timeline:release-licenses'
export const CLAIM_STORE_KEY = 'load-timeline:release-claims'
export const SUMMARY_MODULE_KEY = 'summary'

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T
}

function readStore<T>(storageKey: string, seed: T[]): T[] {
  if (typeof window === 'undefined' || !window.localStorage) {
    return clone(seed)
  }
  const raw = window.localStorage.getItem(storageKey)
  if (!raw) {
    window.localStorage.setItem(storageKey, JSON.stringify(seed))
    return clone(seed)
  }
  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as T[]) : clone(seed)
  } catch {
    window.localStorage.setItem(storageKey, JSON.stringify(seed))
    return clone(seed)
  }
}

function writeStore<T>(storageKey: string, rows: T[]): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(storageKey, JSON.stringify(rows))
  }
}

let licenseCache: ReleaseLicense[] | null = null
let claimCache: ClaimRequest[] | null = null

export function listLicenses(): ReleaseLicense[] {
  if (licenseCache === null) {
    licenseCache = readStore(LICENSE_STORE_KEY, SEED_ROWS[LICENSE_STORE_KEY] as ReleaseLicense[] ?? [])
  }
  return licenseCache
}

function persistLicenses(licenses: ReleaseLicense[]): void {
  licenseCache = licenses
  writeStore(LICENSE_STORE_KEY, licenses)
}

export function listClaims(): ClaimRequest[] {
  if (claimCache === null) {
    claimCache = readStore(CLAIM_STORE_KEY, SEED_ROWS[CLAIM_STORE_KEY] as ClaimRequest[] ?? [])
  }
  return claimCache
}

function persistClaims(claims: ClaimRequest[]): void {
  claimCache = claims
  writeStore(CLAIM_STORE_KEY, claims)
}

export function resetReleaseStores(): void {
  licenseCache = null
  claimCache = null
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(LICENSE_STORE_KEY)
    window.localStorage.removeItem(CLAIM_STORE_KEY)
  }
}

function summaries(): EntryRow[] {
  return listRows(SUMMARY_MODULE_KEY)
}

function nowIso(): string {
  return new Date().toISOString()
}

// ========== 审批页：按原次导航批准 / 撤回 ==========

export function listNavigationApprovals(pagePath = ''): NavigationCandidate[] {
  return navigationCandidates(summaries(), listLicenses(), pagePath)
}

export function approveSummary(summaryId: number, approvedBy: string, note: string): ActionResult {
  const outcome = approveNavigation({
    summaries: summaries(),
    licenses: listLicenses(),
    summaryId,
    approvedBy,
    note,
    now: nowIso(),
  })
  if (outcome.result.ok) persistLicenses(outcome.licenses)
  return outcome.result
}

export function revokeLicenseById(licenseId: number, revokedBy: string): ActionResult {
  const outcome = revokeLicense({ licenses: listLicenses(), licenseId, revokedBy, now: nowIso() })
  if (outcome.result.ok) persistLicenses(outcome.licenses)
  return outcome.result
}

// ========== 公开报告页：申请、候选许可、领取 ==========

export function listPublicReport(): NavigationCandidate[] {
  return publicReport(summaries(), listLicenses())
}

export function listUnapprovedNavigations(pagePath = ''): NavigationCandidate[] {
  return unapprovedNavigations(summaries(), listLicenses(), pagePath)
}

export function countUnapproved(pagePath?: string): number {
  return unapprovedNavigationCount(summaries(), listLicenses(), pagePath)
}

export function submitClaim(
  pagePath: string,
  releaseRound: string,
  claimant: string,
  note: string,
): ActionResult {
  const outcome = createClaim({
    claims: listClaims(),
    pagePath,
    releaseRound,
    claimant,
    note,
    now: nowIso(),
  })
  if (outcome.result.ok) persistClaims(outcome.claims)
  return outcome.result
}

export function candidatesForClaim(claim: ClaimRequest): ReleaseLicense[] {
  return claimableLicensesForPath(listLicenses(), claim.pagePath)
}

export function fulfillClaimRequest(claimId: number, licenseId: number): ActionResult {
  const outcome = fulfillClaim({
    claims: listClaims(),
    licenses: listLicenses(),
    summaries: summaries(),
    claimId,
    licenseId,
    now: nowIso(),
  })
  if (outcome.result.ok) persistClaims(outcome.claims)
  return outcome.result
}

export function verifyReceipt(claimId: number): ReceiptVerification | ActionResult {
  const claim = listClaims().find((item) => item.id === claimId)
  if (!claim) return { ok: false, message: '没有找到这份领取申请' }
  return verifyClaimReceipt(claim, listLicenses(), summaries())
}

export function downloadClaim(claimId: number): { result: ActionResult; download?: ClaimDownload } {
  const claim = listClaims().find((item) => item.id === claimId)
  if (!claim) return { result: { ok: false, message: '没有找到这份领取申请' } }
  const outcome = buildClaimDownload(claim, listLicenses(), summaries(), nowIso())
  if (!outcome.result.ok || !outcome.download) return { result: outcome.result }
  const blob = new Blob([outcome.download.content], { type: 'application/json;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = outcome.download.filename
  document.body.appendChild(anchor)
  anchor.click()
  document.body.removeChild(anchor)
  URL.revokeObjectURL(url)
  return { result: outcome.result }
}

// 汇总统计：审批页卡片与公开报告页卡片共用。
export function approvalStats() {
  const licenses = listLicenses()
  const claims = listClaims()
  const rows = summaries()
  return {
    navigationTotal: rows.length,
    approvedNavigation: rows.filter((row) =>
      licenses.some((license) => license.summaryId === Number(row.id) && license.status === '有效'),
    ).length,
    activeLicense: licenses.filter((license) => license.status === '有效').length,
    revokedLicense: licenses.filter((license) => license.status === '已撤回').length,
    waitingClaim: claims.filter((claim) => claim.status === '等候中').length,
    fulfilledClaim: claims.filter((claim) => claim.status === '已领取').length,
    unapprovedNavigation: unapprovedNavigationCount(rows, licenses),
  }
}

// 让「重置全部数据」一并清掉两个新存储。
export function removeReleaseStorage(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(LICENSE_STORE_KEY)
    window.localStorage.removeItem(CLAIM_STORE_KEY)
  }
  licenseCache = null
  claimCache = null
}
