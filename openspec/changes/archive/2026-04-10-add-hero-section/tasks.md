## 1. 项目结构准备

- [ ] 1.1 创建 `src/components` 目录（如果不存在）
- [ ] 1.2 创建 `src/hooks` 目录（如果不存在）
- [ ] 1.3 配置 Tailwind CSS 的 dark mode 为 class 策略

## 2. 主题系统实现

- [ ] 2.1 创建 `src/hooks/useTheme.ts` hook，包含主题状态和切换逻辑
- [ ] 2.2 实现 localStorage 持久化主题偏好
- [ ] 2.3 实现系统主题偏好检测（prefers-color-scheme）
- [ ] 2.4 创建 `src/components/ThemeToggle.tsx` 组件
- [ ] 2.5 为 ThemeToggle 添加 sun/moon 图标（使用 SVG）
- [ ] 2.6 添加主题切换的键盘支持和可访问性属性

## 3. 粒子背景实现

- [ ] 3.1 创建 `src/components/StarfieldBackground.tsx` 组件框架
- [ ] 3.2 实现 Canvas 初始化和高 DPI 屏幕适配
- [ ] 3.3 定义 Particle 类型（position, size, opacity, speed, depth）
- [ ] 3.4 实现粒子生成逻辑（随机分布、多层深度）
- [ ] 3.5 使用 requestAnimationFrame 实现动画循环
- [ ] 3.6 实现粒子移动和闪烁效果
- [ ] 3.7 添加响应式粒子密度（桌面 ~150，移动 ~80）
- [ ] 3.8 实现窗口 resize 监听和 Canvas 重绘
- [ ] 3.9 添加主题颜色同步逻辑
- [ ] 3.10 实现 prefers-reduced-motion 支持
- [ ] 3.11 添加页面隐藏时暂停动画的逻辑
- [ ] 3.12 实现 cleanup 函数（取消动画和事件监听）

## 4. Hero 内容实现

- [ ] 4.1 创建 `src/components/HeroSection.tsx` 主容器组件
- [ ] 4.2 创建 `src/components/HeroContent.tsx` 内容组件
- [ ] 4.3 实现姓名（Atlas）的 Typography 样式
- [ ] 4.4 实现职业（大模型智能体全栈工程师）的样式
- [ ] 4.5 实现标语（构建下一个时代的 AI 智能体）的样式
- [ ] 4.6 创建 CTA 按钮组件，使用 # 作为占位链接
- [ ] 4.7 为 CTA 按钮添加 hover 和 focus 状态样式
- [ ] 4.8 实现全屏居中布局（min-h-screen + flexbox）
- [ ] 4.9 添加明暗模式的文本颜色适配
- [ ] 4.10 确保文本在粒子背景上有足够的对比度
- [ ] 4.11 添加可访问性属性（aria-label, semantic HTML）

## 5. 集成与清理

- [ ] 5.1 修改 `src/App.tsx`，移除默认 Vite 模板内容
- [ ] 5.2 在 App.tsx 中集成 HeroSection 组件
- [ ] 5.3 添加 ThemeProvider 或在根组件处理主题状态
- [ ] 5.4 删除不再使用的默认资源文件（react.svg, vite.svg 等）
- [ ] 5.5 清理不再使用的 CSS 文件（如果完全迁移到 Tailwind）

## 6. 测试与优化

- [ ] 6.1 在桌面浏览器测试 Hero 显示效果
- [ ] 6.2 在移动设备测试响应式布局和粒子密度
- [ ] 6.3 测试明暗模式切换的视觉效果和过渡
- [ ] 6.4 测试主题偏好的 localStorage 持久化
- [ ] 6.5 测试键盘导航和屏幕阅读器兼容性
- [ ] 6.6 测试 prefers-reduced-motion 场景
- [ ] 6.7 使用 Lighthouse 验证性能指标（首屏 < 2 秒）
- [ ] 6.8 测试高 DPI (Retina) 屏幕的粒子清晰度
- [ ] 6.9 测试跨浏览器兼容性（Chrome, Firefox, Safari）
- [ ] 6.10 验证 GitHub Pages 部署后的 base path 正确性
