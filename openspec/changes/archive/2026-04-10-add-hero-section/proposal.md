## Why

这是一个全新的个人品牌网站，Hero Section 是访客的第一印象。需要建立一个具有科技感的视觉标识，展示个人身份（Atlas、大模型智能体全栈工程师）并提供项目入口。当前网站只有 Vite 默认模板内容，无法传达个人品牌信息。

## What Changes

- 添加全屏高度（`min-h-screen`）的 Hero Section
- 实现星空粒子背景效果：Canvas 粒子系统 + CSS 渐变底层
- 显示个人内容：姓名（Atlas）、职业（大模型智能体全栈工程师）、标语（构建下一个时代的 AI 智能体）
- 添加 CTA 按钮：链接到项目页面（当前使用 `#` 占位）
- 实现明暗模式切换功能
- 移除现有的 Vite 默认模板内容

## Capabilities

### New Capabilities
- `hero-display`: Hero 区域的内容展示能力，包括个人信息和 CTA 按钮
- `theme-switching`: 用户可在明亮模式和暗黑模式之间切换，切换时粒子背景颜色平滑过渡
- `particle-background`: 星空粒子背景效果，支持响应式粒子密度和性能优化

### Modified Capabilities
（无 - 这是新网站，没有现有规范需要修改）

## Impact

### 代码变更
- 修改 `src/App.tsx`：替换默认模板内容为 Hero Section
- 新增组件：
  - `src/components/HeroSection.tsx`：Hero 主组件
  - `src/components/StarfieldBackground.tsx`：Canvas 粒子背景
  - `src/components/ThemeToggle.tsx`：明暗模式切换按钮
- 可能需要新增 `src/hooks/useTheme.ts` 用于主题状态管理

### 依赖
- 无新增外部依赖（使用原生 Canvas API）

### 性能考虑
- Canvas 使用 `requestAnimationFrame` 优化动画性能
- 粒子数量响应式调整（桌面 ~150，移动端 ~80）
- 支持 `prefers-reduced-motion` 减弱动画效果

### 兼容性
- 高 DPI (Retina) 屏幕适配
- 移动端响应式布局

## Out of Scope

- 全局导航栏（主题切换按钮当前放置在 Hero 内，将来可能移至导航栏）
- 其他页面内容（Projects、About 等）
- 实际的项目页面链接实现（当前使用 `#` 占位）
- 复杂的 3D 效果或其他粒子动画变体
- 社交媒体链接或其他导航元素
