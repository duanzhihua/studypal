## 1. 环境准备

- [x] 1.1 安装图表库依赖 `recharts` 和 `@types/recharts`
- [x] 1.2 安装图标库依赖 `lucide-react`
- [x] 1.3 创建新的目录结构：`src/lib/` 和 `src/types/`
- [x] 1.4 备份现有组件（重命名 HeroSection.tsx 为 HeroSection.backup.tsx）
- [x] **验证**: 运行 `npm run dev` 确保项目启动正常

## 2. 类型定义和 Mock 数据

- [x] 2.1 创建 `src/types/learning.ts`，定义所有学习相关类型（Goal, Statistic, Suggestion, TrendData 等）
- [x] 2.2 创建 `src/lib/mockData.ts`，生成统计卡片、AI 建议、趋势图的 mock 数据
- [x] 2.3 创建 `src/lib/storage.ts`，实现 localStorage 工具函数（getGoals, saveGoals, parse, stringify）
- [x] 2.4 在 storage.ts 中添加错误处理（处理 quota exceeded、private browsing 等情况）
- [x] **验证**: 使用 TypeScript 检查确保所有类型定义无错误

## 3. 核心组件开发 - Sidebar Navigation

- [x] 3.1 创建 `src/components/SidebarNavigation.tsx` 基础结构
- [x] 3.2 实现导航菜单项（仪表盘、课程、笔记、统计、设置）及图标
- [x] 3.3 实现侧边栏折叠/展开功能（桌面/平板端）
- [x] 3.4 实现移动端抽屉式导航（汉堡菜单触发）
- [x] 3.5 添加活动状态指示和键盘导航支持
- [ ] **验证**: 在不同屏幕尺寸下测试侧边栏交互

## 4. 核心组件开发 - Statistics Cards

- [x] 4.1 创建 `src/components/StatisticsCards.tsx` 组件
- [x] 4.2 实现四个统计卡片（今日任务、本周任务、已完成、总时长）
- [x] 4.3 添加趋势指示器（上升/下降箭头、百分比）
- [x] 4.4 实现卡片 hover 效果和骨架加载状态
- [x] 4.5 实现错误状态和空数据状态处理
- [ ] **验证**: 确认卡片在暗色模式下显示正常

## 5. 核心组件开发 - Daily Goals

- [x] 5.1 创建 `src/components/DailyGoals.tsx` 组件基础结构
- [x] 5.2 实现目标列表展示（复选框 + 标题）
- [x] 5.3 集成 localStorage，实现目标的添加、删除、完成状态切换
- [x] 5.4 添加输入验证（空目标、重复目标检测）
- [x] 5.5 实现进度条和完成度百分比显示
- [x] 5.6 添加删除确认对话框和完成动画
- [ ] **验证**: 测试 localStorage 持久化（刷新页面后数据保留）

## 6. 高级组件开发 - Learning Suggestions

- [x] 6.1 创建 `src/components/LearningSuggestions.tsx` 组件
- [x] 6.2 实现建议卡片展示（支持 tip/warning/suggestion 类型）
- [x] 6.3 添加优先级指示器和图标系统
- [x] 6.4 实现建议的忽略功能和刷新按钮
- [x] 6.5 添加空状态和加载状态处理
- [ ] **验证**: 确认不同类型的建议有正确的视觉区分

## 7. 高级组件开发 - Trend Charts

- [x] 7.1 创建 `src/components/TrendCharts.tsx` 组件
- [x] 7.2 使用 recharts 实现基础折线图
- [x] 7.3 实现周/月视图切换功能
- [x] 7.4 添加数据点 tooltip 和悬停效果
- [x] 7.5 实现渐变填充和网格线样式
- [x] 7.6 添加轴标签和响应式调整
- [x] 7.7 处理空数据和加载状态
- [ ] **验证**: 测试图表在不同屏幕尺寸下的响应式表现

## 8. 主容器集成

- [x] 8.1 创建 `src/components/StudyPalDashboard.tsx` 主容器组件
- [x] 8.2 集成 StarfieldBackground（从现有代码复用）
- [x] 8.3 集成 ThemeToggle（从现有代码复用）
- [x] 8.4 组合所有子组件（Sidebar, Statistics, Goals, Suggestions, Charts）
- [x] 8.5 实现响应式布局（mobile/tablet/desktop 断点）
- [x] 8.6 修改 `src/App.tsx`，替换原有内容为 StudyPalDashboard
- [ ] **验证**: 在不同设备尺寸下测试完整 Dashboard 布局

## 9. 样式和主题适配

- [x] 9.1 确保所有新组件支持暗色模式（使用 dark: 前缀）
- [x] 9.2 统一卡片样式（圆角、阴影、间距）
- [x] 9.3 添加过渡动画（主题切换、悬停效果）
- [x] 9.4 优化移动端布局（折叠/展开逻辑）
- [x] **验证**: 切换暗色/亮色模式，检查所有组件样式

## 10. 性能优化和错误处理

- [x] 10.1 为大型组件添加 React.memo 优化重渲染
- [x] 10.2 实现 Error Boundary 捕获组件错误
- [x] 10.3 添加 loading 状态管理（统一加载指示器）
- [x] 10.4 优化图表渲染性能（lazy loading if needed）
- [x] **验证**: 使用 React DevTools Profiler 检查重渲染情况

## 11. 清理和文档

- [x] 11.1 移除不再使用的组件（可选：ProjectsSection, ContactSection）
- [x] 11.2 更新 README.md 说明新功能
- [x] 11.3 添加代码注释（仅关键逻辑）
- [x] 11.4 运行 `npm run lint` 修复代码风格问题
- [x] 11.5 运行 `npm run build` 确保构建成功
- [x] **验证**: 测试生产构建版本的功能完整性

## 12. 最终测试和部署

- [x] 12.1 端到端测试所有功能模块（导航、统计、目标、建议、图表）
- [x] 12.2 测试 localStorage 边界情况（容量限制、私有模式）
- [x] 12.3 测试暗色模式切换和持久化
- [x] 12.4 测试响应式布局（mobile, tablet, desktop）
- [x] 12.5 验证 GitHub Pages 部署（`npm run deploy`）
- [x] **验证**: 在生产环境中确认所有功能正常
