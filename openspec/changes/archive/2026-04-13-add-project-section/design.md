## Context

当前网站包含 Hero Section、粒子背景、主题切换和导航功能。Hero Section 中有一个 CTA 按钮，目前使用 `#` 作为占位符链接。网站采用 React 19 + Vite 7 + TypeScript + Tailwind CSS v4 技术栈，部署在 GitHub Pages。

## Goals / Non-Goals

**Goals:**
- 在 Hero Section 下方添加项目展示区域
- 实现响应式卡片布局，最少展示 4 个项目
- 提供流畅的悬浮交互效果
- 修改 Hero Section CTA 按钮实现平滑滚动到项目区域
- 确保图片懒加载，不影响首屏性能

**Non-Goals:**
- 不创建项目详情页
- 不添加项目搜索或筛选功能
- 不添加任何社交互动功能（点赞、评论等）

## Decisions

### 1. 组件结构设计

**决策**: 创建两个新组件 `ProjectsSection.tsx` 和 `ProjectCard.tsx`

**理由**:
- `ProjectsSection` 作为容器组件，负责布局和数据管理
- `ProjectCard` 作为展示组件，专注于单个项目的渲染
- 符合单一职责原则，便于复用和测试

**替代方案**: 单个组件内联所有逻辑
- **拒绝原因**: 代码复用性差，测试困难

### 2. 布局方案

**决策**: 使用 CSS Grid 实现响应式卡片布局

**理由**:
- Grid 提供更灵活的二维布局控制
- 通过 Tailwind 的 `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` 实现断点响应
- 比传统 Flexbox 更适合网格状内容

**替代方案**: Flexbox with flex-wrap
- **拒绝原因**: 卡片高度不一致时对齐困难

### 3. 悬浮效果实现

**决策**: 使用 Tailwind 的 `hover:` 和 `transition` 类组合

**理由**:
- 无需额外 CSS，利用 Tailwind 原生能力
- `hover:-translate-y-2` 实现上浮效果
- `hover:shadow-xl` 增强阴影
- `transition-all duration-300` 确保平滑过渡

**替代方案**: Framer Motion 动画库
- **拒绝原因**: 增加依赖和包体积，简单 CSS 过渡已足够

### 4. 图片优化策略

**决策**: 使用原生 `loading="lazy"` 属性

**理由**:
- 无需额外依赖
- 浏览器原生支持，性能最优
- 结合 `aspect-ratio` 防止布局偏移

**替代方案**: react-lazy-load-image-component
- **拒绝原因**: React 19 和现代浏览器已原生支持懒加载

### 5. 平滑滚动实现

**决策**: 使用 `scroll-behavior: smooth` + 锚点链接

**理由**:
- CSS 原生支持，无需 JavaScript
- 在 `html` 或 `body` 标签设置全局滚动行为
- CTA 按钮链接改为 `#projects`

**替代方案**: 使用 `scrollIntoView` API
- **拒绝原因**: 需要额外 JavaScript 代码，CSS 方案更简洁

### 6. 项目数据存储

**决策**: 组件内部静态数组定义项目数据

**理由**:
- 当前无后端，无需 API 集成
- 便于快速迭代和内容更新
- 未来可轻松迁移到外部数据源

**未来扩展**: 考虑从 JSON 文件或 CMS 获取数据

## Risks / Trade-offs

| Risk | Mitigation |
|------|-----------|
| 项目截图加载可能影响 LCP | 使用 `loading="lazy"` + 适当压缩图片 |
| 移动端 4 列布局可能过于拥挤 | 使用响应式 grid，移动端显示 1 列 |
| 卡片高度不一致导致布局错位 | 设置 `aspect-ratio` 固定图片高度 |
| 暗色模式下图片可能显示不佳 | 选择中性背景的截图，或添加边框 |

## Open Questions

1. **项目截图来源**: 需要准备 4 张项目截图，建议尺寸 16:9
2. **项目数据内容**: 需要确认每个项目的具体名称、描述和 GitHub 链接
