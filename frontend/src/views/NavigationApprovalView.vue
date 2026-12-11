<template>
  <section class="page" data-module="navigation-approval">
    <header class="page-head">
      <div>
        <h2>导航采样审批</h2>
        <p class="page-desc">
          逐次核对页面导航采样并发放发布许可。许可按「原次导航」发放：同一路径录入多次时，
          每次导航的批准互相独立，撤回其中一笔不会波及另一笔。
        </p>
      </div>
      <div class="page-actions">
        <button class="btn" type="button" data-testid="refresh-approval" @click="reload">刷新审批台</button>
      </div>
    </header>

    <div class="stat-row">
      <article class="stat-card">
        <span class="stat-label">导航采样总数</span>
        <strong class="stat-value">{{ stats.navigationTotal }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">持有效许可的导航</span>
        <strong class="stat-value">{{ stats.approvedNavigation }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">未批准导航</span>
        <strong class="stat-value">{{ stats.unapprovedNavigation }}</strong>
      </article>
      <article class="stat-card">
        <span class="stat-label">有效/已撤回许可</span>
        <strong class="stat-value">{{ stats.activeLicense }} / {{ stats.revokedLicense }}</strong>
      </article>
    </div>

    <form class="filter-bar" @submit.prevent="reload">
      <label class="filter-item">
        <span>页面路径</span>
        <input v-model="pathFilter" data-testid="filter-approval-path" placeholder="按页面路径检索，如 /campaign/launch" />
      </label>
      <button class="btn" data-testid="query-approval" type="submit">查询</button>
      <button class="btn ghost" type="button" @click="pathFilter = ''; reload()">清空条件</button>
    </form>

    <p class="status-legend">
      <span class="legend-item">许可状态看「当前发布许可」列；无有效许可的导航不会进入公开报告。</span>
    </p>

    <div class="table-scroll">
      <table class="data-table">
        <thead>
          <tr>
            <th>采样编号</th>
            <th>页面路径</th>
            <th>生效版本</th>
            <th>采样次数</th>
            <th>中位耗时</th>
            <th>采样状态</th>
            <th>当前发布许可</th>
            <th>批准人/时间</th>
            <th>审批操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="candidate in candidates" :key="String(candidate.row.id)" :data-testid="`approval-row-${candidate.row.id}`">
            <td>{{ candidate.registrationNo }}</td>
            <td>{{ candidate.pagePath }}</td>
            <td><strong>{{ candidate.showVersion }}</strong></td>
            <td>{{ candidate.samples }}</td>
            <td>{{ candidate.median }}ms</td>
            <td>
              <span :class="sampleStatusClass(candidate.row.status)">{{ candidate.row.status }}</span>
            </td>
            <td>
              <span v-if="candidate.activeLicense" class="pass-tag">
                {{ candidate.activeLicense.licenseNo }} · {{ candidate.activeLicense.status }}
              </span>
              <span v-else class="fail-tag">未批准</span>
            </td>
            <td>
              <template v-if="candidate.activeLicense">
                {{ candidate.activeLicense.approvedBy }}<br />
                <small>{{ formatTime(candidate.activeLicense.approvedAt) }}</small>
                <template v-if="candidate.activeLicense.status === '已撤回'">
                  <br /><small>撤回：{{ candidate.activeLicense.revokedBy }} · {{ formatTime(candidate.activeLicense.revokedAt) }}</small>
                </template>
              </template>
              <span v-else class="empty-state">—</span>
            </td>
            <td class="row-actions">
              <button
                v-if="!candidate.activeLicense"
                class="link"
                type="button"
                :data-testid="`approve-${candidate.row.id}`"
                @click="openApprove(candidate)"
              >
                批准本次导航
              </button>
              <button
                v-if="candidate.activeLicense && candidate.activeLicense.status === '有效'"
                class="link"
                type="button"
                :data-testid="`revoke-${candidate.activeLicense.id}`"
                @click="revoke(candidate.activeLicense.id)"
              >
                撤回许可
              </button>
              <span v-else-if="candidate.activeLicense" class="empty-state">已撤回</span>
            </td>
          </tr>
          <tr v-if="!candidates.length">
            <td colspan="9" class="empty-state">没有匹配的导航采样</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="approveTarget" class="modal-backdrop" data-testid="approve-modal">
      <form class="modal" @submit.prevent="confirmApprove">
        <h3>按原次导航批准</h3>
        <p class="page-desc">
          本许可只覆盖 {{ approveTarget.registrationNo }}（{{ approveTarget.showVersion }}）这一次采样，
          同一路径的其它导航不会被一并批准。
        </p>
        <label class="create-field">
          <span>页面路径</span>
          <input :value="approveTarget.pagePath" disabled />
        </label>
        <label class="create-field">
          <span>生效版本（原次导航）</span>
          <input :value="approveTarget.showVersion" disabled />
        </label>
        <label class="create-field">
          <span>审批人</span>
          <input v-model="approver" data-testid="approve-by" required />
        </label>
        <label class="create-field">
          <span>审批意见</span>
          <input v-model="approveNote" data-testid="approve-note" placeholder="可选" />
        </label>
        <div class="page-actions">
          <button class="btn" type="button" @click="approveTarget = null">取消</button>
          <button class="btn primary" data-testid="confirm-approve" type="submit">发放发布许可</button>
        </div>
      </form>
    </div>

    <footer class="page-foot">
      <span>许可与采样编号一一对应；在另一窗口的批准或撤回，点「刷新审批台」即可看到最新状态。</span>
      <span v-if="message" :class="messageOk ? 'pass-tag' : 'fail-tag'">{{ message }}</span>
    </footer>
  </section>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'

import {
  approvalStats,
  approveSummary,
  listNavigationApprovals,
  revokeLicenseById,
} from '@/api/approval-service'
import type { NavigationCandidate, ReleaseLicense } from '@/domain/approval'

const candidates = ref<NavigationCandidate[]>([])
const stats = ref(approvalStats())
const pathFilter = ref('')
const message = ref('')
const messageOk = ref(true)
const approveTarget = ref<NavigationCandidate | null>(null)
const approver = ref('周岚')
const approveNote = ref('')

function sampleStatusClass(status: string | number | boolean): string {
  if (status === '已确认') return 'pass-tag'
  if (status === '已撤回') return 'fail-tag'
  return 'warn-tag'
}

function formatTime(value: string): string {
  if (!value) return '—'
  const parsed = Date.parse(value)
  if (Number.isNaN(parsed)) return value
  return new Date(parsed).toLocaleString('zh-CN', { hour12: false })
}

function reload() {
  candidates.value = listNavigationApprovals(pathFilter.value)
  stats.value = approvalStats()
}

function openApprove(candidate: NavigationCandidate) {
  approveTarget.value = candidate
  approveNote.value = ''
  message.value = ''
}

function confirmApprove() {
  if (!approveTarget.value) return
  const result = approveSummary(Number(approveTarget.value.row.id), approver.value, approveNote.value)
  message.value = result.message
  messageOk.value = result.ok
  if (result.ok) {
    approveTarget.value = null
    reload()
  }
}

function revoke(licenseId: number) {
  const result = revokeLicenseById(licenseId, approver.value)
  message.value = result.message
  messageOk.value = result.ok
  reload()
}

onMounted(reload)
</script>
