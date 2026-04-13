## Context

当前个人品牌站使用 Vite 7 + React 19 构建，部署于 GitHub Pages（base path: `/my-website/`）。项目缺少基础的 SEO 配置，包括 meta tags、robots.txt 和语义化 HTML 结构。这导致搜索引擎难以正确索引站点内容，社交平台分享时也无法显示预览信息。

## Goals / Non-Goals

**Goals:**
- 配置完整的 HTML meta tags（title、description、OG、Twitter Card）
- 创建 robots.txt 允许搜索引擎索引
- 审计并修复语义化 HTML 结构
- 添加站点图标（favicon、apple-touch-icon）

**Non-Goals:**
- 不实现结构化数据（JSON-LD、Schema.org）
- 不生成 sitemap.xml
- 不集成 Google Analytics 或其他追踪工具
- 不涉及付费广告或营销推广配置

## Decisions

### 1. Meta Tags 实现方式

**决策：** 在 `index.html` 中静态配置 meta tags，而非使用 React Helmet 等动态方案

**理由：**
- 个人品牌站是单页应用，内容相对固定，无需动态 meta tags
- 静态配置更简单，无需额外的依赖和运行时开销
- 符合"首屏加载 < 2秒"的性能目标

**替代方案：** React Helmet / react-helmet-async — 过度设计，增加不必要的复杂度

### 2. Meta Tags 内容配置

**决策：** 将 meta tags 的文本内容（title、description、keywords）提取为 TypeScript 常量配置

**理由：**
- 便于集中管理和未来修改
- 支持多语言扩展（如需要）
- 符合项目的 TypeScript 规范

**配置位置：** `/src/config/seo.ts` 或 `/src/constants/seo.ts`

### 3. Robots.txt 配置策略

**决策：** 使用基础 robots.txt，允许所有搜索引擎爬虫索引

**理由：**
- 个人品牌站需要最大化可见性
- 无需阻止任何特定路径
- 未来可扩展添加 sitemap 引用

**内容：**
```
User-agent: *
Allow: /
Sitemap: https://username.github.io/my-website/sitemap.xml
```

### 4. 语义化 HTML 审计范围

**决策：** 重点审计和修复以下区域的语义化标签：
- 页面主体结构（使用 `<main>` 而非 `<div>`）
- Hero 区域（使用 `<section>`）
- 导航栏（确保使用 `<nav>`）
- 页脚（使用 `<footer>`）
- 内容区域（使用 `<article>` 或 `<section>`）

**理由：**
- HTML5 语义标签提升 SEO 和可访问性
- 屏幕阅读器能更好地理解页面结构
- 搜索引擎爬虫能识别页面主要内容

**不影响：** 现有组件的布局和样式（仅替换外层容器标签）

### 5. 站点图标方案

**决策：** 使用 SVG 格式 favicon + PNG 格式 apple-touch-icon

**理由：**
- SVG favicon 支持高 DPI 屏幕，文件体积小
- PNG apple-touch-icon 兼容 iOS 设备（iOS 不支持 SVG 图标）
- 符合现代浏览器的图标加载优先级

**文件位置：**
- `/public/favicon.svg` — 通用 SVG favicon
- `/public/apple-touch-icon.png` — iOS 设备图标（180x180px）

### 6. SEO 文本内容

**决策：** 提供可配置的 SEO 文本模板，但不在设计中硬编码具体内容

**理由：**
- SEO 文本（title、description、keywords）应由用户提供或确认
- 设计阶段提供结构，实施阶段填充内容

**需要确认的文本：**
- Title: "个人姓名 - 个人品牌定位"（建议长度 50-60 字符）
- Description: "1-2 句话描述个人背景和专业领域"（建议长度 150-160 字符）
- Keywords: "3-5 个核心关键词"

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| **SEO 文本不当影响排名** | 提供最佳实践建议，用户可根据实际情况调整 |
| **GitHub Pages base path 导致 URL 问题** | 所有绝对 URL 使用完整的 GitHub Pages URL |
| **语义化 HTML 改动导致样式失效** | 仅替换容器标签，不修改 className 和内联样式 |
| **Favicon 缓存导致更新延迟** | 使用版本化文件名（如 favicon.svg?v=2）强制更新 |
| **robots.txt 配置错误导致索引失败** | 使用 Google Search Console 验证 robots.txt 语法 |

## Migration Plan

### 阶段 1：添加 Meta Tags 和站点图标
1. 创建 `/src/config/seo.ts` 配置文件
2. 修改 `index.html`，添加 meta tags 和 icon links
3. 添加 favicon.svg 和 apple-touch-icon.png 到 `/public/`

### 阶段 2：创建 robots.txt
1. 创建 `/public/robots.txt` 文件
2. 配置允许所有搜索引擎索引

### 阶段 3：语义化 HTML 审计与修复
1. 审计各组件文件的 HTML 结构
2. 将非语义化容器标签（`<div>`）替换为语义化标签（`<main>`、`<section>`、`<nav>`、`<footer>`）
3. 验证样式和布局未受影响

### 阶段 4：验证与测试
1. 使用 Lighthouse SEO 审计工具验证
2. 使用 Facebook Sharing Debugger 验证 OG tags
3. 使用 Twitter Card Validator 验证 Twitter Card tags
4. 使用 Google Search Console 验证 robots.txt

### 回滚策略
- 每个阶段独立提交，如需回滚可按阶段 revert
- Meta Tags 修改仅涉及 `index.html`，风险低
- 语义化 HTML 改动可通过 Git diff 快速定位和回滚

## Open Questions

- [ ] 站主的具体 SEO 文本内容（title、description、keywords）？
- [ ] 是否已有现成的 favicon 或需要设计新的？
- [ ] GitHub Pages 的完整 URL 是什么（用于配置 robots.txt 和 sitemap）？
- [ ] 是否需要多语言 SEO 支持（中英文双语）？
