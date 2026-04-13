const assert = require('assert');
const { loadConfig, getConfig, updateConfig, updateWechatConfig } = require('../src/config/configManager');

// 测试配置管理模块
describe('Config Manager', () => {
  // 测试加载配置
  test('should load config from environment variables', () => {
    loadConfig();
    const config = getConfig();
    assert.ok(config);
    assert.ok(config.wechat);
    assert.ok(config.server);
  });

  // 测试更新配置
  test('should update config', () => {
    const newConfig = {
      server: {
        port: 8080
      }
    };
    const updatedConfig = updateConfig(newConfig);
    assert.strictEqual(updatedConfig.server.port, 8080);
  });

  // 测试更新微信配置
  test('should update wechat config', () => {
    const wechatConfig = {
      appId: 'test_app_id',
      appSecret: 'test_app_secret'
    };
    const updatedWechatConfig = updateWechatConfig(wechatConfig);
    assert.strictEqual(updatedWechatConfig.appId, 'test_app_id');
    assert.strictEqual(updatedWechatConfig.appSecret, 'test_app_secret');
  });
});
