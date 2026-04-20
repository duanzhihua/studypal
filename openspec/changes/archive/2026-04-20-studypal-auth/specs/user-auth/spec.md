## ADDED Requirements

### Requirement: User registration with email and password
系统 SHALL 允许用户使用邮箱和密码注册新账户。

#### Scenario: Successful registration
- **WHEN** 用户提交有效的邮箱（格式正确）和密码（至少 8 位）
- **THEN** 系统创建新用户账户并返回 201 状态码
- **AND** 返回 JWT access token 和 refresh token

#### Scenario: Email already exists
- **WHEN** 用户提交已被注册的邮箱
- **THEN** 系统返回 409 状态码
- **AND** 返回错误信息 "邮箱已被注册"

#### Scenario: Invalid email format
- **WHEN** 用户提交格式错误的邮箱
- **THEN** 系统返回 422 状态码
- **AND** 返回字段验证错误

#### Scenario: Password too short
- **WHEN** 用户提交少于 8 位的密码
- **THEN** 系统返回 422 状态码
- **AND** 返回 "密码至少需要 8 位" 错误信息

### Requirement: User login with email and password
系统 SHALL 允许已注册用户使用邮箱和密码登录。

#### Scenario: Successful login
- **WHEN** 用户提交正确的邮箱和密码
- **THEN** 系统返回 200 状态码
- **AND** 返回 JWT access token（有效期 15 分钟）和 refresh token（有效期 7 天）

#### Scenario: Wrong password
- **WHEN** 用户提交错误的密码
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "邮箱或密码错误"

#### Scenario: Non-existent email
- **WHEN** 用户提交未注册的邮箱
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "邮箱或密码错误"（不暴露用户是否存在）

### Requirement: JWT access token authentication
系统 SHALL 使用 JWT access token 保护受保护的 API 端点。

#### Scenario: Valid access token
- **WHEN** 请求包含有效的 Bearer token
- **THEN** 系统允许访问受保护资源

#### Scenario: Expired access token
- **WHEN** 请求包含已过期的 access token
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "Token 已过期"

#### Scenario: Missing access token
- **WHEN** 请求未包含 Authorization header
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "缺少认证 token"

#### Scenario: Invalid access token format
- **WHEN** 请求的 Authorization header 格式错误（非 "Bearer <token>"）
- **THEN** 系统返回 401 状态码

### Requirement: JWT refresh token rotation
系统 SHALL 支持使用 refresh token 刷新 access token。

#### Scenario: Successful token refresh
- **WHEN** 用户提交有效的 refresh token
- **THEN** 系统返回新的 access token
- **AND** 返回新的 refresh token（使旧的 refresh token 失效）

#### Scenario: Expired refresh token
- **WHEN** 用户提交已过期的 refresh token
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "Refresh token 已过期，请重新登录"

#### Scenario: Revoked refresh token
- **WHEN** 用户提交已被撤销的 refresh token
- **THEN** 系统返回 401 状态码
- **AND** 返回错误信息 "Refresh token 无效"

### Requirement: User logout
系统 SHALL 支持用户登出并撤销 refresh token。

#### Scenario: Successful logout
- **WHEN** 用户提交有效的 refresh token 进行登出
- **THEN** 系统撤销该 refresh token
- **AND** 返回 200 状态码

#### Scenario: Logout without token
- **WHEN** 用户未提交 refresh token
- **THEN** 系统返回 400 状态码

