const Admin = require('../models/admin');
const bcrypt = require('bcrypt');

class AdminController {
  // 显示登录页面
  static async showLogin(req, res) {
    res.render('admin/login');
  }

  // 处理登录请求
  static async login(req, res) {
    const { username, password } = req.body;

    try {
      const admin = await Admin.findByUsername(username);
      if (!admin) {
        return res.render('admin/login', { error: '用户名或密码错误' });
      }

      const isPasswordValid = await bcrypt.compare(password, admin.password);
      if (!isPasswordValid) {
        return res.render('admin/login', { error: '用户名或密码错误' });
      }

      // 存储管理员信息到session
      req.session.admin = admin;
      res.redirect('/admin/dashboard');
    } catch (error) {
      console.error('登录失败:', error);
      res.render('admin/login', { error: '登录失败，请重试' });
    }
  }

  // 显示仪表盘
  static async showDashboard(req, res) {
    if (!req.session.admin) {
      return res.redirect('/admin/login');
    }
    res.render('admin/dashboard');
  }

  // 退出登录
  static async logout(req, res) {
    req.session.destroy();
    res.redirect('/admin/login');
  }
}

module.exports = AdminController;
