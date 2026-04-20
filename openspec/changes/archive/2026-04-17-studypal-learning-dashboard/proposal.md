## Why

当前个人品牌站是单页滚动应用，功能仅限于展示个人信息和项目。为了更好地展示个人学习能力并建立持续学习的内容管理系统，需要将其改造为功能完整的学习管理 Dashboard —— StudyPal。这将为后续添加真实的 AI 学习助手功能打下基础，同时保持代码的渐进式演进。

## What Changes

- **BREAKING**: 重构 `HeroSection` 为 `StudyPalDashboard`，替换原有的个人品牌展示
- 新增左侧导航栏，支持学习功能模块切换
- 新增数据统计卡片区域，展示学习关键指标
- 新增每日目标清单，支持任务勾选和进度追踪
- 新增 AI 学习建议面板（使用 mock 数据，展示模拟建议内容）
- 新增周/月趋势图表（使用 mock 数据，展示学习时间趋势）
- 保留并复用现有组件：`ThemeToggle`、`StarfieldBackground`、卡片样式系统
- 保持暗色模式支持和响应式布局

## Capabilities

### New Capabilities
- `learning-dashboard`: StudyPal 主仪表板界面，整合所有学习功能模块
- `sidebar-navigation`: 左侧导航栏，支持功能模块切换和折叠/展开
- `statistics-cards`: 数据统计卡片组件，展示学习时长、完成任务数等关键指标
- `daily-goals`: 每日目标清单功能，支持任务添加、完成状态切换、进度持久化
- `learning-suggestions`: AI 学习建议面板，展示基于学习数据的个性化建议（mock 数据）
- `trend-charts`: 周/月趋势图表，使用可视化图表展示学习时间分布（mock 数据）

### Modified Capabilities
- 无现有 spec 需要修改（这是全新功能）

## Impact

- **代码影响**:
  - 修改 `src/components/HeroSection.tsx` → 重命名为 `src/components/StudyPalDashboard.tsx` 或创建新组件
  - 新增组件：`SidebarNavigation`、`StatisticsCards`、`DailyGoals`、`LearningSuggestions`、`TrendCharts`
  - 修改 `src/App.tsx`：更新组件引用
  - 新增类型定义：`Goal`、`Statistic`、`Suggestion`、`TrendData` 等

- **依赖影响**:
  - 可能需要添加图表库（如 `recharts` 或 `chart.js`）用于趋势图展示
  - 可能需要添加图标库（如 `lucide-react` 或 `react-icons`）用于导航图标

- **系统影响**:
  - 保持现有构建流程不变
  - 保持 GitHub Pages 部署方式不变
  - 保持暗色模式和主题切换功能

## Out of Scope

本次变更**不包含**以下内容：

- **后端 API**: 所有数据使用 mock 数据，不涉及任何后端服务
- **AI 功能**: "AI 学习建议"仅使用静态/随机 mock 数据，不调用任何 AI 服务
- **用户认证**: 不支持用户登录、注册、权限管理等功能
- **数据持久化**: 目标清单使用 localStorage 存储，不涉及数据库
- **多用户支持**: 仅作为单用户前端展示，不支持多用户数据隔离
- **移动端 App**: 仅响应式 Web 界面，不涉及原生应用
- **品牌站完整保留**: 原有的 ProjectsSection 和 ContactSection 可能被隐藏或移除

## Risk & Rollback

**风险**:
- 现有品牌站功能被完全替换，可能导致原有展示内容丢失
- 图表库和图标库的引入可能增加 bundle 大小
- 新组件较多，可能影响首屏加载性能

**回滚方案**:
- 保留原有 `HeroSection`、`ProjectsSection`、`ContactSection` 组件代码
- 如果新 Dashboard 存在严重问题，可通过简单修改 `App.tsx` 快速恢复原有品牌站
- Git 版本控制可随时回退到变更前的状态
