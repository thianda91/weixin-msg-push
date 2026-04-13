# 消息推送中台

一个基于Node.js的消息推送中台，对外提供API接口，支持发送消息到微信服务通知。

## 功能特性

- 支持发送微信服务通知
- 支持运行时配置更新
- 提供RESTful API接口
- 自动管理微信access token

## 技术栈

- Node.js
- Express.js
- Axios
- Dotenv

## 安装

1. 克隆项目

```bash
git clone <repository-url>
cd <project-directory>
```

2. 安装依赖

```bash
npm install
```

3. 配置环境变量

创建`.env`文件，添加以下配置：

```env
# 微信配置
WECHAT_APPID=your_wechat_appid
WECHAT_APPSECRET=your_wechat_appsecret
WECHAT_TEMPLATEID=your_wechat_template_id

# 服务器配置
PORT=3000
```

## 运行

### 开发模式

```bash
npm run dev
```

### 生产模式

```bash
npm start
```

## API接口

### 1. 发送微信通知

**接口**：`POST /api/wechat/notice`

**请求体**：

```json
{
  "openId": "用户的openId",
  "templateData": {
    "thing1": { "value": "测试内容" },
    "time2": { "value": "2023-01-01 12:00:00" }
    // 其他模板数据
  }
}
```

**响应**：

```json
{
  "success": true,
  "message": "发送成功"
}
```

### 2. 获取配置

**接口**：`GET /api/config`

**响应**：

```json
{
  "wechat": {
    "appId": "your_wechat_appid",
    "appSecret": "your_wechat_appsecret",
    "templateId": "your_wechat_template_id",
    "accessToken": "current_access_token"
  },
  "server": {
    "port": 3000
  }
}
```

### 3. 更新配置

**接口**：`PUT /api/config`

**请求体**：

```json
{
  "server": {
    "port": 8080
  }
}
```

**响应**：

```json
{
  "wechat": {
    "appId": "your_wechat_appid",
    "appSecret": "your_wechat_appsecret",
    "templateId": "your_wechat_template_id",
    "accessToken": "current_access_token"
  },
  "server": {
    "port": 8080
  }
}
```

### 4. 更新微信配置

**接口**：`PUT /api/config/wechat`

**请求体**：

```json
{
  "appId": "new_wechat_appid",
  "appSecret": "new_wechat_appsecret",
  "templateId": "new_wechat_template_id"
}
```

**响应**：

```json
{
  "appId": "new_wechat_appid",
  "appSecret": "new_wechat_appsecret",
  "templateId": "new_wechat_template_id",
  "accessToken": "current_access_token"
}
```

## 目录结构

```
├── index.js          # 主入口文件
├── package.json      # 项目配置
├── src/
│   ├── config/       # 配置管理
│   │   └── configManager.js
│   ├── services/     # 服务层
│   │   └── wechatService.js
│   ├── routes/       # 路由层
│   │   └── messageRoutes.js
│   └── utils/        # 工具函数
└── test/             # 测试用例
    └── wechatService.test.js
```

## 注意事项

1. 微信服务通知需要用户先订阅模板消息
2. 微信access token会自动管理，过期会重新获取
3. 配置支持运行时更新，无需重启服务
