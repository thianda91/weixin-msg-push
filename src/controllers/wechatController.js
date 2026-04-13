const User = require('../models/user');
const Group = require('../models/group');
const Category = require('../models/category');
const Subscription = require('../models/subscription');

class WechatController {
  // 微信授权回调
  static async wechatCallback(req, res) {
    // 这里需要实现微信授权逻辑，获取用户的openId、昵称和头像
    // 为了演示，我们使用模拟数据
    const openId = req.query.openid || 'test_openid_' + Date.now();
    const nickname = req.query.nickname || '测试用户';
    const avatar = req.query.avatar || '';

    try {
      // 查找或创建用户
      let user = await User.findByOpenId(openId);
      if (!user) {
        const userId = await User.create(openId, nickname, avatar);
        user = await User.findById(userId);
      } else {
        // 更新用户信息
        await User.update(user.id, nickname, avatar);
      }

      // 存储用户信息到session
      req.session.user = user;

      // 重定向到订阅页面
      res.redirect('/wechat/subscribe');
    } catch (error) {
      console.error('微信授权失败:', error);
      res.send('授权失败，请重试');
    }
  }

  // 显示订阅页面
  static async showSubscribe(req, res) {
    if (!req.session.user) {
      // 重定向到微信授权页面
      // 实际项目中需要构造微信授权URL
      return res.redirect('/wechat/callback?openid=test_openid&nickname=测试用户');
    }

    try {
      const user = req.session.user;
      const groups = await Group.getAll();
      const categories = await Category.getAll();

      // 获取用户的订阅状态
      const subscriptions = await Subscription.getUserSubscriptions(user.id);
      const subscribedTargets = new Set();
      subscriptions.forEach(sub => {
        subscribedTargets.add(`${sub.target_type}:${sub.target_id}`);
      });

      res.render('wechat/subscribe', {
        user,
        groups,
        categories,
        subscribedTargets
      });
    } catch (error) {
      console.error('获取订阅页面失败:', error);
      res.send('获取页面失败，请重试');
    }
  }

  // 处理订阅请求
  static async subscribe(req, res) {
    if (!req.session.user) {
      return res.redirect('/wechat/callback?openid=test_openid&nickname=测试用户');
    }

    const { targetType, targetId } = req.body;
    const userId = req.session.user.id;

    try {
      // 检查是否已经订阅
      const isSubscribed = await Subscription.isSubscribed(userId, targetType, targetId);
      if (!isSubscribed) {
        await Subscription.subscribe(userId, targetType, targetId);
      }
      res.json({ success: true, message: '订阅成功' });
    } catch (error) {
      console.error('订阅失败:', error);
      res.json({ success: false, message: '订阅失败' });
    }
  }

  // 处理取消订阅请求
  static async unsubscribe(req, res) {
    if (!req.session.user) {
      return res.redirect('/wechat/callback?openid=test_openid&nickname=测试用户');
    }

    const { targetType, targetId } = req.body;
    const userId = req.session.user.id;

    try {
      await Subscription.unsubscribe(userId, targetType, targetId);
      res.json({ success: true, message: '取消订阅成功' });
    } catch (error) {
      console.error('取消订阅失败:', error);
      res.json({ success: false, message: '取消订阅失败' });
    }
  }

  // 显示邀请订阅页面
  static async showInvite(req, res) {
    // 获取邀请的分组和分类
    const { groups, categories } = req.query;
    const groupIds = groups ? groups.split(',') : [];
    const categoryIds = categories ? categories.split(',') : [];

    try {
      // 获取分组和分类信息
      const selectedGroups = [];
      for (const id of groupIds) {
        const group = await Group.findById(id);
        if (group) selectedGroups.push(group);
      }

      const selectedCategories = [];
      for (const id of categoryIds) {
        const category = await Category.findById(id);
        if (category) selectedCategories.push(category);
      }

      res.render('wechat/invite', {
        groups: selectedGroups,
        categories: selectedCategories,
        groupIds: groupIds.join(','),
        categoryIds: categoryIds.join(',')
      });
    } catch (error) {
      console.error('获取邀请页面失败:', error);
      res.send('获取页面失败，请重试');
    }
  }

  // 处理邀请订阅请求
  static async inviteSubscribe(req, res) {
    // 这里需要实现微信授权逻辑，获取用户的openId、昵称和头像
    // 为了演示，我们使用模拟数据
    const openId = req.query.openid || 'test_openid_' + Date.now();
    const nickname = req.query.nickname || '测试用户';
    const avatar = req.query.avatar || '';
    const { groups, categories } = req.query;
    const groupIds = groups ? groups.split(',') : [];
    const categoryIds = categories ? categories.split(',') : [];

    try {
      // 查找或创建用户
      let user = await User.findByOpenId(openId);
      if (!user) {
        const userId = await User.create(openId, nickname, avatar);
        user = await User.findById(userId);
      } else {
        // 更新用户信息
        await User.update(user.id, nickname, avatar);
      }

      // 订阅指定的分组和分类
      for (const groupId of groupIds) {
        const isSubscribed = await Subscription.isSubscribed(user.id, 'group', groupId);
        if (!isSubscribed) {
          await Subscription.subscribe(user.id, 'group', groupId);
        }
      }

      for (const categoryId of categoryIds) {
        const isSubscribed = await Subscription.isSubscribed(user.id, 'category', categoryId);
        if (!isSubscribed) {
          await Subscription.subscribe(user.id, 'category', categoryId);
        }
      }

      res.render('wechat/inviteSuccess');
    } catch (error) {
      console.error('邀请订阅失败:', error);
      res.send('订阅失败，请重试');
    }
  }
}

module.exports = WechatController;
