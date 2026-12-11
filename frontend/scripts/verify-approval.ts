/* 端到端核验发布审批领域规则，不依赖浏览器 DOM。 */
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
  type ClaimRequest,
  type ReleaseLicense,
} from '../src/domain/approval'
import type { EntryRow } from '../src/data/types'

let failures = 0
function check(name: string, condition: boolean, detail = ''): void {
  if (condition) {
    console.log(`PASS  ${name}`)
  } else {
    failures += 1
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`)
  }
}

function row(id: number, version: string, reg: string, median: number, status: string): EntryRow {
  return {
    id,
    status,
    pending: status !== '已确认',
    abnormal: false,
    页面路径: '/campaign/launch',
    采样次数: '120',
    中位耗时: String(median),
    登记编号: reg,
    负责人: '王鹏',
    生效版本: version,
    附注: `${version} 采样`,
  }
}

const summaryA = row(1, 'show-A', 'SUMM-0005', 3400, '已确认')
const summaryB = row(2, 'show-B', 'SUMM-0006', 2600, '待确认') // 更快但先不批
const summaries: EntryRow[] = [summaryA, summaryB]

// ========== 场景一：先批 show-A，等候期间另一窗口独立批 show-B ==========
console.log('\n[场景一] 两笔批准同时可用，申请不预选导航，领取时任选，下载与回执对上')

let licenses: ReleaseLicense[] = []
let claims: ClaimRequest[] = []

const approveA = approveNavigation({
  summaries,
  licenses,
  summaryId: 1,
  approvedBy: '周岚',
  note: '批准 show-A',
  now: '2026-12-08T10:00:00.000Z',
})
check('show-A 批准成功', approveA.result.ok, approveA.result.message)
licenses = approveA.licenses

const duplicate = approveNavigation({
  summaries,
  licenses,
  summaryId: 1,
  approvedBy: '周岚',
  note: '重复批准',
  now: '2026-12-08T11:00:00.000Z',
})
check('同一导航不能重复发放有效许可', !duplicate.result.ok && duplicate.licenses.length === 1, duplicate.result.message)

const claimOutcome = createClaim({
  claims,
  pagePath: '/campaign/launch',
  releaseRound: '2026年12月发布',
  claimant: '发布人陈昊',
  note: '不预选导航',
  now: '2026-12-10T09:00:00.000Z',
})
check('领取申请登记成功且未预选导航', claimOutcome.result.ok && claimOutcome.claim!.summaryId === null && claimOutcome.claim!.licenseId === null)
claims = claimOutcome.claims
const waitingClaim = claimOutcome.claim!

// 等候期间，另一窗口对 show-B 的不同版本另行独立批准
const approveB = approveNavigation({
  summaries,
  licenses,
  summaryId: 2,
  approvedBy: '审批人员林悦',
  note: '另一窗口独立批准 show-B',
  now: '2026-12-10T10:30:00.000Z',
})
check('show-B 独立批准成功且不覆盖 show-A', approveB.result.ok && approveB.licenses.length === 2)
licenses = approveB.licenses
check('show-A 许可在 show-B 批准后仍然有效', licenses[0].status === '有效' && licenses[1].status === '有效')
check('申请在等候期间始终不绑定具体导航', waitingClaim.summaryId === null && waitingClaim.status === '等候中')

const available = claimableLicensesForPath(licenses, '/campaign/launch')
check('同路径两笔许可同时可领取', available.length === 2)

// 领取时选择申请时已有许可的 show-A
const fulfillA = fulfillClaim({
  claims,
  licenses,
  summaries,
  claimId: waitingClaim.id,
  licenseId: licenses[0].id,
  now: '2026-12-10T14:00:00.000Z',
})
check('凭 show-A 许可领取成功', fulfillA.result.ok, fulfillA.result.message)
claims = fulfillA.claims
const claimA = fulfillA.claim!

// 另一笔许可仍在原批准中可回查
const licenseBStillThere = licenses.find((l) => l.id === 2)
check('未选用的 show-B 许可仍保留且有效可回查', !!licenseBStillThere && licenseBStillThere!.status === '有效')

const verifyA = verifyClaimReceipt(claimA, licenses, summaries)
check('回执核验通过、内容与原次采样一致', verifyA.ok && verifyA.contentMatchesReceipt, verifyA.message)
check('正式下载中未批准导航数为零', verifyA.unapprovedNavigationCount === 0)

const downloadA = buildClaimDownload(claimA, licenses, summaries, '2026-12-10T15:00:00.000Z')
check('show-A 下载成功', downloadA.result.ok && !!downloadA.download, downloadA.result.message)
const payloadA = JSON.parse(downloadA.download!.content)
check('下载内容就是回执钉住的 show-A 原次采样',
  payloadA.content.登记编号 === 'SUMM-0005' && payloadA.content.生效版本 === 'show-A'
  && payloadA.receipt.licenseNo === 'LIC-0001' && payloadA.verification.unapprovedNavigationCount === 0)
check('下载文件名带申请号与采样编号', downloadA.download!.filename === 'performance-summary-CLM-0001-SUMM-0005.json')

// 也允许领取前采用后来独立批准的 show-B：第二份申请选 show-B
const claim2 = createClaim({
  claims,
  pagePath: '/campaign/launch',
  releaseRound: '2026年12月发布',
  claimant: '发布人陈昊',
  note: '',
  now: '2026-12-10T16:00:00.000Z',
})
claims = claim2.claims
const fulfillB = fulfillClaim({
  claims,
  licenses,
  summaries,
  claimId: claim2.claim!.id,
  licenseId: 2,
  now: '2026-12-10T16:30:00.000Z',
})
check('可改领后来独立批准的 show-B', fulfillB.result.ok, fulfillB.result.message)
claims = fulfillB.claims
const payloadB = JSON.parse(buildClaimDownload(fulfillB.claim!, licenses, summaries, '2026-12-10T17:00:00.000Z').download!.content)
check('show-B 下载内容与许可回执对上',
  payloadB.content.登记编号 === 'SUMM-0006' && payloadB.content.生效版本 === 'show-B' && payloadB.receipt.licenseNo === 'LIC-0002')

const report = publicReport(summaries, licenses)
check('公开报告同时收录两次导航且各自挂自己的许可',
  report.length === 2 && report.every((c) => c.claimable)
  && report.find((c) => c.showVersion === 'show-A')!.activeLicense!.licenseNo === 'LIC-0001'
  && report.find((c) => c.showVersion === 'show-B')!.activeLicense!.licenseNo === 'LIC-0002')

// 撤回其中一笔不影响另一笔
const revoked = revokeLicense({ licenses, licenseId: 1, revokedBy: '周岚', now: '2026-12-11T09:00:00.000Z' })
check('撤回 show-A 许可成功', revoked.result.ok && revoked.licenses[0].status === '已撤回')
check('撤回 show-A 不波及 show-B 许可', revoked.licenses[1].status === '有效')

// ========== 场景二：只批 A、随后撤回 A，B 始终未独立获批 ==========
console.log('\n[场景二] 唯一许可撤回后，show-B 不得作为已批准结果；历史合法领取仍可核查')

let licenses2: ReleaseLicense[] = []
let claims2: ClaimRequest[] = []

const a2 = approveNavigation({
  summaries,
  licenses: licenses2,
  summaryId: 1,
  approvedBy: '周岚',
  note: '',
  now: '2026-12-01T09:00:00.000Z',
})
licenses2 = a2.licenses

// 撤回前合法领取 show-A 历史摘要
const historicalClaimOutcome = createClaim({
  claims: claims2,
  pagePath: '/campaign/launch',
  releaseRound: '2026年11月发布',
  claimant: '发布人陈昊',
  note: '',
  now: '2026-12-02T11:00:00.000Z',
})
claims2 = historicalClaimOutcome.claims
const historicalFulfill = fulfillClaim({
  claims: claims2,
  licenses: licenses2,
  summaries,
  claimId: historicalClaimOutcome.claim!.id,
  licenseId: licenses2[0].id,
  now: '2026-12-02T15:30:00.000Z',
})
check('撤回前 show-A 历史领取合法', historicalFulfill.result.ok, historicalFulfill.result.message)
claims2 = historicalFulfill.claims
const historical = historicalFulfill.claim!

const revokeA = revokeLicense({ licenses: licenses2, licenseId: 1, revokedBy: '周岚', now: '2026-12-05T16:40:00.000Z' })
licenses2 = revokeA.licenses
check('show-A 许可已撤回', revokeA.result.ok && licenses2[0].status === '已撤回')

// 公开页面：show-B 不能作为已批准结果
const publicAfterRevoke = publicReport(summaries, licenses2)
check('撤回后公开报告不收录任何导航（show-B 未获批）', publicAfterRevoke.length === 0)
const unapproved = unapprovedNavigations(summaries, licenses2)
check('未批准清单同时包含被撤回的 A 与从未获批的 B',
  unapproved.length === 2 && unapproved.some((c) => c.showVersion === 'show-B' && !c.claimable))
check('未批准导航计数为 2', unapprovedNavigationCount(summaries, licenses2, '/campaign/launch') === 2)
const candidateB = navigationCandidates(summaries, licenses2).find((c) => c.showVersion === 'show-B')!
check('show-B 明确标记为不可领取', candidateB.claimable === false && candidateB.activeLicense === null)

// 实际下载：新申请在许可撤回后无可选许可，不能把 show-B 当批准结果下载
const waitingOutcome = createClaim({
  claims: claims2,
  pagePath: '/campaign/launch',
  releaseRound: '2026年12月发布',
  claimant: '发布人陈昊',
  note: '',
  now: '2026-12-06T09:00:00.000Z',
})
claims2 = waitingOutcome.claims
const noCandidates = claimableLicensesForPath(licenses2, '/campaign/launch')
check('撤回后同路径没有任何可领取许可', noCandidates.length === 0)
const fulfillAfterRevoke = fulfillClaim({
  claims: claims2,
  licenses: licenses2,
  summaries,
  claimId: waitingOutcome.claim!.id,
  licenseId: 1,
  now: '2026-12-06T10:00:00.000Z',
})
check('不能凭已撤回的许可领取 show-B', !fulfillAfterRevoke.result.ok, fulfillAfterRevoke.result.message)
const waitingDownload = buildClaimDownload(waitingOutcome.claim!, licenses2, summaries, '2026-12-06T10:01:00.000Z')
check('等候中的申请没有回执，下载被拦截', !waitingDownload.result.ok && !waitingDownload.download)

// 已合法领取的 show-A 历史摘要：仍能核查当时批准与原次采样
const verifyHistorical = verifyClaimReceipt(historical, licenses2, summaries)
check('历史回执核验通过且标记为历史批准',
  verifyHistorical.ok && verifyHistorical.historicalApproval
  && verifyHistorical.currentLicenseStatus === '已撤回'
  && verifyHistorical.contentMatchesReceipt, verifyHistorical.message)
const historicalDownload = buildClaimDownload(historical, licenses2, summaries, '2026-12-11T08:00:00.000Z')
check('许可撤回后重新打开的历史下载仍放行', historicalDownload.result.ok, historicalDownload.result.message)
const historicalPayload = JSON.parse(historicalDownload.download!.content)
check('历史下载不会关联错来源：内容仍是 show-A 而非 show-B',
  historicalPayload.content.登记编号 === 'SUMM-0005'
  && historicalPayload.content.生效版本 === 'show-A'
  && historicalPayload.receipt.licenseNo === 'LIC-0001'
  && historicalPayload.receipt.currentLicenseStatus === '已撤回'
  && historicalPayload.receipt.historicalApproval === true
  && historicalPayload.verification.unapprovedNavigationCount === 0)

// 路径不一致的许可不能用来领取
const otherPathClaim = createClaim({
  claims: [],
  pagePath: '/other',
  releaseRound: '本轮',
  claimant: 'x',
  note: '',
  now: '2026-12-11T08:00:00.000Z',
})
const crossPath = fulfillClaim({
  claims: otherPathClaim.claims,
  licenses,
  summaries,
  claimId: otherPathClaim.claim!.id,
  licenseId: 2,
  now: '2026-12-11T08:05:00.000Z',
})
check('许可路径与申请路径不一致时拒绝领取', !crossPath.result.ok, crossPath.result.message)

// 回执防篡改：原次采样内容变化后下载必须拦截
const tampered = summaries.map((item) =>
  item.id === 1 ? { ...item, 中位耗时: '9999' } : item,
)
const tamperVerify = verifyClaimReceipt(historical, licenses2, tampered)
check('采样内容与回执不一致时核验失败并拦截下载',
  !tamperVerify.ok && !tamperVerify.contentMatchesReceipt, tamperVerify.message)
const tamperDownload = buildClaimDownload(historical, licenses2, tampered, '2026-12-11T09:00:00.000Z')
check('篡改后正式下载被拦截', !tamperDownload.result.ok && !tamperDownload.download)

console.log(`\n${failures === 0 ? '全部核验通过' : `有 ${failures} 项失败`}`)
if (failures > 0) process.exitCode = 1
