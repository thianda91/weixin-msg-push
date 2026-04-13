const { pool } = require('../config/db');

class Subscription {
  // 获取用户的订阅
  static async getUserSubscriptions(userId) {
    const [rows] = await pool.execute(
      'SELECT * FROM user_subscription WHERE user_id = ?',
      [userId]
    );
    return rows;
  }

  // 检查用户是否订阅了指定的目标
  static async isSubscribed(userId, targetType, targetId) {
    const [rows] = await pool.execute(
      'SELECT * FROM user_subscription WHERE user_id = ? AND target_type = ? AND target_id = ?',
      [userId, targetType, targetId]
    );
    return rows.length > 0;
  }

  // 订阅
  static async subscribe(userId, targetType, targetId) {
    await pool.execute(
      'INSERT INTO user_subscription (user_id, target_type, target_id) VALUES (?, ?, ?)',
      [userId, targetType, targetId]
    );
  }

  // 取消订阅
  static async unsubscribe(userId, targetType, targetId) {
    await pool.execute(
      'DELETE FROM user_subscription WHERE user_id = ? AND target_type = ? AND target_id = ?',
      [userId, targetType, targetId]
    );
  }

  // 获取订阅了指定分组的用户
  static async getUsersByGroup(groupId) {
    const [rows] = await pool.execute(
      'SELECT u.* FROM user u JOIN user_subscription us ON u.id = us.user_id WHERE us.target_type = ? AND us.target_id = ?',
      ['group', groupId]
    );
    return rows;
  }

  // 获取订阅了指定分类的用户
  static async getUsersByCategory(categoryId) {
    // 先获取订阅了该分类的用户
    const [directSubscribers] = await pool.execute(
      'SELECT u.* FROM user u JOIN user_subscription us ON u.id = us.user_id WHERE us.target_type = ? AND us.target_id = ?',
      ['category', categoryId]
    );

    // 再获取订阅了包含该分类的分组的用户
    const [groupSubscribers] = await pool.execute(
      'SELECT DISTINCT u.* FROM user u JOIN user_subscription us ON u.id = us.user_id JOIN group_category gc ON us.target_id = gc.group_id WHERE us.target_type = ? AND gc.category_id = ?',
      ['group', categoryId]
    );

    // 合并结果并去重
    const allUsers = [...directSubscribers, ...groupSubscribers];
    const uniqueUsers = [];
    const seenIds = new Set();

    for (const user of allUsers) {
      if (!seenIds.has(user.id)) {
        seenIds.add(user.id);
        uniqueUsers.push(user);
      }
    }

    return uniqueUsers;
  }
}

module.exports = Subscription;
