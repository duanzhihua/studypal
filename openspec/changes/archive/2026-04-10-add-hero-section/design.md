## Context

当前项目是一个全新的个人品牌网站，使用 Vite + React 19 + TypeScript + Tailwind CSS v4 技术栈。网站只有默认的 Vite 模板内容，需要添加一个具有科技感的 Hero Section 作为首页入口。

**约束条件：**
- 部署在 GitHub Pages，base path 为 `/my-website/`
- 首屏加载时间必须 < 2 秒
- 必须支持明亮/暗黑模式切换
- 所有组件使用 TypeScript + 函数式组件
- 样式必须使用 Tailwind CSS，禁止内联 style

## Goals / Non-Goals

**Goals:**
- 创建全屏高度的 Hero Section，展示个人品牌信息
- 实现高性能的星空粒子背景效果
- 提供流畅的明暗模式切换体验
- 确保移动端和桌面端都有良好的视觉效果

**Non-Goals:**
- 不实现全局导航栏（主题切换按钮当前放在 Hero 内）
- 不实现其他页面内容（Projects、About 等）
- 不使用重型 3D 库（如 Three.js）以保持性能

## Decisions

### 1. 粒子背景实现方案：原生 Canvas API

**决策：** 使用原生 Canvas API 实现星空粒子效果，不引入外部动画库。

**理由：**
- 零额外依赖，不增加 bundle size
- 完全控制粒子行为和性能
- 符合"首屏 < 2 秒"的性能目标

**替代方案：**
- Three.js / React Three Fiber：视觉效果最佳但 bundle 太大（~500KB+）
- CSS only 模拟：性能好但效果不够有机和流畅

### 2. 粒子系统架构

**粒子属性设计：**
- 位置：随机分布在屏幕上
- 大小：1-4px 随机，模拟距离感
- 透明度：0.3-1.0 随机，部分粒子会有"闪烁"效果
- 速度：极慢（0.2-0.5 px/frame），营造星空的宁静感
- 深度分层：3 层（远、中、近），不同深度有不同的大小、透明度和速度

**响应式粒子密度：**
- 桌面端（> 768px）：~150 个粒子
- 移动端（≤ 768px）：~80 个粒子
- 基于 `resize` 事件动态调整

### 3. 主题管理方案

**决策：** 使用 React Context + localStorage 持久化主题状态。

**实现细节：**
- 创建 `ThemeContext` 提供主题状态和切换函数
- 初始化时从 localStorage 读取用户偏好，或使用 `prefers-color-scheme` 作为默认值
- 主题切换时同步更新：
  - HTML `class`（用于 Tailwind 的 dark mode）
  - Canvas 粒子颜色（平滑过渡）

**替代方案：**
- CSS-only 主题切换：无法同步 Canvas 粒子颜色
- 第三方主题库（如 next-themes）：当前不需要，避免过度设计

### 4. 颜色方案

**暗黑模式：**
```css
背景：radial-gradient(circle at center, #1a1a2e 0%, #0f0f1a 100%)
粒子主色：#a5b4fc (indigo-300)
粒子高亮：#e0e7ff (indigo-100)
```

**明亮模式：**
```css
背景：radial-gradient(circle at center, #f0f4ff 0%, #e0e7ff 100%)
粒子主色：#4f46e5 (indigo-600)
粒子高亮：#6366f1 (indigo-500)
```

**过渡策略：**
- 使用 CSS `transition` 为背景色添加平滑过渡
- Canvas 粒子颜色在主题切换时立即更新（粒子数量少，视觉上可接受）

### 5. 组件架构

```
App.tsx
 └─ HeroSection.tsx
     ├─ StarfieldBackground.tsx (Canvas)
     ├─ HeroContent.tsx
     │   ├─ HeroText (Name + Role + Tagline)
     │   └─ CTAButton
     └─ ThemeToggle.tsx
```

**各组件职责：**
- `HeroSection`：容器组件，管理整体布局和主题状态
- `StarfieldBackground`：独立的 Canvas 组件，封装粒子系统逻辑
- `HeroContent`：纯展示组件，包含文本和 CTA
- `ThemeToggle`：按钮组件，触发主题切换

### 6. 性能优化策略

**Canvas 优化：**
- 使用 `requestAnimationFrame` 驱动动画循环
- 页面不可见时（`document.hidden`）暂停动画
- 支持 `prefers-reduced-motion` 媒体查询，禁用或减弱动画

**高 DPI 屏幕适配：**
```typescript
const dpr = window.devicePixelRatio || 1;
canvas.width = window.innerWidth * dpr;
canvas.height = window.innerHeight * dpr;
ctx.scale(dpr, dpr);
```

**组件卸载清理：**
- 在 `useEffect` cleanup 中取消 `requestAnimationFrame`
- 移除 `resize` 事件监听器

### 7. Tailwind 配置

**Dark Mode：** 使用 `class` 策略，通过 `dark:` 前缀实现暗黑模式样式。

**CSS 变量：** 使用 Tailwind v4 的 CSS 变量系统管理主题颜色，便于统一调整。

## Risks / Trade-offs

### Risk 1: Canvas 性能在低端设备上可能不足
**缓解：**
- 检测 `prefers-reduced-motion`，自动禁用或减弱动画
- 移动端减少粒子数量
- 提供 CSS 渐变作为 fallback（即使 JS 失败也有视觉效果）

### Risk 2: 主题切换时粒子颜色突变可能显得生硬
**缓解：**
- 考虑在主题切换时添加短暂的淡入淡出效果
- 或接受轻微的视觉跳跃（粒子数量少，用户可能不太注意）

### Risk 3: 纵横比极端的设备上粒子分布不均
**缓解：**
- 基于屏幕面积（而非宽度）计算粒子数量
- 超宽屏或竖屏时适当调整密度

### Trade-off: 视觉效果 vs 性能
- 选择更轻量的 Canvas 方案而非 Three.js，牺牲了一些视觉震撼度换取更快的加载速度
- 粒子数量控制在 150 以内，避免过多的 DOM 操作或绘制开销

## Open Questions

（无 - 所有关键技术决策已确定）

## Migration Plan

这是一个新网站的首次功能添加，无需数据迁移或兼容性处理。

**部署步骤：**
1. 创建所有组件文件
2. 更新 `App.tsx` 使用新的 Hero Section
3. 删除不再需要的默认模板资源（如 react.svg、vite.svg 等）
4. 测试明亮/暗黑模式切换
5. 在移动端和桌面端测试视觉效果和性能
6. 部署到 GitHub Pages

**回滚策略：**
- Git 版本控制，随时可回退到 Vite 默认模板
