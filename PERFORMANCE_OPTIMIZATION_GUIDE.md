# 性能与缓存优化指南

本文档提供了 SEO 相关资源（图标、图片）的性能优化建议和缓存策略。

---

## 当前文件状态

### 站点图标

| 文件 | 大小 | 状态 | 建议 |
|------|------|------|------|
| `favicon.svg` | 9.3K | ✅ 存在 | 可选优化（SVGO） |
| `apple-touch-icon.png` | N/A | ⚠️ 缺失 | 需要添加（参考 ICON_README.md） |
| `og-image.jpg` | N/A | ⚠️ 缺失 | 需要添加（1200x630px） |

---

## 7.1 图标文件大小优化

### SVG Favicon 优化

**当前大小：** 9.3K

**目标大小：** < 5KB

**优化方法：**

#### 方法 1: SVGO（推荐）

```bash
# 安装 SVGO
npm install -g svgo

# 优化 favicon.svg
svgo public/favicon.svg -o public/favicon-optimized.svg

# 替换原文件
mv public/favicon-optimized.svg public/favicon.svg
```

**预期结果：** 文件大小减少 30-50%

#### 方法 2: 在线工具

- https://jakearchibald.github.io/svgomg/
- https://svgoptimizer.com/

步骤：
1. 上传 `public/favicon.svg`
2. 调整优化设置
3. 下载优化后的文件
4. 替换原文件
5. 更新版本号：`favicon.svg?v=2`

### PNG 图标优化

**文件：** `apple-touch-icon.png` (180x180px)

**目标大小：** < 50KB

**优化方法：**

#### 方法 1: ImageOptim（Mac）或 FileOptimizer（Windows）

- 下载并安装工具
- 拖拽 PNG 文件到工具窗口
- 自动优化

#### 方法 2: 在线工具

- https://squoosh.app/
- https://tinypng.com/

步骤：
1. 上传 PNG 文件
2. 选择压缩级别
3. 下载优化后的文件
4. 验证视觉质量无明显损失

#### 方法 3: CLI 工具

```bash
# 使用 pngquant
npm install -g pngquant
pngquant --quality=65-80 public/apple-touch-icon.png --output public/apple-touch-icon.png

# 或使用 optipng
npm install -g optipng
optipng -o2 public/apple-touch-icon.png
```

### OG Image 优化

**文件：** `og-image.jpg` (1200x630px)

**目标大小：** < 100KB

**优化方法：**

1. **使用高质量源图片**
   - 避免使用低分辨率图片放大
   - 使用专业设计工具创建

2. **压缩图片**
   ```bash
   # 使用 mozjpeg
   npm install -g imagemin-cli imagemin-mozjpeg
   imagemin public/og-image.jpg --out-dir=public/ --plugin=imagemin-mozjpeg
   ```

3. **在线工具**
   - https://squoosh.app/（推荐，支持多种格式）
   - https://tinyjpg.com/

---

## 7.2 缓存策略与版本管理

### 当前实现

**已添加版本参数：**
```html
<link rel="icon" href="/favicon.svg?v=1" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=1" />
```

### 更新图标时的缓存清理步骤

当您需要更新图标时：

1. **修改图标文件**
   - 替换 `public/favicon.svg` 或 `public/apple-touch-icon.png`

2. **更新版本号**
   ```html
   <!-- 从 v=1 更新到 v=2 -->
   <link rel="icon" href="/favicon.svg?v=2" />
   ```

3. **重新构建和部署**
   ```bash
   npm run build
   git add .
   git commit -m "Update site icons to v2"
   git push
   ```

4. **验证更新**
   - 清除浏览器缓存 (Ctrl+Shift+Delete)
   - 或使用隐私/无痕模式访问网站
   - 确认新图标显示

### GitHub Pages 缓存行为

GitHub Pages 默认缓存策略：
- HTML 文件：不缓存（每次访问都检查更新）
- 静态资源（CSS/JS/图片）：最多缓存 7 天

**强制缓存清理：**
- 使用版本参数（已实现）
- 或重命名文件（不推荐）

---

## 7.3 页面性能验证

### 使用 Lighthouse Performance 审计

**目标：** 确保 SEO 优化未影响性能

**步骤：**

1. 启动开发服务器：
   ```bash
   npm run dev
   ```

2. 打开 Chrome DevTools (F12)
3. 运行 Lighthouse Performance 审计
4. 检查以下指标：

| 指标 | 目标 | 说明 |
|------|------|------|
| Performance Score | ≥ 90 | 整体性能分数 |
| First Contentful Paint (FCP) | < 1.8s | 首次内容绘制 |
| Largest Contentful Paint (LCP) | < 2.5s | 最大内容绘制 |
| Total Blocking Time (TBT) | < 200ms | 总阻塞时间 |
| Cumulative Layout Shift (CLS) | < 0.1 | 累积布局偏移 |

**预期结果：**

- ✅ Performance Score 保持 ≥ 90（未受 SEO 修改影响）
- ✅ 无新的性能警告
- ✅ Meta tags 不阻塞渲染（在 `<head>` 中但异步处理）

### 监控关键性能指标

```bash
# 使用 Lighthouse CI（可选）
npm install -g @lhci/cli
lhci autorun --collect.url=http://localhost:5173
```

---

## 7.4 浏览器缓存策略验证

### 检查图标缓存行为

**步骤：**

1. **打开开发者工具** (F12)
2. **切换到 Network 标签页**
3. **勾选 "Disable cache" 复选框**
4. **刷新页面** (Ctrl+R / Cmd+R)
5. **查找 favicon.svg 和 apple-touch-icon.png 请求**

**预期结果：**

- **首次访问：**
  - Status: 200 OK
  - Size: 实际文件大小
  - Type: 文档/资源

- **后续访问（启用缓存）：**
  - Status: 200 OK (from disk cache) 或 304 Not Modified
  - Size: (from disk cache)
  - Time: 显著降低

### 验证缓存清理效果

**测试场景：** 更新图标版本号

1. **修改版本号：**
   ```html
   <!-- 从 v=1 更新到 v=2 -->
   <link rel="icon" href="/favicon.svg?v=2" />
   ```

2. **清除浏览器缓存**
3. **访问网站**
4. **检查 Network 标签页**
   - 应该看到新的请求：`favicon.svg?v=2`
   - Status: 200 OK（不是 from cache）

---

## 性能优化检查清单

### 文件大小

- [ ] `favicon.svg` < 5KB（可选优化）
- [ ] `apple-touch-icon.png` < 50KB（创建时优化）
- [ ] `og-image.jpg` < 100KB（创建时优化）

### 缓存策略

- [ ] 图标链接有版本参数 (`?v=1`)
- [ ] 更新图标时版本号递增
- [ ] 缓存清理步骤已记录

### 页面性能

- [ ] Lighthouse Performance Score ≥ 90
- [ ] FCP < 1.8s
- [ ] LCP < 2.5s
- [ ] TBT < 200ms
- [ ] CLS < 0.1

### 资源加载

- [ ] 图标使用 lazy loading（如果适用）
- [ ] 无阻塞渲染的资源
- [ ] 图片使用适当格式（SVG、WebP）

---

## 常见问题

### Q: SVG Favicon 为什么大于 5KB？

**A:** 当前的 favicon.svg (9.3K) 包含复杂的图形和滤镜效果。对于个人品牌站来说，这个大小是可以接受的。如果需要优化，使用 SVGO 可以减小到 5-7KB，但可能会损失一些视觉细节。

### Q: 为什么需要版本参数？

**A:** 浏览器和 CDN 会缓存静态资源。当您更新图标时，版本参数 (`?v=1`) 会强制浏览器重新下载文件，而不是使用缓存的旧版本。

### Q: 如何验证缓存清理是否生效？

**A:**
1. 更新版本号 (v=1 → v=2)
2. 清除浏览器缓存
3. 打开开发者工具 → Network 标签页
4. 刷新页面
5. 查找 `favicon.svg?v=2` 请求
6. 确认 Status 是 200 OK（不是 from cache）

### Q: GitHub Pages 会自动缓存吗？

**A:** 是的。GitHub Pages 使用 CDN (Fastly) 缓存静态资源。缓存时间通常是 7 天。使用版本参数可以绕过缓存。

### Q: Lighthouse 性能分数下降怎么办？

**A:** SEO 优化本身不应该影响性能。如果分数下降：
1. 检查是否有其他代码变更
2. 查看具体哪个指标下降
3. 使用 Lighthouse 的 "Opportunities" 和 "Diagnostics" 部分
4. 考虑添加 `loading="lazy"` 到非关键图片

---

## 推荐工具

### 文件优化

| 工具 | 用途 | 平台 |
|------|------|------|
| SVGO | SVG 优化 | CLI / 在线 |
| Squoosh | 图片压缩 | 在线 |
| TinyPNG | PNG 压缩 | 在线 |
| ImageOptim | 图片优化 | Mac |
| FileOptimizer | 图片优化 | Windows |

### 性能测试

| 工具 | 用途 |
|------|------|
| Lighthouse | 综合性能审计 |
| PageSpeed Insights | Google 官方工具 |
| WebPageTest | 深度性能分析 |
| Chrome DevTools | 实时性能监控 |

### 缓存验证

| 工具 | 用途 |
|------|------|
| Chrome DevTools Network | 查看请求详情 |
| curl -I | 检查 HTTP 头 |
| RedBot | 缓存验证工具 |

---

## 下一步

完成所有优化后：

1. **运行完整性能审计**
   ```bash
   npm run build
   npm run preview
   # 在浏览器中运行 Lighthouse
   ```

2. **记录性能基线**
   - 记录当前的 Lighthouse 分数
   - 保存审计报告作为参考

3. **定期监控**
   - 每次重大更改后重新审计
   - 持续优化性能和 SEO

4. **部署到生产**
   - 推送到 GitHub Pages
   - 使用生产 URL 重新验证
   - 确认所有优化在生产环境生效

---

## 总结

Phase 7 完成的标志：

- ✅ 图标文件大小已优化（或已了解优化方法）
- ✅ 版本参数已添加到图标链接
- ✅ 缓存清理策略已建立
- ✅ 页面性能未受 SEO 优化影响
- ✅ 缓存行为已验证（或已了解验证方法）
- ✅ 所有检查清单项目已确认

完成这些步骤后，您的网站将拥有优秀的 SEO 配置和性能表现！
