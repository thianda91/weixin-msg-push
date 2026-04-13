const { pool } = require('../config/db');

class Group {
  // 获取所有分组
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM `group` ORDER BY id');
    return rows;
  }

  // 根据id查找分组
  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM `group` WHERE id = ?', [id]);
    return rows[0];
  }

  // 创建分组
  static async create(name, description) {
    const [result] = await pool.execute(
      'INSERT INTO `group` (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  }

  // 更新分组
  static async update(id, name, description) {
    await pool.execute(
      'UPDATE `group` SET name = ?, description = ? WHERE id = ?',
      [name, description, id]
    );
  }

  // 删除分组
  static async delete(id) {
    await pool.execute('DELETE FROM `group` WHERE id = ?', [id]);
  }

  // 获取分组的分类
  static async getCategories(groupId) {
    const [rows] = await pool.execute(
      'SELECT c.* FROM category c JOIN group_category gc ON c.id = gc.category_id WHERE gc.group_id = ?',
      [groupId]
    );
    return rows;
  }

  // 添加分类到分组
  static async addCategory(groupId, categoryId) {
    await pool.execute(
      'INSERT INTO group_category (group_id, category_id) VALUES (?, ?)',
      [groupId, categoryId]
    );
  }

  // 从分组中移除分类
  static async removeCategory(groupId, categoryId) {
    await pool.execute(
      'DELETE FROM group_category WHERE group_id = ? AND category_id = ?',
      [groupId, categoryId]
    );
  }
}

module.exports = Group;
