## Why

个人品牌站需要建立访客与站主之间的情感连接。当前的 Hero 区域和项目展示已能吸引流量，但缺少能让访客深入了解站主身份、背景和定位的"关于我"区域。

## What Changes

- **新增**："关于我"（About）Section
  - 左侧：站主个人照片
  - 右侧：个人简介（3 段文字）
  - 下方：品牌标签 "Hermes Agent"
- **修改**：站点导航结构，添加"关于"锚点链接

## Capabilities

### New Capabilities
- `about-section`: 关于我区域展示能力，包含个人照片、简介文本和品牌标签

### Modified Capabilities
- `site-navigation`: 导航栏需要新增"关于"锚点链接（仅添加导航入口，不改变现有导航行为）

## Impact

- **新增组件**：`AboutSection.tsx`、`AboutPhoto.tsx`、`AboutBio.tsx`、`BrandTag.tsx`
- **新增资源**：站主个人照片文件（`/public/images/about-photo.jpg` 或 `.webp`）
- **受影响文件**：`App.tsx`（新增 About Section）、`Navigation.tsx`（新增导航链接）
- **无破坏性变更**：纯增量添加，不影响现有功能

## Out of Scope

- **严禁实现**：联系我的表单功能
- **暂不实现**：社交媒体链接、技能标签、时间轴等扩展内容
