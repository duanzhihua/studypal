# Site Icons (站点图标)

## 当前状态

- ✅ `favicon.svg` - 已存在（闪电图标，紫色调）
- ⏳ `apple-touch-icon.png` - **需要添加**

## 需要您操作

### 添加 Apple Touch Icon

iOS 设备（iPhone、iPad）需要 PNG 格式的图标。请执行以下步骤之一：

#### 选项 1: 在线生成（推荐）

1. 访问 https://realfavicongenerator.net/
2. 上传您的 `favicon.svg` 或其他图片
3. 下载生成的 iOS 图标（通常命名为 `apple-touch-icon.png`）
4. 将文件放置到 `/public/` 目录

#### 选项 2: 手动创建

1. 使用设计工具（Figma、Sketch、Photoshop 等）
2. 创建 180x180 像素的 PNG 图标
3. 建议包含简单的设计（首字母、logo 或品牌符号）
4. 保存为 `apple-touch-icon.png` 到 `/public/` 目录

#### 选项 3: 使用现有 favicon

如果您希望暂时使用 SVG 作为占位符，iOS 将显示默认图标。这不影响网站功能。

## 验证

添加图标后，请在浏览器中测试：
- 桌面浏览器标签页应显示 favicon.svg
- iOS 设备添加到主屏幕后应显示 apple-touch-icon.png

## 图标规格

| 文件 | 格式 | 尺寸 | 用途 |
|------|------|------|------|
| favicon.svg | SVG | 任意 | 浏览器标签页、书签 |
| apple-touch-icon.png | PNG | 180x180px | iOS 主屏幕图标 |

## 临时解决方案

如果您暂时没有 PNG 图标，可以保持现状。网站功能不受影响，只是 iOS 用户添加到主屏幕时会显示默认图标。
