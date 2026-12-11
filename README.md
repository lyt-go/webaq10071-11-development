# 加载时序图

登记页面加载时序剖面，记录首次加载至交互就绪的完整资源序列。

界面使用 Vue 3 + Vite + TypeScript。业务数据由
`frontend/src/data/` 下的本地数据层提供：首次打开用示例数据播种，之后的登记、筛选与状态流转
结果都持久化在浏览器 `localStorage` 里，刷新或重开浏览器都还在。dev server 已关掉自动打开页面，
启动后按终端打印的地址手工打开。

## 目录结构

```text
.
├── frontend/                 Vue 3 + Vite + TypeScript 前端（唯一运行单元）
│   ├── src/views/WorkbenchView.vue|tsx  全部模块共享工作台
│   ├── src/domain/           每个模块独立数据计算与状态逻辑
│   ├── src/api/local-service.ts   本地数据服务：列表、筛选、动作流转、导出
│   ├── src/data/             模块元数据 / 示例数据 / localStorage 持久化
│   └── vite.config.ts        dev server 配置（open: false，无 /api 代理）
├── .gitignore
└── docker-compose.yml
```

## 启动

```bash
cd frontend
npm ci
npm run dev
```

前端默认监听 `http://127.0.0.1:5173/`，dev server 不会自动打开浏览器，需要自己访问。

生产构建：

```bash
cd frontend
npm run build
```

## 业务模块

| 模块 | 目录 | 业务对象 | 主要字段 |
| --- | --- | --- | --- |
| 加载序列 | `timeline` | 加载序列 | 页面路径、起始时刻、就绪时刻 |
| DNS解析 | `dns` | DNS解析 | 解析域名、解析耗时、返回地址 |
| TCP连接 | `tcp` | TCP连接 | 目标地址、握手耗时、复用标记 |
| TLS握手 | `ssl` | TLS握手 | 证书域名、协议版本、握手耗时 |
| 首字节时间 | `ttfb` | 首字节时间 | 请求URL、TTFB毫秒、服务响应 |
| 首次绘制 | `fcp` | 首次绘制 | 绘制元素、绘制时刻、屏幕占比 |
| 最大绘制 | `lcp` | 最大绘制 | 元素标签、呈现时刻、加载来源 |
| 首次输入 | `fid` | 首次输入 | 事件类型、输入延迟、处理耗时 |
| 交互就绪 | `tti` | 交互就绪 | 就绪时刻、长任务数、阻塞因素 |
| 慢资源 | `slow` | 慢资源 | 资源路径、加载耗时、阻塞影响 |
| 加载优先级 | `priority` | 加载优先级 | 资源路径、请求优先级、获取次序 |
| 阻塞清单 | `block` | 阻塞清单 | 阻塞资源、阻塞类型、阻塞时长 |
| 渲染阶段 | `render` | 渲染阶段 | 阶段名称、开始时刻、结束时刻 |
| 内存回收 | `gc` | 内存回收 | 回收类型、回收时刻、释放体积 |
| 事件处理 | `event` | 事件处理 | 事件类型、捕获时间、处理耗时 |
| 聚合分析 | `summary` | 聚合分析 | 页面路径、采样次数、中位耗时 |
| 阈值监控 | `threshold` | 阈值监控 | 指标名称、预设阈值、达标判定 |
| 导出报告 | `export` | 导出报告 | 报告格式、覆盖日期、生成时刻 |

另有两个独立于上述清单模块的发布审批页面（数据各自持久化在单独的 localStorage 键里）：

| 页面 | 路由 | 业务对象 | 说明 |
| --- | --- | --- | --- |
| 导航采样审批 | `/navigation-approval` | 发布许可（`release-licenses`） | 按「原次导航」逐次批准页面性能摘要；同一路径多次导航各持独立许可，撤回一笔不影响另一笔 |
| 公开报告与领取 | `/release-claim` | 领取申请（`release-claims`） | 按页面路径申请、不预选导航；领取时从同路径当前有效许可中选定一笔，下载内容与许可回执逐项核对 |

### 发布审批规则

- 许可与单次导航采样（聚合分析记录）一一绑定：同一路径的 show-A、show-B 是两笔互不覆盖的批准，
  没有「按路径整体批准」的功能。
- 领取申请只登记页面路径与本轮发布标识，等候期间不绑定任何导航；领取弹窗列出该路径当前全部有效许可，
  两笔批准同时可用时任选其一，未选的许可仍保留在原批准中可回查。
- 公开报告只收录持有效许可的导航；未批准或许可已撤回的测量单列，公开页面与正式下载都不会把它当作已批准结果。
- 领取时把许可回执与原次采样快照钉在申请上。正式下载先做核验：内容与回执一致、领取当时许可有效、
  下载中未批准导航数为零才放行；许可事后撤回时，已合法领取的历史摘要仍可核查当时的批准与原次采样，
  且重新打开下载不会关联到其它导航。

## 约定

- 所有模块共享 `frontend/src/views/WorkbenchView.vue|tsx`，读写统一走
  `frontend/src/api/local-service.ts`。
- 发布审批的纯领域规则在 `frontend/src/domain/approval.ts`，存储与下载在
  `frontend/src/api/approval-service.ts`，两个页面是 `NavigationApprovalView.vue` 与
  `ReleaseClaimView.vue`。
- 字段、状态、动作与流转目标集中在 `frontend/src/data/modules.ts`；示例数据在
  `frontend/src/data/seed.ts`。
- 状态流转由 `local-service.ts` 统一落盘，模块级字段校验和动作规则在
  `frontend/src/domain/<模块>.ts`，共享页面不写业务判断。
- 想回到初始数据：清掉浏览器里 `load-timeline:entries` 这一项，或调用 `resetModule(模块)`；
  发布审批另有 `load-timeline:release-licenses` 与 `load-timeline:release-claims` 两个键，
  侧栏「重置全部数据」会一并清除。
- 发布审批规则可脱离浏览器核验：`cd frontend && npm run verify`
  （领域规则 34 项、种子一致性 8 项、存储层集成 24 项）。
