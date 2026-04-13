const express = require('express');
const router = express.Router();
const WechatController = require('../controllers/wechatController');

// 微信授权回调
router.get('/callback', WechatController.wechatCallback);

// 订阅页面
router.get('/subscribe', WechatController.showSubscribe);
router.post('/subscribe', WechatController.subscribe);
router.post('/unsubscribe', WechatController.unsubscribe);

// 邀请订阅页面
router.get('/invite', WechatController.showInvite);
router.get('/invite/subscribe', WechatController.inviteSubscribe);

module.exports = router;
