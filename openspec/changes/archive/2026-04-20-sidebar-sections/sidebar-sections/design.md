## Context

**当前状态**：
- 应用使用锚点导航 + Intersection Observer 实现单页滚动
- 侧边栏导航项（课程、笔记、统计、设置）已存在，但点击后无对应页面
- 无路由系统，所有内容在一个页面内通过滚动展示

**目标状态**：
- 引入 React Router 实现多页面应用
- 为每个导航项创建对应的页面组件
- 使用 mock 数据填充各页面内容
- 保持暗色模式和响应式设计

**技术约束**：
- 前端：React 19 + Vite + TypeScript + Tailwind CSS
- 需要添加 react-router-dom 依赖
- 复用现有组件（ThemeToggle、卡片布局等）

## Goals / Non-Goals

**Goals:**
- 实现课程、笔记、统计、设置四个页面的内容展示
- 集成 React Router 支持页面路由导航
- 使用 mock 数据填充页面内容，确保 UI 完整
- 保持与现有设计系统的一致性（暗色模式、响应式）

**Non-Goals:**
- 不实现后端 API 集成（后续变更处理）
- 不实现数据持久化（当前仅 mock 数据）
- 不实现实时通知功能
- 不实现数据导出功能

## Decisions

### 1. 路由方案选择

**决策**：使用 React Router v7 (react-router-dom)

**理由**：
- React Router 是 React 生态系统最成熟的路由解决方案
- 支持动态路由、嵌套路由、路由守卫等高级功能
- 与现有 React 19 兼容性良好
- 社区支持广泛，文档完善

**替代方案**：
- TanStack Router：新兴方案，功能更强大但学习曲线较陡
- 原生浏览器 History API：需要手动管理，功能受限

### 2. 目录结构

**决策**：采用扁平化页面目录结构

```
src/
  pages/
    CoursesPage.tsx
    NotesPage.tsx
    StatisticsPage.tsx
    SettingsPage.tsx
  data/
    mockData.ts
  components/
    layout/
      Sidebar.tsx (更新：添加路由链接)
    courses/
      CourseCard.tsx
    notes/
      NoteCard.tsx
    statistics/
      StatCard.tsx
      TrendChart.tsx
    settings/
      SettingSection.tsx
```

**理由**：
- 保持与现有扁平化结构一致
- 按功能模块组织组件，便于维护
- data 目录集中管理 mock 数据

### 3. Mock 数据结构

**决策**：在 `src/data/mockData.ts` 中定义结构化的 mock 数据

**数据结构**：
```typescript
// 课程数据
interface Course {
  id: string;
  title: string;
  description: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  category: string;
  thumbnail: string;
}

// 笔记数据
interface Note {
  id: string;
  title: string;
  content: string;
  category: string;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

// 统计数据
interface Statistics {
  studyDays: number;
  totalHours: number;
  completedGoals: number;
  weeklyData: {
    day: string;
    hours: number;
  }[];
}

// 设置数据
interface Settings {
  profile: {
    name: string;
    email: string;
    avatar: string;
  };
  preferences: {
    theme: 'light' | 'dark';
    language: string;
    notifications: boolean;
  };
}
```

**理由**：
- 为后续 API 集成预留数据结构
- 类型安全，便于维护
- 集中管理，易于替换为真实 API

### 4. 组件复用策略

**决策**：复用现有组件，新建专用子组件

**复用组件**：
- `ThemeToggle`：主题切换
- 卡片布局样式：统一的卡片容器样式

**新建组件**：
- 页面级组件：`CoursesPage`, `NotesPage`, `StatisticsPage`, `SettingsPage`
- 功能子组件：`CourseCard`, `NoteCard`, `StatCard`, `TrendChart`, `SettingSection`

**理由**：
- 保持设计一致性
- 减少代码重复
- 提高开发效率

## Component Hierarchy

```
App (Router Provider)
├── Sidebar (Layout)
│   ├── Logo
│   ├── Navigation (Router Links)
│   │   ├── Dashboard Link
│   │   ├── Courses Link
│   │   ├── Notes Link
│   │   ├── Statistics Link
│   │   ├── Settings Link
│   │   └── AI Chat Link
│   └── ThemeToggle
└── Main Content (Routes)
    ├── DashboardRoute
    ├── CoursesRoute
    │   ├── PageHeader
    │   ├── CourseList
    │   │   ├── CourseCard (×N)
    │   │   └── CourseFilters
    │   └── CourseDetailModal
    ├── NotesRoute
    │   ├── PageHeader
    │   ├── NoteList
    │   │   ├── NoteCard (×N)
    │   │   └── NoteCategories
    │   └── NoteEditor
    ├── StatisticsRoute
    │   ├── PageHeader
    │   ├── StatsOverview
    │   │   ├── StatCard (×4)
    │   │   └── TrendChart
    │   └── WeeklyReport
    └── SettingsRoute
        ├── PageHeader
        ├── ProfileSection
        ├── PreferencesSection
        └── AccountSection
```

## API Endpoints

**当前阶段**：无后端 API 调用，全部使用 mock 数据

**预留 API 规范**（后续集成参考）：

```
# 课程相关
GET    /api/courses           # 获取课程列表
GET    /api/courses/:id       # 获取课程详情
POST   /api/courses/:id/progress  # 更新学习进度

# 笔记相关
GET    /api/notes             # 获取笔记列表
GET    /api/notes/:id         # 获取笔记详情
POST   /api/notes             # 创建笔记
PUT    /api/notes/:id         # 更新笔记
DELETE /api/notes/:id         # 删除笔记

# 统计相关
GET    /api/statistics/overview    # 获取概览统计
GET    /api/statistics/weekly      # 获取周报数据
GET    /api/statistics/trends      # 获取趋势数据

# 设置相关
GET    /api/settings/profile       # 获取用户资料
PUT    /api/settings/profile       # 更新用户资料
GET    /api/settings/preferences   # 获取偏好设置
PUT    /api/settings/preferences   # 更新偏好设置
```

## Risks / Trade-offs

### Risk 1: 路由迁移可能破坏现有导航

**风险**：从锚点导航迁移到 React Router 可能导致现有功能失效

**缓解措施**：
- 采用渐进式迁移策略
- 保留 Dashboard 作为默认路由
- 充分测试所有导航链接

### Risk 2: Mock 数据结构与真实 API 不匹配

**风险**：当前设计的 mock 数据结构可能与未来 API 响应不一致

**缓解措施**：
- 参考 REST API 最佳实践设计数据结构
- 使用 TypeScript 接口定义数据契约
- 后续集成时创建 API 适配层

### Risk 3: 性能影响

**风险**：新增多个页面组件可能影响首屏加载性能

**缓解措施**：
- 使用 React Router 的懒加载功能
- 代码分割，按需加载页面组件
- 优化 mock 数据体积

## Migration Plan

### Phase 1: 依赖安装
1. 安装 `react-router-dom`
2. 验证与现有依赖兼容性

### Phase 2: 路由配置
1. 在 `App.tsx` 中配置 Router
2. 创建基础路由结构
3. 更新 Sidebar 组件添加路由链接

### Phase 3: 页面实现
1. 实现 CoursesPage + mock 数据
2. 实现 NotesPage + mock 数据
3. 实现 StatisticsPage + mock 数据
4. 实现 SettingsPage + mock 数据

### Phase 4: 测试与优化
1. 测试所有路由导航
2. 验证响应式布局
3. 检查暗色模式兼容性
4. 性能优化（代码分割）

### Rollback Plan

如果路由迁移导致严重问题：
1. 回退 `package.json` 和 `package-lock.json`
2. 恢复 `App.tsx` 到锚点导航版本
3. 恢复 Sidebar 组件原始实现

**回滚触发条件**：
- 路由导航完全失效
- 性能严重下降（FCP > 3s）
- 破坏暗色模式功能

## Open Questions

1. **状态管理**：是否需要引入全局状态管理（如 Zustand）来管理跨页面状态？
   - 当前决策：暂不引入，使用组件级 state + localStorage

2. **图表库**：统计页面需要可视化图表，选择哪个库？
   - 候选方案：Recharts、Chart.js、 Victory
   - 待决策：需要在实现阶段评估

3. **笔记编辑器**：笔记页面需要富文本编辑功能，使用什么方案？
   - 候选方案：Lexical、TipTap、Quill
   - 待决策：需要进一步调研
