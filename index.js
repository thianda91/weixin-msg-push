const express = require('express');
const bodyParser = require('body-parser');
const session = require('express-session');
const path = require('path');
const { testConnection } = require('./src/config/db');
const adminRoutes = require('./src/routes/adminRoutes');
const wechatRoutes = require('./src/routes/wechatRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// 测试数据库连接
testConnection();

// 中间件
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({
  secret: 'secret_key',
  resave: false,
  saveUninitialized: false
}));

// 静态文件
app.use(express.static(path.join(__dirname, 'public')));

// 模板引擎
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// 路由
app.use('/admin', adminRoutes);
app.use('/wechat', wechatRoutes);

// 健康检查
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// 首页
app.get('/', (req, res) => {
  res.send('欢迎使用消息订阅平台');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
