const { pool } = require('../config/db');

class Category {
  // 获取所有分类
  static async getAll() {
    const [rows] = await pool.execute('SELECT * FROM category ORDER BY id');
    return rows;
  }

  // 根据id查找分类
  static async findById(id) {
    const [rows] = await pool.execute('SELECT * FROM category WHERE id = ?', [id]);
    return rows[0];
  }

  // 创建分类
  static async create(name, description) {
    const [result] = await pool.execute(
      'INSERT INTO category (name, description) VALUES (?, ?)',
      [name, description]
    );
    return result.insertId;
  }

  // 更新分类
  static async update(id, name, description) {
    await pool.execute(
      'UPDATE category SET name = ?, description = ? WHERE id = ?',
      [name, description, id]
    );
  }

  // 删除分类
  static async delete(id) {
    await pool.execute('DELETE FROM category WHERE id = ?', [id]);
  }

  // 获取分类所属的分组
  static async getGroups(categoryId) {
    const [rows] = await pool.execute(
      'SELECT g.* FROM `group` g JOIN group_category gc ON g.id = gc.group_id WHERE gc.category_id = ?',
      [categoryId]
    );
    return rows;
  }
}

module.exports = Category;
