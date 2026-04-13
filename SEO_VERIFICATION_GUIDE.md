# SEO 验证指南

本文档提供了 SEO 优化的验证步骤和工具。请按照以下步骤完成 Phase 6 的验证。

## 前置准备

### 1. 启动开发服务器

```bash
npm run dev
```

开发服务器将运行在 `http://localhost:5173/`

### 2. 构建生产版本（可选）

```bash
npm run build
npm run preview
```

生产预览将运行在 `http://localhost:4173/`

---

## 6.1 Google Lighthouse SEO 审计

### 目标分数: ≥ 90

**步骤：**

1. 在 Chrome 浏览器中打开您的网站（`http://localhost:5173/`）
2. 打开开发者工具 (F12 或右键 → 检查)
3. 点击 **Lighthouse** 标签页
4. 选择 **SEO** 类别（建议同时选择 Performance、Accessibility）
5. 点击 **Analyze page load**
6. 等待分析完成

**预期结果：**

- ✅ SEO 分数 ≥ 90
- ✅ 所有 SEO 检查项通过：
  - 文档有 title 元素
  - meta description 存在
  - 链接有描述性文本
  - 页面可成功爬取
  - robots.txt 有效
  - 图片有 alt 属性

**如果分数低于 90：**

- 查看失败的检查项
- 参考下方的"修复建议"部分
- 重新运行审计直到达到目标分数

---

## 6.2 Facebook Sharing Debugger（Open Graph 验证）

**工具地址：** https://developers.facebook.com/tools/debug/

**步骤：**

1. 访问 Facebook Sharing Debugger
2. 输入您的网站 URL（本地开发无法测试，需要部署后的 URL）
3. 点击 **Debug**

**预期结果：**

- ✅ 状态显示 "Success"
- ✅ 预览卡片显示正确的标题、描述和图片
- ✅ 所有 OG tags 被识别：
  - og:title
  - og:description
  - og:type (website)
  - og:url
  - og:image

**注意：** 本地开发环境无法测试，需要先部署到 GitHub Pages。

---

## 6.3 Twitter Card Validator

**工具地址：** https://cards-dev.twitter.com/validator

**步骤：**

1. 访问 Twitter Card Validator
2. 输入您的网站 URL（本地开发无法测试，需要部署后的 URL）
3. 点击 **Preview card**

**预期结果：**

- ✅ 卡片类型：Summary Card with Large Image
- ✅ 预览显示正确的：
  - twitter:card (summary_large_image)
  - twitter:title
  - twitter:description
  - twitter:image

**注意：** 本地开发环境无法测试，需要先部署到 GitHub Pages。

---

## 6.4 Robots.txt 验证

**工具选项：**

1. **Google Search Console Robots Testing Tool**（推荐）
   - 地址：https://search.google.com/test/robots.txt
   - 需要部署后的 URL

2. **在线 Robots.txt 验证器**
   - 地址：https://technicalseo.com/tools/robots-txt/
   - 可以直接粘贴文件内容

3. **手动验证**
   - 访问 `https://username.github.io/my-website/robots.txt`
   - 确认文件可访问

**步骤（手动验证）：**

1. 访问您的 GitHub Pages URL 下的 `/robots.txt`
2. 确认内容正确：
   ```
   User-agent: *
   Allow: /
   Sitemap: https://username.github.io/my-website/sitemap.xml
   ```

**预期结果：**

- ✅ 文件可访问（HTTP 200）
- ✅ 内容格式正确
- ✅ 无语法错误

---

## 6.5 搜索引擎 Meta Description 验证

**步骤：**

1. 在浏览器中打开您的网站
2. 右键 → 查看页面源代码 (Ctrl+U / Cmd+Option+U)
3. 搜索 `<meta name="description"`
4. 确认内容正确

**预期结果：**

```html
<meta name="description" content="欢迎来到我的个人品牌站。这里展示了我的专业技能、项目经验和个人简介。探索我的作品集，了解我的技术栈和创造力。" />
```

**额外验证（Google）：**

1. 在 Google 中搜索：`site:username.github.io/my-website`
2. 查看搜索结果中的描述是否显示您的 meta description
3. 注意：Google 可能需要几天时间索引新站点

---

## 6.6 移动设备测试

**测试方法：**

1. **Chrome DevTools Device Mode**
   - 打开开发者工具 (F12)
   - 点击设备图标 (Toggle device toolbar, Ctrl+Shift+M)
   - 测试不同设备尺寸：
     - iPhone 12 Pro (390x844)
     - iPad Pro (1024x1366)
     - Responsive (自定义尺寸)

2. **真实设备测试**
   - 在手机/平板上打开网站
   - 检查所有 SEO 元素：
     - Meta tags 正确
     - Favicon 显示
     - 语义化 HTML 结构正确

**检查项：**

- ✅ 布局响应式正常
- ✅ 文本可读无需横向滚动
- ✅ Navigation 功能正常
- ✅ 所有 Section 可滚动访问
- ✅ Viewport meta tag 正确工作

---

## 快速验证清单

使用此清单快速验证所有 SEO 元素：

### HTML Meta Tags

- [ ] `<title>` 标签存在且内容有意义
- [ ] `<meta name="description">` 存在
- [ ] `<meta name="keywords">` 存在
- [ ] `<meta name="viewport">` 存在
- [ ] `<link rel="canonical">` 存在

### Open Graph Tags

- [ ] `<meta property="og:title">` 存在
- [ ] `<meta property="og:description">` 存在
- [ ] `<meta property="og:type">` = "website"
- [ ] `<meta property="og:url">` 有完整 URL
- [ ] `<meta property="og:image">` 有图片 URL

### Twitter Card Tags

- [ ] `<meta name="twitter:card">` = "summary_large_image"
- [ ] `<meta name="twitter:title">` 存在
- [ ] `<meta name="twitter:description">` 存在
- [ ] `<meta name="twitter:image">` 有图片 URL

### Robots.txt

- [ ] 文件位于 `/public/robots.txt`
- [ ] 文件可访问 (HTTP 200)
- [ ] 内容包含 `User-agent: *`
- [ ] 内容包含 `Allow: /`
- [ ] 内容包含 `Sitemap` 指令

### Site Icons

- [ ] `favicon.svg` 存在
- [ ] `<link rel="icon">` 引用正确
- [ ] `apple-touch-icon.png` 存在（或已添加占位说明）
- [ ] `<link rel="apple-touch-icon">` 引用正确

### Semantic HTML

- [ ] 主内容包裹在 `<main>` 中
- [ ] 导航使用 `<nav>`
- [ ] 各部分使用 `<section>` + `id` 属性
- [ ] 只有 1 个 `<h1>` 标签
- [ ] 标题层级正确 (h1 → h2 → h3)
- [ ] 所有图片有 `alt` 属性
- [ ] 所有链接有描述性文本

---

## 故障排查

### Lighthouse 分数低

| 问题 | 解决方案 |
|------|----------|
| "Document does not have a meta description" | 检查 `<meta name="description">` 是否存在 |
| "Links do not have descriptive text" | 为所有链接添加有意义的文本或 aria-label |
| "Images do not have alt attributes" | 为所有 `<img>` 添加 `alt` 属性 |
| "robots.txt is not valid" | 使用验证工具检查语法 |

### OG Tags 不生效

| 问题 | 解决方案 |
|------|----------|
| Facebook 缓存旧数据 | 在 Sharing Debugger 中点击 "Scrape Again" |
| 图片不显示 | 确保 og:image 是完整的绝对 URL (https://...) |
| 标题/描述不显示 | 检查标签是否在 `<head>` 中 |

### Robots.txt 无法访问

| 问题 | 解决方案 |
|------|----------|
| 404 错误 | 确认文件在 `/public/robots.txt`，而不是 `/src/` |
| 构建后丢失 | 运行 `npm run build` 并检查 `dist/robots.txt` |

---

## 部署后验证（GitHub Pages）

完成开发环境测试后，部署到 GitHub Pages 并重新验证：

1. **部署到 GitHub Pages**
   ```bash
   npm run build
   git add .
   git commit -m "Add SEO optimization"
   git push
   ```

2. **验证生产 URL**
   - 替换所有 `username` 为您的 GitHub 用户名
   - 完整 URL: `https://username.github.io/my-website/`

3. **重新运行所有验证**
   - Lighthouse 审计
   - Facebook Sharing Debugger
   - Twitter Card Validator
   - Robots.txt 可访问性

---

## 验证完成标准

Phase 6 完成的标志：

- ✅ Lighthouse SEO 分数 ≥ 90
- ✅ 所有 Meta Tags 在页面源代码中可见
- ✅ Robots.txt 可访问且格式正确
- ✅ 语义化 HTML 结构正确
- ✅ 移动设备显示正常
- ✅ 所有清单项目已勾选

---

## 需要用户操作的事项

以下事项需要您手动完成：

1. **更新 SEO 文本内容**
   - 编辑 `src/config/seo.ts`
   - 编辑 `index.html` 中的 meta tags
   - 替换占位文本为您的实际信息

2. **更新 GitHub Pages URL**
   - 替换所有 `username` 为您的 GitHub 用户名
   - 文件：
     - `src/config/seo.ts`
     - `index.html`
     - `public/robots.txt`

3. **提供 OG 图片**
   - 创建 `og-image.jpg` (1200x630px)
   - 放置到 `/public/` 目录
   - 更新 `index.html` 中的 `og:image` URL

4. **创建 Apple Touch Icon**
   - 参考 `public/ICON_README.md`
   - 添加 `apple-touch-icon.png` 到 `/public/`

完成以上操作后，所有 SEO 功能将完全生效！
