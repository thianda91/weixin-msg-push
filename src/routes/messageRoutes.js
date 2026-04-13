const express = require('express');
const router = express.Router();
const { sendWechatNotice } = require('../services/wechatService');
const { getConfig, updateConfig, updateWechatConfig } = require('../config/configManager');

// 发送微信通知
router.post('/wechat/notice', async (req, res) => {
  try {
    const { openId, templateData } = req.body;
    
    if (!openId || !templateData) {
      return res.status(400).json({ error: '缺少必要参数' });
    }
    
    const result = await sendWechatNotice(openId, templateData);
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 获取配置
router.get('/config', (req, res) => {
  try {
    const config = getConfig();
    res.status(200).json(config);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 更新配置
router.put('/config', (req, res) => {
  try {
    const newConfig = req.body;
    const updatedConfig = updateConfig(newConfig);
    res.status(200).json(updatedConfig);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 更新微信配置
router.put('/config/wechat', (req, res) => {
  try {
    const wechatConfig = req.body;
    const updatedWechatConfig = updateWechatConfig(wechatConfig);
    res.status(200).json(updatedWechatConfig);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
