## Why

当前个人品牌站缺少基础的 SEO 优化配置，导致搜索引擎无法正确索引和理解站点内容。设置合适的 meta tags、语义化 HTML 和 robots.txt 是提升站点可见性的基础工作，对于建立个人品牌至关重要。

## What Changes

- **新增**：HTML meta tags 配置（title、description、keywords、OG tags、Twitter Card）
- **新增**：`robots.txt` 文件，允许搜索引擎爬虫索引
- **审查与修复**：对现有 HTML 进行语义化审计，确保使用正确的 HTML5 语义标签（header、nav、main、section、article、footer 等）
- **新增**：favicon 和站点图标配置，提升浏览器标签页识别度

## Capabilities

### New Capabilities
- `seo-meta-tags`: SEO meta tags 配置能力，包含页面标题、描述、Open Graph 和 Twitter Card 标签
- `robots-txt`: robots.txt 文件配置，控制搜索引擎爬虫行为
- `semantic-html`: 语义化 HTML 结构，提升 SEO 和可访问性
- `site-icons`: 站点图标（favicon、apple-touch-icon）配置

### Modified Capabilities
（无：所有新增内容不影响现有规范的行为要求）

## Impact

- **新增文件**：
  - `/public/robots.txt` — 搜索引擎爬虫规则
  - `/public/favicon.ico`（或 SVG 格式）— 站点图标
  - `/public/apple-touch-icon.png` — iOS 设备图标
- **受影响文件**：
  - `index.html` — 添加 meta tags 和 icon links
  - 各组件文件 — 语义化 HTML 标签调整（如需要）
- **无破坏性变更**：纯增量添加，不影响现有功能
- **SEO 效果**：提升搜索引擎索引效率，改善社交分享预览效果

## Out of Scope

- **暂不实现**：结构化数据（JSON-LD、Schema.org）- 可在后续优化阶段添加
- **暂不实现**：Sitemap.xml 生成 - 可在后续内容丰富后添加
- **暂不实现**：Google Analytics 或其他追踪工具 - 隐私优先，暂不添加
- **不涉及**：付费广告或营销推广相关配置
