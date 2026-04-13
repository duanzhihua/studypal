## 1. 准备工作

- [x] 1.1 创建 `src/components/ProjectsSection.tsx` 组件文件
- [x] 1.2 创建 `src/components/ProjectCard.tsx` 子组件文件
- [x] 1.3 准备 4 个项目的占位数据（名称、描述、GitHub 链接、截图路径）

## 2. 实现 ProjectCard 组件

- [x] 2.1 定义 ProjectCard 组件的 TypeScript 接口（项目数据结构）
- [x] 2.2 实现卡片布局结构：图片 + 标题 + 描述 + GitHub 链接
- [x] 2.3 添加悬浮效果：`hover:-translate-y-2`、`hover:shadow-xl`、`transition-all duration-300`
- [x] 2.4 为项目截图添加 `loading="lazy"` 属性和 `aspect-ratio`
- [x] 2.5 为 GitHub 链接添加 `target="_blank"` 和 `rel="noopener noreferrer"`
- [x] 2.6 添加暗色模式支持（`dark:` 前缀样式）
- [x] 2.7 添加无障碍属性（`aria-label`、语义化标签）

## 3. 实现 ProjectsSection 组件

- [x] 3.1 在组件中定义项目数据数组（至少 4 个项目）
- [x] 3.2 实现 CSS Grid 布局：`grid-cols-1 md:grid-cols-2 lg:grid-cols-4`
- [x] 3.3 添加 section id="projects" 用于锚点跳转
- [x] 3.4 添加 Section 标题 "我的项目"（使用 Hero Section 一致的排版）
- [x] 3.5 添加卡片间距和内边距
- [x] 3.6 添加响应式外边距和最大宽度控制

## 4. 集成到应用

- [x] 4.1 在 `src/App.tsx` 中导入 ProjectsSection 组件
- [x] 4.2 将 ProjectsSection 添加到 HeroSection 下方
- [x] 4.3 在全局 CSS 中添加 `scroll-behavior: smooth`（如果尚未设置）

## 5. 修改 Hero Section CTA 按钮

- [x] 5.1 打开 `src/components/HeroSection.tsx`
- [x] 5.2 将 CTA 按钮的 href 从 `#` 修改为 `#projects`

## 6. 测试与验证

- [x] 6.1 验证桌面端显示 4 列布局
- [x] 6.2 验证平板端显示 2 列布局
- [x] 6.3 验证移动端显示单列布局
- [x] 6.4 验证悬浮效果流畅（上浮 + 阴影增强）
- [x] 6.5 验证 CTA 按钮点击后平滑滚动到项目区域
- [x] 6.6 验证图片懒加载工作正常（使用网络面板）
- [x] 6.7 验证 GitHub 链接在新标签页打开
- [x] 6.8 验证亮色/暗色模式下的视觉效果
- [x] 6.9 验证键盘导航（Tab 键）
- [x] 6.10 验证直接 URL 访问 `/#projects` 的锚点跳转

## 7. 图片准备（可选）

- [x] 7.1 准备 4 张项目截图（推荐尺寸 16:9，建议 800x450）
- [x] 7.2 将图片放置到 `public/images/projects/` 目录
- [x] 7.3 更新项目数据中的图片路径
