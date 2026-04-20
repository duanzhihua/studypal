## Context

当前项目是一个纯前端个人品牌站，使用 React 19 + Vite 8 + Tailwind CSS 4 构建。现有架构为单页滚动应用，组件扁平化组织在 `src/components/` 目录下。

为了将品牌站改造为 StudyPal 学习 Dashboard，我们需要：
1. 重构主展示区域为功能丰富的学习管理界面
2. 添加多个新的功能模块（导航、统计、目标、建议、图表）
3. 保持现有技术栈和构建流程不变
4. 复用现有组件和样式系统

## Goals / Non-Goals

**Goals:**
- 创建功能完整的学习 Dashboard 界面，包含所有核心功能模块
- 保持暗色模式支持和响应式布局
- 复用现有组件（ThemeToggle、StarfieldBackground、卡片样式）
- 使用 mock 数据展示所有功能，为后续后端集成预留接口
- 保持代码组织清晰，便于未来扩展

**Non-Goals:**
- 不涉及后端 API 集成
- 不涉及真实 AI 功能调用
- 不涉及用户认证和多用户管理
- 不涉及数据库持久化（仅 localStorage）
- 不保留原有品牌站的完整展示（ProjectsSection/ContactSection 可能被移除）

## Decisions

### 1. 组件架构选择

**决策**: 采用扁平化组件结构，按功能模块组织

**理由**:
- 当前项目已是扁平结构，保持一致性
- 功能模块相对独立，不需要复杂的目录层级
- 便于快速开发和后续重构

**替代方案**: 考虑了 feature-based 目录结构（如 `src/features/learning/`），但当前阶段功能相对简单，扁平结构更合适

```
src/
├─ components/
│  ├─ StudyPalDashboard.tsx       (主容器)
│  ├─ SidebarNavigation.tsx       (左侧导航)
│  ├─ StatisticsCards.tsx         (统计卡片)
│  ├─ DailyGoals.tsx              (每日目标)
│  ├─ LearningSuggestions.tsx     (AI 建议)
│  ├─ TrendCharts.tsx             (趋势图表)
│  ├─ ThemeToggle.tsx             (复用现有)
│  └─ StarfieldBackground.tsx     (复用现有)
├─ lib/
│  ├─ mockData.ts                 (mock 数据)
│  └─ storage.ts                  (localStorage 工具)
└─ types/
   └─ learning.ts                 (类型定义)
```

### 2. 图表库选择

**决策**: 使用 `recharts`

**理由**:
- React 原生支持，TypeScript 友好
- 与 Tailwind CSS 集成良好
- 声明式 API，易于维护
- 包体积相对较小（~50KB gzipped）

**替代方案**:
- `chart.js`: 功能更强大，但非 React 原生，需要额外封装
- `victory`: 功能丰富，但包体积较大
- 手写 SVG: 开发成本高，不适合快速原型

### 3. 图标库选择

**决策**: 使用 `lucide-react`

**理由**:
- React 原生组件，开箱即用
- Tree-shakable，按需导入
- 设计风格现代，与 Tailwind 默认风格一致
- 包体积小（< 5KB gzipped for typical usage）

### 4. 状态管理策略

**决策**: 使用 React Context + useState，暂不引入额外状态管理库

**理由**:
- 当前功能相对简单，组件级状态足够
- 避免过早优化和额外依赖
- 为未来扩展预留接口（可轻松迁移到 Zustand/Jotai）

**数据流**:
```
StudyPalDashboard (Context Provider)
  ├─ StatisticsCards (只读 mock 数据)
  ├─ DailyGoals (读写 localStorage)
  ├─ LearningSuggestions (只读 mock 数据)
  └─ TrendCharts (只读 mock 数据)
```

### 5. 布局响应式策略

**决策**: 使用 Tailwind CSS 响应式断点，移动端采用侧边栏折叠

**理由**:
- Tailwind 响应式系统已配置完善
- 移动端优先，渐进增强
- 侧边栏在移动端使用抽屉式导航（Drawer）

**断点策略**:
- `mobile` (< 768px): 侧边栏隐藏，汉堡菜单触发
- `tablet` (768px - 1024px): 侧边栏可折叠
- `desktop` (> 1024px): 侧边栏始终展开

### 6. 数据持久化策略

**决策**: 仅每日目标使用 localStorage 持久化，其他数据使用 mock

**理由**:
- 每日目标需要用户交互，需要持久化体验
- 统计数据、建议、图表为演示性质，mock 数据即可
- 避免过度工程化

**localStorage Schema**:
```typescript
interface StudyPalStorage {
  dailyGoals: {
    id: string
    title: string
    completed: boolean
    createdAt: string
  }[]
}
```

## 组件层级图

```
┌─────────────────────────────────────────────────────────────────────────┐
│  StudyPalDashboard (主容器)                                              │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │  StarfieldBackground (复用，可选淡入淡出)                          │  │
│  │  ┌─────────────────────────────────────────────────────────────┐  │  │
│  │  │  ThemeToggle (复用，右上角)                                 │  │  │
│  │  │                                                            │  │  │
│  │  │  ┌─────────────────┬─────────────────────────────────────┐ │  │  │
│  │  │  │                 │                                      │ │  │  │
│  │  │  │  Sidebar        │  Main Content Area                   │ │  │  │
│  │  │  │  Navigation     │  ┌─────────────────────────────────┐ │ │  │  │
│  │  │  │                 │  │  StatisticsCards (4 cards)      │ │ │  │  │
│  │  │  │  - 仪表盘       │  │  ┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐ │ │ │  │  │
│  │  │  │  - 课程         │  │  │今日 ││本周 ││完成 ││总时长│ │ │ │  │  │
│  │  │  │  - 笔记         │  │  │任务 ││任务 ││目标 ││学习 │ │ │ │  │  │
│  │  │  │  - 统计         │  │  └─────┘ └─────┘ └─────┘ └─────┘ │ │ │  │  │
│  │  │  │  - 设置         │  └─────────────────────────────────┘ │ │  │  │
│  │  │  │                 │                                        │ │  │  │
│  │  │  │ (可折叠)        │  ┌─────────────────────────────────┐ │ │  │  │
│  │  │  │                 │  │  DailyGoals                      │ │ │  │  │
│  │  │  │                 │  │  ┌─────────────────────────────┐ │ │ │  │  │
│  │  │  │                 │  │  │ [x] 完成 React Hooks 学习   │ │ │ │  │  │
│  │  │  │                 │  │  │ [ ] 复习 TypeScript 泛型    │ │ │ │  │  │
│  │  │  │                 │  │  │ [ ] 阅读 RFC 2119 规范      │ │ │ │  │  │
│  │  │  │                 │  │  │ [+ 添加新目标]              │ │ │ │  │  │
│  │  │  │                 │  │  └─────────────────────────────┘ │ │ │  │  │
│  │  │  │                 │  └─────────────────────────────────┘ │ │  │  │
│  │  │  │                 │                                        │ │  │  │
│  │  │  │                 │  ┌─────────────────────────────────┐ │ │  │  │
│  │  │  │                 │  │  LearningSuggestions            │ │ │  │  │
│  │  │  │                 │  │  ┌─────────────────────────────┐ │ │ │  │  │
│  │  │  │                 │  │  │ 💡 建议增加 TypeScript 类型  │ │ │ │  │  │
│  │  │  │                 │  │  │ 练习，你最近的代码类型覆盖   │ │ │ │  │  │
│  │  │  │                 │  │  │ 率为 45%，低于推荐的 60%     │ │ │ │  │  │
│  │  │  │                 │  │  └─────────────────────────────┘ │ │ │  │  │
│  │  │  │                 │  └─────────────────────────────────┘ │ │  │  │
│  │  │  │                 │                                        │ │  │  │
│  │  │  │                 │  ┌─────────────────────────────────┐ │ │  │  │
│  │  │  │                 │  │  TrendCharts                     │ │ │  │  │
│  │  │  │                 │  │  ┌─────────────────────────────┐ │ │ │  │  │
│  │  │  │                 │  │  │     [周/月学习时间趋势图]     │ │ │ │  │  │
│  │  │  │                 │  │  │     ▃▅▆▃▅▇▅▅▃▅▆▅▅▆▅▅▅▅     │ │ │ │  │  │
│  │  │  │                 │  │  │     [切换] 周 | 月           │ │ │ │  │  │
│  │  │  │                 │  │  └─────────────────────────────┘ │ │ │  │  │
│  │  │  │                 │  └─────────────────────────────────┘ │ │  │  │
│  │  │  │                 │                                        │ │  │  │
│  │  │  └─────────────────┴──────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

## Mock 数据设计

### 统计卡片数据
```typescript
interface StatisticsData {
  todayTasks: number        // 今日任务数
  weekTasks: number         // 本周任务数
  completedGoals: number    // 已完成目标
  totalStudyHours: number   // 总学习时长（小时）
}
```

### 每日目标数据
```typescript
interface DailyGoal {
  id: string
  title: string
  completed: boolean
  createdAt: string
}
```

### AI 建议数据
```typescript
interface LearningSuggestion {
  id: string
  type: 'tip' | 'warning' | 'suggestion'
  content: string
  priority: 'high' | 'medium' | 'low'
}
```

### 趋势图数据
```typescript
interface TrendData {
  week: { day: string; hours: number }[]    // 最近 7 天
  month: { day: string; hours: number }[]   // 最近 30 天
}
```

## API 端点规范（预留）

当前版本使用 mock 数据，以下端点为未来后端集成预留：

### 统计数据
```
GET /api/v1/statistics
Response: {
  todayTasks: number,
  weekTasks: number,
  completedGoals: number,
  totalStudyHours: number
}
```

### 每日目标
```
GET /api/v1/goals
Response: { goals: DailyGoal[] }

POST /api/v1/goals
Request: { title: string }
Response: { goal: DailyGoal }

PATCH /api/v1/goals/:id
Request: { completed?: boolean }
Response: { goal: DailyGoal }

DELETE /api/v1/goals/:id
Response: { success: boolean }
```

### AI 建议
```
GET /api/v1/suggestions
Response: { suggestions: LearningSuggestion[] }
```

### 趋势数据
```
GET /api/v1/trends?period=week|month
Response: { data: TrendData }
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 新增依赖（recharts、lucide-react）增加 bundle 大小 | 使用 tree-shaking，按需导入；未来可考虑使用更轻量的替代方案 |
| 组件数量增加，首屏加载性能可能下降 | 保持组件懒加载；使用 React.memo 避免不必要重渲染 |
| Mock 数据结构与未来 API 不匹配 | 设计 mock 数据时参考 RESTful 最佳实践；预留类型定义接口 |
| 移动端布局复杂度高 | 采用渐进式响应式设计，先保证桌面端体验，再优化移动端 |
| localStorage 存储限制（5MB） | 仅存储必要数据（目标列表）；设置数据过期清理机制 |

## Migration Plan

### 实施步骤

1. **Phase 1: 环境准备**
   - 安装新依赖：`recharts`、`lucide-react`
   - 创建新目录结构：`src/lib/`、`src/types/`
   - 保留原有组件作为备份

2. **Phase 2: 类型定义和 Mock 数据**
   - 创建 `src/types/learning.ts`
   - 创建 `src/lib/mockData.ts`
   - 创建 `src/lib/storage.ts`

3. **Phase 3: 核心组件开发**
   - 创建 `SidebarNavigation.tsx`
   - 创建 `StatisticsCards.tsx`
   - 创建 `DailyGoals.tsx`（含 localStorage 集成）

4. **Phase 4: 高级组件开发**
   - 创建 `LearningSuggestions.tsx`
   - 创建 `TrendCharts.tsx`

5. **Phase 5: 主容器集成**
   - 创建 `StudyPalDashboard.tsx`
   - 修改 `App.tsx` 替换原有内容
   - 测试暗色模式和响应式布局

6. **Phase 6: 清理和优化**
   - 移除不再使用的组件（可选）
   - 性能优化和代码审查
   - 文档更新

### 回滚策略

- 保留原有 `HeroSection.tsx`、`ProjectsSection.tsx`、`ContactSection.tsx`
- 通过修改 `App.tsx` 即可快速恢复原有品牌站
- Git 版本控制支持完整回滚

## Open Questions

1. **是否需要保留原有品牌站内容作为独立页面？**
   - 当前方案完全替换，未来可通过路由支持"关于我"页面

2. **移动端侧边栏交互方式？**
   - 推荐：汉堡菜单 + 抽屉式导航
   - 待用户确认

3. **趋势图是否需要支持更多维度？（如任务完成率、学习效率等）**
   - 当前仅支持学习时长
   - 待后续迭代确认

4. **是否需要添加数据导出功能？**
   - 不在当前 scope，可作为未来增强功能
