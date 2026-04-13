const fs = require('fs');
const path = require('path');

let config = {};

// 加载配置
function loadConfig() {
  try {
    // 从环境变量加载配置
    config = {
      wechat: {
        appId: process.env.WECHAT_APPID || '',
        appSecret: process.env.WECHAT_APPSECRET || '',
        templateId: process.env.WECHAT_TEMPLATEID || '',
        accessToken: ''
      },
      server: {
        port: process.env.PORT || 3000
      }
    };
    console.log('配置加载成功');
  } catch (error) {
    console.error('配置加载失败:', error);
  }
}

// 获取配置
function getConfig() {
  return config;
}

// 更新配置
function updateConfig(newConfig) {
  config = { ...config, ...newConfig };
  console.log('配置更新成功');
  return config;
}

// 更新微信配置
function updateWechatConfig(wechatConfig) {
  config.wechat = { ...config.wechat, ...wechatConfig };
  console.log('微信配置更新成功');
  return config.wechat;
}

module.exports = {
  loadConfig,
  getConfig,
  updateConfig,
  updateWechatConfig
};
