import { createRouter, createWebHistory } from 'vue-router'

import Overview from '@/views/Overview.vue'
import WorkbenchView from '@/views/WorkbenchView.vue'
import NavigationApprovalView from '@/views/NavigationApprovalView.vue'
import ReleaseClaimView from '@/views/ReleaseClaimView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'overview', component: Overview },
    { path: '/navigation-approval', name: 'navigation-approval', component: NavigationApprovalView },
    { path: '/release-claim', name: 'release-claim', component: ReleaseClaimView },
    { path: '/:moduleKey', name: 'module', component: WorkbenchView, props: true },
  ],
})

export default router
