## Why

当前个人品牌站缺少项目展示区域，访客无法直观了解我的技术能力和作品集。添加项目展示区可以增强个人品牌的可信度，让潜在合作伙伴或雇主快速评估我的技术实力。

## What Changes

- **新增项目展示区域（Projects Section）**：在 Hero Section 下方添加新的区块，采用卡片式布局展示项目
- **修改 Hero Section CTA 按钮锚点**：将 CTA 按钮的链接从 `#` 更新为指向项目展示区域的锚点
- **新增项目卡片组件**：每个卡片包含项目截图、名称、简介、GitHub 链接
- **添加悬浮交互效果**：鼠标悬浮时卡片显示微动画效果（上浮、阴影增强等）

## Capabilities

### New Capabilities
- `project-showcase`: 项目展示区域，包含卡片式布局、项目信息展示、悬浮交互效果

### Modified Capabilities
- `hero-display`: CTA 按钮的锚点从 `#` 修改为 `#projects`，实现页面内跳转

## Impact

- **代码变更**：
  - 新增 `src/components/ProjectsSection.tsx` 组件
  - 新增 `src/components/ProjectCard.tsx` 子组件
  - 修改 `src/components/HeroSection.tsx` 中的 CTA 按钮链接
  - 更新 `src/App.tsx` 添加新的 Section 组件
- **依赖项**：无新增依赖
- **性能影响**：新增 4 张项目截图图片，使用 lazy loading 确保首屏性能
- **兼容性**：响应式设计，支持移动端和桌面端

---

## Out-of-Scope

本变更**不包含**以下功能（严禁开发）：

- 项目详情页（点击卡片不跳转到详情页面）
- 项目搜索功能
- 项目筛选/分类功能
- 项目点赞/收藏等社交功能
- 项目评论功能
