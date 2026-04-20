## ADDED Requirements

### Requirement: Retrieve user profile
系统 SHALL 允许已认证用户获取自己的 Profile 信息。

#### Scenario: Successful profile retrieval
- **WHEN** 已认证用户请求 GET /api/users/me/profile
- **THEN** 系统返回用户 Profile 数据
- **AND** 包含：头像 URL、连续学习天数、用户等级

#### Scenario: Unauthorized access
- **WHEN** 未认证用户请求 Profile
- **THEN** 系统返回 401 状态码

### Requirement: Upload user avatar
系统 SHALL 允许用户上传头像图片。

#### Scenario: Successful avatar upload
- **WHEN** 用户上传 JPG/PNG 图片（最大 2MB）
- **THEN** 系统保存头像文件
- **AND** 更新用户 Profile 的头像 URL
- **AND** 返回 200 状态码

#### Scenario: File too large
- **WHEN** 用户上传超过 2MB 的图片
- **THEN** 系统返回 413 状态码
- **AND** 返回错误信息 "图片大小不能超过 2MB"

#### Scenario: Invalid file format
- **WHEN** 用户上传非 JPG/PNG 格式的文件
- **THEN** 系统返回 422 状态码
- **AND** 返回错误信息 "仅支持 JPG 和 PNG 格式"

#### Scenario: Unauthorized upload
- **WHEN** 未认证用户尝试上传头像
- **THEN** 系统返回 401 状态码

### Requirement: Track consecutive study days
系统 SHALL 追踪用户连续学习天数。

#### Scenario: Increment consecutive days
- **WHEN** 用户在连续的日历天内完成学习活动
- **THEN** 系统递增连续学习天数

#### Scenario: Reset consecutive days
- **WHEN** 用户中断学习超过 24 小时
- **THEN** 系统重置连续学习天数为 0

#### Scenario: First activity of day
- **WHEN** 用户在当天首次完成学习活动
- **THEN** 系统记录今日活动日期
- **AND** 更新连续学习天数

### Requirement: User level calculation
系统 SHALL 根据连续学习天数计算用户等级。

#### Scenario: Level progression
- **WHEN** 用户连续学习天数达到阈值
- **THEN** 系统自动提升用户等级
- **AND** 等级阈值：
  - 1-7 天：Level 1（初级学习者）
  - 8-30 天：Level 2（中级学习者）
  - 31-100 天：Level 3（高级学习者）
  - 100+ 天：Level 4（学习大师）

### Requirement: Update user profile
系统 SHALL 允许用户更新 Profile 部分信息。

#### Scenario: Successful profile update
- **WHEN** 用户提交有效的 Profile 更新数据
- **THEN** 系统更新 Profile
- **AND** 返回 200 状态码

#### Scenario: Update restricted fields
- **WHEN** 用户尝试更新等级或连续天数（只读字段）
- **THEN** 系统忽略该字段
- **AND** 仅更新允许的字段

#### Scenario: Unauthorized update
- **WHEN** 未认证用户尝试更新 Profile
- **THEN** 系统返回 401 状态码
