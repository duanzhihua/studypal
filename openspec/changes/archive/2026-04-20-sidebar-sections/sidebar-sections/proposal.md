## Why

当前左侧边栏的导航项（课程、笔记、统计、设置）尚未实现具体页面内容。用户点击这些导航项后无法看到相应功能，影响用户体验和产品完整性。需要实现这些核心功能模块的内容展示。

## What Changes

- **新增课程页面**：展示课程列表、学习进度、课程详情，使用 mock 数据填充
- **新增笔记页面**：展示笔记列表、笔记分类、笔记编辑功能，使用 mock 数据填充
- **新增统计页面**：展示学习统计、数据分析、可视化图表，使用 mock 数据填充
- **新增设置页面**：展示用户设置选项、偏好配置、账户管理，使用 mock 数据填充
- **路由集成**：添加 React Router 支持以上页面的导航
- **响应式布局**：确保所有页面在不同设备上正常显示

## Capabilities

### New Capabilities
- `courses`: 课程管理功能，包括课程列表展示、学习进度跟踪、课程分类
- `notes`: 笔记管理功能，包括笔记列表、笔记编辑、笔记分类
- `statistics`: 学习统计功能，包括数据可视化、学习趋势分析
- `settings`: 设置管理功能，包括用户偏好、账户设置、主题配置

### Modified Capabilities
- `sidebar-navigation`: 现有侧边栏导航需要连接到新增的页面路由

## Impact

**前端代码变更**：
- 新增页面组件：`src/pages/CoursesPage.tsx`, `src/pages/NotesPage.tsx`, `src/pages/StatisticsPage.tsx`, `src/pages/SettingsPage.tsx`
- 添加路由配置：`src/App.tsx` 集成 React Router
- 新增 mock 数据：`src/data/mockData.ts` 或类似文件
- 可能需要调整现有侧边栏组件以支持路由跳转

**依赖变更**：
- 添加 `react-router-dom` 依赖

**无后端影响**：当前阶段使用前端 mock 数据，不涉及后端 API

## Out of Scope

**明确不做的事项**：
- 实时通知功能
- 数据导出功能
- 用户认证（已由其他变更处理）
- AI 聊天功能（已由其他变更处理）
- 后端 API 集成（后续变更处理）
- 数据持久化（当前使用 mock 数据）
