/* 核验种子数据与发布审批领域规则一致。 */
import { SEED_ROWS } from '../src/data/seed'
import {
  claimableLicensesForPath,
  publicReport,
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

const summaries = SEED_ROWS.summary as EntryRow[]
const licenses = SEED_ROWS['release-licenses'] as ReleaseLicense[]
const claims = SEED_ROWS['release-claims'] as ClaimRequest[]

const showA = summaries.find((r) => r['生效版本'] === 'show-A')
const showB = summaries.find((r) => r['生效版本'] === 'show-B')
check('种子含同路径 show-A / show-B 两次导航',
  !!showA && !!showB && showA!['页面路径'] === showB!['页面路径']
  && Number(showA!['中位耗时']) > Number(showB!['中位耗时']))

const licA = licenses.find((l) => l.showVersion === 'show-A')
check('show-A 持有效许可且绑定自己的原次采样',
  !!licA && licA!.status === '有效' && licA!.summaryId === Number(showA!.id)
  && licA!.registrationNo === showA!['登记编号'])

const publicRows = publicReport(summaries, licenses)
check('公开报告收录 show-A 但绝不收录未批准的 show-B',
  publicRows.some((c) => c.showVersion === 'show-A')
  && !publicRows.some((c) => c.showVersion === 'show-B'))

const unapproved = unapprovedNavigations(summaries, licenses, '/campaign/launch')
check('未批准清单含 show-B', unapproved.some((c) => c.showVersion === 'show-B' && !c.claimable))

const waiting = claims.find((c) => c.claimNo === 'CLM-0001')!
check('种子领取申请未预选任何导航',
  waiting.status === '等候中' && waiting.licenseId === null && waiting.summaryId === null)
const options = claimableLicensesForPath(licenses, waiting.pagePath)
check('等候申请当前只能领到 show-A 一笔有效许可',
  options.length === 1 && options[0].licenseNo === 'LIC-0001')

const historical = claims.find((c) => c.claimNo === 'CLM-0002')!
const verification = verifyClaimReceipt(historical, licenses, summaries)
check('撤回前合法领取的历史摘要仍可核查且未批准导航数为零',
  verification.ok && verification.historicalApproval
  && verification.currentLicenseStatus === '已撤回'
  && verification.unapprovedNavigationCount === 0
  && verification.contentMatchesReceipt, verification.message)

check('未批准导航整体计数大于零（含 show-B 与被撤回的 dashboard）',
  unapprovedNavigationCount(summaries, licenses) >= 2)

console.log(`\n${failures === 0 ? '种子数据核验通过' : `有 ${failures} 项失败`}`)
if (failures > 0) process.exitCode = 1
