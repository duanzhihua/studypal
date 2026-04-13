## 1. Phase 1 - SEO 配置文件

- [ ] 1.1 创建 `/src/config/seo.ts` 文件，导出 SEO 常量（title、description、keywords）
- [ ] 1.2 配置合适的 SEO 文本内容（需要用户提供或确认默认值）
- [ ] 1.3 添加 TypeScript 类型定义，确保类型安全

**Phase 1 完成后请 review SEO 配置内容。**

## 2. Phase 2 - HTML Meta Tags 实现

- [ ] 2.1 修改 `index.html`，添加 `<title>` 标签（使用 SEO config 中的 title）
- [ ] 2.2 添加 `<meta name="description">` 标签
- [ ] 2.3 添加 `<meta name="keywords">` 标签
- [ ] 2.4 添加 `<meta name="viewport">` 标签（如不存在）
- [ ] 2.5 添加 Open Graph tags（og:title、og:description、og:type、og:url、og:image）
- [ ] 2.6 添加 Twitter Card tags（twitter:card、twitter:title、twitter:description、twitter:image）
- [ ] 2.7 添加 `<link rel="canonical">` 标签，指向完整 URL

**Phase 2 完成后请在浏览器中查看页面源代码，验证所有 meta tags 正确渲染。**

## 3. Phase 3 - Robots.txt 文件

- [ ] 3.1 在 `/public/` 目录下创建 `robots.txt` 文件
- [ ] 3.2 添加 `User-agent: *` 和 `Allow: /` 指令
- [ ] 3.3 添加 `Sitemap` 指令，指向 sitemap.xml（即使文件暂不存在）
- [ ] 3.4 验证 robots.txt 语法正确（使用在线验证工具）

**Phase 3 完成后请确认 robots.txt 在生产环境可访问。**

## 4. Phase 4 - 站点图标（Favicon）

- [ ] 4.1 准备或设计 SVG 格式 favicon 文件（/public/favicon.svg）
- [ ] 4.2 准备或设计 PNG 格式 Apple Touch Icon 文件（/public/apple-touch-icon.png，180x180px）
- [ ] 4.3 在 `index.html` 中添加 `<link rel="icon">` 标签引用 SVG favicon
- [ ] 4.4 在 `index.html` 中添加 `<link rel="apple-touch-icon">` 标签引用 PNG 图标
- [ ] 4.5 在浏览器中测试 favicon 显示效果（标签页、书签、历史记录）

**Phase 4 完成后请在不同浏览器和设备上验证图标显示效果。**

## 5. Phase 5 - 语义化 HTML 审计与修复

- [ ] 5.1 审计 `App.tsx`，将主要内容包裹在 `<main>` 元素中
- [ ] 5.2 审计 `Navigation.tsx`，确保导航使用 `<nav>` 元素
- [ ] 5.3 审计各 Section 组件（Hero、Projects、About），确保使用 `<section>` 元素
- [ ] 5.4 审计页脚组件（如存在），确保使用 `<footer>` 元素
- [ ] 5.5 审计头部组件（如存在），确保使用 `<header>` 元素
- [ ] 5.6 检查页面标题层级（h1-h6），确保只有一个 h1 且层级正确
- [ ] 5.7 检查所有图片的 alt 属性，确保描述性文本完整
- [ ] 5.8 检查所有链接的锚点文本，确保具有描述性
- [ ] 5.9 验证语义化 HTML 改动未影响样式和布局

**Phase 5 完成后请使用 Lighthouse 可访问性审计验证改进效果。**

## 6. Phase 6 - SEO 验证与测试

- [ ] 6.1 使用 Google Lighthouse 进行 SEO 审计，目标分数 ≥ 90
- [ ] 6.2 使用 Facebook Sharing Debugger 验证 Open Graph tags
- [ ] 6.3 使用 Twitter Card Validator 验证 Twitter Card tags
- [ ] 6.4 使用 Google Search Console（或 robots.txt 验证工具）验证 robots.txt
- [ ] 6.5 在搜索引擎中搜索站点 URL，验证 meta description 显示效果
- [ ] 6.6 在移动设备上测试所有 SEO 元素（meta tags、icons、语义化 HTML）

**Phase 6 完成后请提供 SEO 审计报告截图作为验证。**

## 7. Phase 7 - 性能与缓存优化

- [ ] 7.1 验证 favicon 和其他图标文件大小合理（SVG < 5KB，PNG 压缩）
- [ ] 7.2 为图标链接添加版本参数（如 `?v=1`）支持缓存清理
- [ ] 7.3 验证页面加载速度未受影响（Lighthouse Performance 分数）
- [ ] 7.4 使用浏览器开发者工具验证图标缓存策略

**Phase 7 完成后进行最终性能审查。**
