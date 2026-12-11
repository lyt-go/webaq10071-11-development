<template>
  <section class="page" data-module="release-claim">
    <header class="page-head">
      <div>
        <h2>公开报告与发布领取</h2>
        <p class="page-desc">
          发布人凭已批准的浏览器采样摘要决定本轮发布采用哪次测量。按页面路径申请、不预选导航；
          领取时从该路径当前有效的许可中选定一笔，下载内容与许可回执逐项核对。
        </p>
      </div>
      <div class="page-actions">
        <button class="btn" type="button" data-testid="refresh-release" @click="reload">刷新公开页</button>
      </div>
    </header>

    <div class="stat-row">
      <article class="stat-card">
        <span class="stat-label">公开报告收录导航</span>
        <strong class="stat-value">{{ publicRows.length }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">未批准导航（不公开）</span>
        <strong class="stat-value">{{ unapprovedRows.length }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">等候中申请</span>
        <strong class="stat-value">{{ stats.waitingClaim }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">已领取申请</span>
        <strong class="stat-value">{{ stats.fulfilledClaim }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">正式下载未批准导航数</span>
        <strong class="stat-value">0</strong>
      </article>
    </div>

    <!-- 领取申请：只填页面路径与本轮发布，不预选任何一次导航 -->
    <div class="tr-summary" style="padding: 14px 16px; border-radius: 10px; margin-bottom: 16px;">
      <h3 style="margin: 0 0 10px;">登记领取申请</h3>
      <form class="analysis-form" style="padding: 0; border: none; margin: 0;" @submit.prevent="submitApplication">
        <label>
          页面路径
          <input v-model="form.pagePath" data-testid="claim-path" placeholder="/campaign/launch" required />
        </label>
        <label>
          本轮发布
          <input v-model="form.releaseRound" data-testid="claim-round" placeholder="2026年12月发布" required />
        </label>
        <label>
          领取人
          <input v-model="form.claimant" data-testid="claimant" placeholder="发布人姓名" />
        </label>
        <label>
          附注
          <input v-model="form.note" data-testid="claim-note" placeholder="可选" />
        </label>
        <button class="btn primary" data-testid="submit-claim" type="submit">提交申请（不预选导航）</button>
      </form>
    </div>

    <!-- 公开报告：只收录持有效许可的导航 -->
    <h3>当前可对外采用的公开报告</h3>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>页面路径</th>
            <th>生效版本</th>
            <th>采样编号</th>
            <th>采样次数</th>
            <th>中位耗时</th>
            <th>发布许可</th>
            <th>批准时间</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in publicRows" :key="`${row.pagePath}-${row.registrationNo}`" data-testid="public-row">
            <td>{{ row.pagePath }}</td>
            <td><strong>{{ row.showVersion }}</strong></td>
            <td>{{ row.registrationNo }}</td>
            <td>{{ row.samples }}</td>
            <td>{{ row.median }}ms</td>
            <td><span class="pass-tag">{{ row.activeLicense?.licenseNo }} · 有效</span></td>
            <td>{{ formatTime(row.activeLicense?.approvedAt ?? '') }}</td>
          </tr>
          <tr v-if="!publicRows.length">
            <td colspan="7" class="empty-state">当前没有持有效许可的性能摘要</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 未批准导航单独列示，明确不得作为已批准结果 -->
    <h3 style="margin-top: 20px;">未取得有效许可的导航（公开页面与正式下载均不得采用）</h3>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>页面路径</th>
            <th>生效版本</th>
            <th>采样编号</th>
            <th>中位耗时</th>
            <th>采样状态</th>
            <th>许可情况</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in unapprovedRows" :key="`unapproved-${row.registrationNo}`" data-testid="unapproved-row">
            <td>{{ row.pagePath }}</td>
            <td><strong>{{ row.showVersion }}</strong></td>
            <td>{{ row.registrationNo }}</td>
            <td>{{ row.median }}ms</td>
            <td><span class="warn-tag">{{ row.row.status }}</span></td>
            <td><span class="fail-tag">未批准 / 许可已撤回</span></td>
          </tr>
          <tr v-if="!unapprovedRows.length">
            <td colspan="6" class="empty-state">所有导航均已取得有效许可</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 领取申请与回执 -->
    <h3 style="margin-top: 20px;">领取申请与许可回执</h3>
    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>申请编号</th>
            <th>页面路径</th>
            <th>本轮发布</th>
            <th>申请状态</th>
            <th>绑定许可 / 原次采样</th>
            <th>回执核验</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="claim in claims" :key="claim.claimNo" :data-testid="`claim-row-${claim.id}`">
            <td>{{ claim.claimNo }}</td>
            <td>{{ claim.pagePath }}</td>
            <td>{{ claim.releaseRound }}</td>
            <td>
              <span :class="claim.status === '已领取' ? 'pass-tag' : 'warn-tag'">{{ claim.status }}</span>
            </td>
            <td>
              <template v-if="claim.snapshot">
                <div>{{ claim.snapshot.licenseNo }} → {{ claim.snapshot.summary.登记编号 }}（{{ claim.snapshot.summary.生效版本 }}）</div>
                <small>领取时许可：{{ claim.snapshot.licenseStatusAtFulfillment }} ｜ {{ formatTime(claim.fulfilledAt) }}</small>
              </template>
              <span v-else class="empty-state">尚未绑定导航</span>
            </td>
            <td>
              <template v-if="claim.snapshot">
                <VerificationTag :claim-id="claim.id" @verified="onVerified" />
              </template>
              <span v-else class="empty-state">领取后生成</span>
            </td>
            <td class="row-actions">
              <button
                v-if="claim.status === '等候中'"
                class="link"
                type="button"
                :data-testid="`pick-${claim.id}`"
                @click="openPick(claim)"
              >
                选择许可并领取
              </button>
              <button
                v-if="claim.status === '已领取'"
                class="link"
                type="button"
                :data-testid="`download-${claim.id}`"
                @click="download(claim.id)"
              >
                正式下载
              </button>
            </td>
          </tr>
          <tr v-if="!claims.length">
            <td colspan="7" class="empty-state">还没有领取申请</td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- 领取弹窗：列出同路径当前全部有效许可，领取时任选，不预选 -->
    <div v-if="picking" class="modal-backdrop" data-testid="pick-modal">
      <form class="modal" @submit.prevent="confirmPick">
        <h3>为 {{ picking.claimNo }} 选择许可</h3>
        <p class="page-desc">
          申请路径 {{ picking.pagePath }}。下列是该路径当前全部有效许可，两笔批准同时可用时可任选其一，
          另一个仍保留在原批准中可回查。
        </p>
        <table v-if="pickCandidates.length" class="data-table">
          <thead>
            <tr><th>选择</th><th>许可编号</th><th>原次采样</th><th>版本</th><th>中位耗时</th><th>批准时间</th></tr>
          </thead>
          <tbody>
            <tr v-for="license in pickCandidates" :key="license.id">
              <td>
                <input v-model.number="pickedLicenseId" type="radio" name="license" :value="license.id" :data-testid="`license-radio-${license.id}`" />
              </td>
              <td>{{ license.licenseNo }}</td>
              <td>{{ license.registrationNo }}</td>
              <td><strong>{{ license.showVersion }}</strong></td>
              <td>{{ medianOf(license.summaryId) }}ms</td>
              <td>{{ formatTime(license.approvedAt) }}</td>
            </tr>
          </tbody>
        </table>
        <p v-else class="fail-tag" style="padding: 10px; border-radius: 6px;">
          该路径当前没有有效许可（可能唯一许可已撤回而其它导航尚未独立获批），请继续等候，不能领取未批准测量。
        </p>
        <div class="page-actions">
          <button class="btn" type="button" @click="picking = null">取消</button>
          <button class="btn primary" data-testid="confirm-pick" type="submit" :disabled="pickedLicenseId === null">
            确认领取并钉住回执
          </button>
        </div>
      </form>
    </div>

    <footer class="page-foot">
      <span>下载内容只含回执钉住的原次采样；许可事后撤回，已合法领取的历史摘要仍可核查且不会关联到其它导航。</span>
      <span v-if="message" :class="messageOk ? 'pass-tag' : 'fail-tag'">{{ message }}</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { defineComponent, h, onMounted, ref } from 'vue'

import {
  approvalStats,
  candidatesForClaim,
  downloadClaim,
  fulfillClaimRequest,
  listClaims,
  listPublicReport,
  listUnapprovedNavigations,
  submitClaim,
  verifyReceipt,
} from '@/api/approval-service'
import type { ClaimRequest, NavigationCandidate, ReceiptVerification, ReleaseLicense } from '@/domain/approval'

// 内联核验标签：每次渲染重新核验，许可撤回后重开下载页面会立即反映。
const VerificationTag = defineComponent({
  props: { claimId: { type: Number, required: true } },
  emits: ['verified'],
  setup(props, { emit }) {
    const verification = ref<ReceiptVerification | null>(null)
    const run = () => {
      const outcome = verifyReceipt(props.claimId)
      if ('ok' in outcome && 'claimNo' in outcome) {
        verification.value = outcome as ReceiptVerification
        emit('verified', outcome as ReceiptVerification)
      }
    }
    run()
    return () => {
      const value = verification.value
      if (!value) return h('span', { class: 'empty-state' }, '—')
      const tagClass = value.ok ? 'pass-tag' : 'fail-tag'
      return h('div', [
        h('span', { class: tagClass }, value.currentLicenseStatus === '有效' ? '许可有效' : '历史批准可核查'),
        h('div', { style: 'font-size:11px;margin-top:4px;max-width:260px;' }, value.message),
        h('div', { style: 'font-size:11px;' }, `内容与回执一致：${value.contentMatchesReceipt ? '是' : '否'} ｜ 未批准导航数：${value.unapprovedNavigationCount}`),
      ])
    }
  },
})

const publicRows = ref<NavigationCandidate[]>([])
const unapprovedRows = ref<NavigationCandidate[]>([])
const claims = ref<ClaimRequest[]>([])
const stats = ref(approvalStats())
const message = ref('')
const messageOk = ref(true)

const form = ref({ pagePath: '/campaign/launch', releaseRound: '2026年12月发布', claimant: '发布人陈昊', note: '' })

const picking = ref<ClaimRequest | null>(null)
const pickCandidates = ref<ReleaseLicense[]>([])
const pickedLicenseId = ref<number | null>(null)

function formatTime(value: string): string {
  if (!value) return '—'
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return value
  return new Date(parsed).toLocaleString('zh-CN', { hour12: false })
}

function medianOf(summaryId: number): number {
  const target = publicRows.value.find((row) => Number(row.row.id) === summaryId)
    ?? unapprovedRows.value.find((row) => Number(row.row.id) === summaryId)
  return target ? target.median : 0
}

function reload() {
  publicRows.value = listPublicReport()
  unapprovedRows.value = listUnapprovedNavigations()
  claims.value = listClaims()
  stats.value = approvalStats()
}

function submitApplication() {
  const result = submitClaim(form.value.pagePath, form.value.releaseRound, form.value.claimant, form.value.note)
  message.value = result.message
  messageOk.value = result.ok
  if (result.ok) {
    form.value.note = ''
    reload()
  }
}

function openPick(claim: ClaimRequest) {
  picking.value = claim
  pickCandidates.value = candidatesForClaim(claim)
  pickedLicenseId.value = pickCandidates.value.length === 1 ? pickCandidates.value[0].id : null
  message.value = ''
}

function confirmPick() {
  if (!picking.value || pickedLicenseId.value === null) return
  const result = fulfillClaimRequest(picking.value.id, pickedLicenseId.value)
  message.value = result.message
  messageOk.value = result.ok
  if (result.ok) {
    picking.value = null
    reload()
  }
}

function download(claimId: number) {
  const outcome = downloadClaim(claimId)
  message.value = outcome.result.message
  messageOk.value = outcome.result.ok
  reload()
}

function onVerified(verification: ReceiptVerification) {
  if (!verification.ok) {
    message.value = verification.message
    messageOk.value = false
  }
}

onMounted(reload)
</script>
