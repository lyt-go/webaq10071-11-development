/* 存储层集成测试：用内存 localStorage 模拟两个窗口交错办理与持久化。 */
class MemoryStorage {
  private map = new Map<string, string>()
  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null
  }
  setItem(key: string, value: string): void {
    this.map.set(key, value)
  }
  removeItem(key: string): void {
    this.map.delete(key)
  }
  clear(): void {
    this.map.clear()
  }
}

const storage = new MemoryStorage()
;(globalThis as { window?: unknown }).window = { localStorage: storage }
;(globalThis as { localStorage?: unknown }).localStorage = storage
;(globalThis as { URL?: unknown }).URL = { createObjectURL: () => 'blob:test', revokeObjectURL: () => undefined }
;(globalThis as { Blob?: unknown }).Blob = class {
  constructor(public parts: unknown[], public options: unknown) {}
}
;(globalThis as { document?: unknown }).document = {
  createElement: () => ({ click() {}, set href(_v: unknown) {}, set download(_v: unknown) {} }),
  body: { appendChild() {}, removeChild() {} },
}

import {
  approvalStats,
  approveSummary,
  candidatesForClaim,
  countUnapproved,
  downloadClaim,
  fulfillClaimRequest,
  listClaims,
  listNavigationApprovals,
  listPublicReport,
  listUnapprovedNavigations,
  removeReleaseStorage,
  submitClaim,
  verifyReceipt,
} from '../src/api/approval-service'
import { listRows, saveRows, storageKey } from '../src/data/local-store'

let failures = 0
function check(name: string, condition: boolean, detail = ''): void {
  if (condition) {
    console.log(`PASS  ${name}`)
  } else {
    failures += 1
    console.error(`FAIL  ${name}${detail ? ` — ${detail}` : ''}`)
  }
}

// 仅保留活动页相关 summary，构造干净数据集
const cleanSummaries = (listRows('summary') as unknown[]).filter((row) => {
  const r = row as Record<string, string>
  return ['SUMM-0005', 'SUMM-0006'].includes(String(r['登记编号']))
})
saveRows('summary', cleanSummaries)
removeReleaseStorage()

const findId = (reg: string): number => {
  const target = listRows('summary').find((r) => r['登记编号'] === reg)
  return Number(target!.id)
}
const idA = findId('SUMM-0005')
const idB = findId('SUMM-0006')

// 窗口一：先批准 show-A
check('初始未批准导航数为 2', countUnapproved('/campaign/launch') === 2)
const r1 = approveSummary(idA, '周岚', '窗口一批准 show-A')
check('窗口一批准 show-A 成功并落盘', r1.ok, r1.message)
check('许可已写入 localStorage', storage.getItem('load-timeline:release-licenses') !== null)
check('公开报告只含 show-A',
  listPublicReport().length === 1 && listPublicReport()[0].showVersion === 'show-A')

// 发布人登记不预选导航的申请
const claimResult = submitClaim('/campaign/launch', '2026年12月发布', '发布人陈昊', '不预选')
check('申请已登记并落盘', claimResult.ok && storage.getItem('load-timeline:release-claims') !== null, claimResult.message)
const waitingClaim = listClaims().find((c) => c.status === '等候中')!
check('申请无预选许可', waitingClaim.licenseId === null && waitingClaim.summaryId === null)

// 窗口二：在等候期间对 show-B 的不同版本另行独立批准
const r2 = approveSummary(idB, '林悦', '窗口二独立批准 show-B')
check('窗口二独立批准 show-B 成功', r2.ok, r2.message)
check('两笔有效许可并存、show-A 仍有效',
  approvalStats().activeLicense === 2 && candidatesForClaim(waitingClaim).length === 2)

// 领取：采用申请时已有的 show-A 许可
const licenseA = candidatesForClaim(waitingClaim).find((l) => l.showVersion === 'show-A')!
const f1 = fulfillClaimRequest(waitingClaim.id, licenseA.id)
check('凭 show-A 领取成功并钉住回执', f1.ok, f1.message)
const fulfilled = listClaims().find((c) => c.id === waitingClaim.id)!
check('回执绑定的是 show-A 原次采样',
  fulfilled.snapshot!.summary.登记编号 === 'SUMM-0005'
  && fulfilled.snapshot!.licenseNo === licenseA.licenseNo)

// 正式下载：未批准导航数为零，内容与许可回执对上
const receiptBefore = verifyReceipt(fulfilled.id) as { ok: boolean; unapprovedNavigationCount: number; contentMatchesReceipt: boolean }
check('下载前回执核验通过且未批准导航数为零',
  receiptBefore.ok && receiptBefore.unapprovedNavigationCount === 0 && receiptBefore.contentMatchesReceipt)
const dl = downloadClaim(fulfilled.id)
check('正式下载放行', dl.result.ok, dl.result.message)

// 撤回 show-A（对照：只批准 A 后撤回，B 重新置为未独立获批视角由新数据模拟）
const revokeResult = await import('../src/api/approval-service').then((m) => m.revokeLicenseById(licenseA.id, '周岚'))
check('show-A 许可撤回成功', revokeResult.ok, revokeResult.message)
check('show-B 许可不受撤回影响仍有效',
  candidatesForClaim(waitingClaim).some((l) => l.showVersion === 'show-B'))

// 模拟题目对照：再把 show-B 也撤回，则该页面两导航都不能作为已批准结果
const licenseB = listNavigationApprovals('/campaign/launch').find((c) => c.showVersion === 'show-B')!.activeLicense!
const revokeB = await import('../src/api/approval-service').then((m) => m.revokeLicenseById(licenseB.id, '周岚'))
check('show-B 许可撤回成功', revokeB.ok, revokeB.message)
check('全部撤回后公开报告为空', listPublicReport().length === 0)
check('未批准清单含 show-A 与 show-B 两条', listUnapprovedNavigations('/campaign/launch').length === 2)
check('统计中未批准导航数为 2、有效许可为 0',
  countUnapproved('/campaign/launch') === 2 && approvalStats().activeLicense === 0)

// 新申请无许可可领
const secondClaim = submitClaim('/campaign/launch', '2026年12月发布', '发布人陈昊', '')
const second = listClaims().find((c) => c.id !== waitingClaim.id && c.status === '等候中')!
check('撤回后新申请没有任何候选许可', candidatesForClaim(second).length === 0)

// 已合法领取的历史摘要：许可撤回后重新打开仍可核查，且不会关联到 show-B
const historicalReceipt = verifyReceipt(fulfilled.id) as {
  ok: boolean
  historicalApproval: boolean
  currentLicenseStatus: string
  contentMatchesReceipt: boolean
  unapprovedNavigationCount: number
  message: string
}
check('历史回执仍可核查、标记历史批准、来源仍是 show-A',
  historicalReceipt.ok && historicalReceipt.historicalApproval
  && historicalReceipt.currentLicenseStatus === '已撤回'
  && historicalReceipt.contentMatchesReceipt
  && historicalReceipt.unapprovedNavigationCount === 0, historicalReceipt.message)
const historicalDownload = downloadClaim(fulfilled.id)
check('撤回后重新打开的历史下载仍放行', historicalDownload.result.ok, historicalDownload.result.message)

// 持久化检查：localStorage 中的申请仍钉着 show-A，未被关联到 show-B
const persistedClaims = JSON.parse(storage.getItem('load-timeline:release-claims')!)
const persistedFulfilled = persistedClaims.find((c: { id: number }) => c.id === fulfilled.id)
check('持久化回执未关联错来源（仍指向 show-A 采样 id）',
  persistedFulfilled.summaryId === idA && persistedFulfilled.snapshot.summary.生效版本 === 'show-A'
  && persistedFulfilled.snapshot.summary.登记编号 === 'SUMM-0005')
check('业务模块数据仍在原存储键', storage.getItem(storageKey()) !== null)

// 重置全部数据：两个审批存储被清掉
removeReleaseStorage()
check('重置后审批存储键已清除',
  storage.getItem('load-timeline:release-licenses') === null
  && storage.getItem('load-timeline:release-claims') === null)

console.log(`\n${failures === 0 ? '存储层集成测试全部通过' : `有 ${failures} 项失败`}`)
if (failures > 0) process.exitCode = 1
