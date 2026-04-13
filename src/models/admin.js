const { pool } = require('../config/db');

class Admin {
  // 根据用户名查找管理员
  static async findByUsername(username) {
    const [rows] = await pool.execute('SELECT * FROM admin WHERE username = ?', [username]);
    return rows[0];
  }

  // 创建管理员
  static async create(username, password) {
    const [result] = await pool.execute(
      'INSERT INTO admin (username, password) VALUES (?, ?)',
      [username, password]
    );
    return result.insertId;
  }
}

module.exports = Admin;
