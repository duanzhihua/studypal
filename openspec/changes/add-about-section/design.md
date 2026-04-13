## Context

当前个人品牌站已具备 Hero 展示、项目展示、粒子背景、主题切换等核心功能。为进一步建立个人品牌形象，需要添加"关于我"区域。该区域需要在视觉风格上与现有科技感设计保持一致，支持亮/暗主题切换。

## Goals / Non-Goals

**Goals:**
- 创建响应式的 About Section，支持桌面端和移动端
- 实现左右分栏布局（照片 + 简介文本）
- 添加品牌标签 "Hermes Agent" 作为视觉锚点
- 扩展现有导航栏，添加"关于"锚点链接
- 确保新组件符合现有设计系统（Tailwind CSS v4、暗色模式、lazy loading）

**Non-Goals:**
- 不实现联系表单（明确 out-of-scope）
- 不添加社交媒体链接
- 不实现技能标签或时间轴

## Decisions

### 1. 布局方案选择

**决策：** 使用 CSS Flexbox 实现左右分栏布局，而非 Grid

**理由：**
- Flexbox 更适合这种一维布局（左图片、右文本）
- 更简单的响应式实现（flex-direction: column on mobile）
- 与现有 Hero 区域的布局模式保持一致

**替代方案：** CSS Grid — 对于两列布局过于复杂，且不必要

### 2. 图片优化策略

**决策：** 使用 WebP 格式 + lazy loading + 响应式 srcset

**理由：**
- WebP 提供更好的压缩率，符合"首屏 < 2秒"的性能目标
- Lazy loading 防阻塞首屏渲染
- Srcset 支持不同设备尺寸（移动端不需要 2x 图片）

**替代方案：** 单一 JPG 文件 — 性能不够优化

### 3. 组件拆分粒度

**决策：** 拆分为 4 个组件：`AboutSection`（容器）、`AboutPhoto`（左侧）、`AboutBio`（右侧）、`BrandTag`（底部标签）

**理由：**
- 遵循单一职责原则，每个组件职责明确
- 便于单独测试和复用（BrandTag 可能在其他位置复用）
- 符合现有代码库的组件拆分风格

**替代方案：** 单一 `AboutSection` 组件 — 不利于维护和测试

### 4. 导航栏修改范围

**决策：** 仅修改导航链接数组，不改变现有导航行为

**理由：**
- 现有的平滑滚动、激活状态高亮等逻辑无需改动
- 仅添加一个新链接项，风险最小化

**影响：** 需要同步更新 `site-navigation` spec 的导航链接要求

### 5. 主题适配方案

**决策：** 使用 Tailwind 的 `dark:` 前缀实现所有暗色模式样式

**理由：**
- 与项目现有主题系统保持一致
- 无需额外的状态管理或样式切换逻辑

## Risks / Trade-offs

| 风险 | 缓解措施 |
|------|----------|
| **图片加载失败导致布局塌陷** | 使用 aspect-ratio 锁定容器尺寸 + 备用背景色 |
| **移动端横竖屏切换时布局闪烁** | 媒体查询断点选择合理（md: 768px），使用 CSS transition 平滑过渡 |
| **导航链接数量增加导致移动端菜单拥挤** | 使用 flex-wrap 确保链接自动换行，或考虑后续实现汉堡菜单（本次不实现） |
| **3 段文字内容硬编码不利于后续更新** | 将文本提取为常量配置文件，便于未来 CMS 集成 |

## Migration Plan

1. **阶段 1**：创建新组件文件
   - `AboutSection.tsx`、`AboutPhoto.tsx`、`AboutBio.tsx`、`BrandTag.tsx`

2. **阶段 2**：添加资源文件
   - 准备站主照片（/public/images/about-photo.webp）
   - 如无 WebP 源文件，准备高分辨率 JPG 作为回退

3. **阶段 3**：集成到 App
   - 在 `App.tsx` 中添加 `<AboutSection />`，位置在 Hero 之后、Projects 之前或之后
   - 为 About Section 添加 `id="about"` 属性

4. **阶段 4**：更新导航
   - 修改 `Navigation.tsx` 的链接数组，添加"关于"链接
   - 验证平滑滚动和激活状态高亮

5. **回滚策略**：每个阶段独立提交，如需回滚可按阶段 revert

## Open Questions

- [ ] About Section 应该放在 Hero 之后还是 Projects 之后？(建议：Hero 之后，符合"先吸引、再介绍"的逻辑)
- [ ] 站主照片的具体尺寸要求？(建议：1:1 或 4:5 比例，最小 400x400px)
- [ ] 3 段简介的具体内容？(需要用户提供)
