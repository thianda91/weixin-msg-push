const { pool } = require('../config/db');

class User {
  // 根据openId查找用户
  static async findByOpenId(openId) {
    const [rows] = await pool.execute('SELECT * FROM user WHERE open_id = ?', [openId]);
    return rows[0];
  }

  // 根据id查找用户
  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM user WHERE id = ?', [id]);
    return rows[0];
  }

  // 创建用户
  static async create(openId, nickname, avatar) {
    const [result] = await pool.execute(
      'INSERT INTO user (open_id, nickname, avatar) VALUES (?, ?, ?)',
      [openId, nickname, avatar]
    );
    return result.insertId;
  }

  // 更新用户信息
  static async update(id, nickname, avatar) {
    await pool.execute(
      'UPDATE user SET nickname = ?, avatar = ? WHERE id = ?',
      [nickname, avatar, id]
    );
  }
}

module.exports = User;
