const assert = require('assert');
const axios = require('axios');
const { getAccessToken, sendWechatNotice } = require('../src/services/wechatService');
const { loadConfig, getConfig, updateConfig, updateWechatConfig } = require('../src/config/configManager');

// 保存原始的axios方法
const originalGet = axios.get;
const originalPost = axios.post;

// 测试配置管理模块
console.log('测试配置管理模块...');

// 测试加载配置
try {
  loadConfig();
  const config = getConfig();
  assert.ok(config);
  assert.ok(config.wechat);
  assert.ok(config.server);
  console.log('✓ 配置加载测试通过');
} catch (error) {
  console.error('✗ 配置加载测试失败:', error.message);
  process.exit(1);
}

// 测试更新配置
try {
  const newConfig = {
    server: {
      port: 8080
    }
  };
  const updatedConfig = updateConfig(newConfig);
  assert.strictEqual(updatedConfig.server.port, 8080);
  console.log('✓ 配置更新测试通过');
} catch (error) {
  console.error('✗ 配置更新测试失败:', error.message);
  process.exit(1);
}

// 测试更新微信配置
try {
  const wechatConfig = {
    appId: 'test_app_id',
    appSecret: 'test_app_secret'
  };
  const updatedWechatConfig = updateWechatConfig(wechatConfig);
  assert.strictEqual(updatedWechatConfig.appId, 'test_app_id');
  assert.strictEqual(updatedWechatConfig.appSecret, 'test_app_secret');
  console.log('✓ 微信配置更新测试通过');
} catch (error) {
  console.error('✗ 微信配置更新测试失败:', error.message);
  process.exit(1);
}

// 测试微信服务
console.log('\n测试微信服务...');

// 测试获取access token
async function testGetAccessToken() {
  try {
    // 设置测试配置
    updateWechatConfig({
      appId: 'test_app_id',
      appSecret: 'test_app_secret',
      templateId: 'test_template_id'
    });

    const mockAccessToken = 'test_access_token';
    
    // 模拟axios.get
    axios.get = async () => ({
      data: {
        access_token: mockAccessToken,
        expires_in: 7200
      }
    });

    const accessToken = await getAccessToken();
    assert.strictEqual(accessToken, mockAccessToken);
    console.log('✓ 获取access token测试通过');
  } catch (error) {
    console.error('✗ 获取access token测试失败:', error.message);
    process.exit(1);
  } finally {
    // 恢复原始方法
    axios.get = originalGet;
  }
}

// 测试发送微信通知
async function testSendWechatNotice() {
  try {
    // 设置测试配置
    updateWechatConfig({
      appId: 'test_app_id',
      appSecret: 'test_app_secret',
      templateId: 'test_template_id'
    });

    const mockAccessToken = 'test_access_token';
    const openId = 'test_open_id';
    const templateData = {
      thing1: { value: '测试内容' },
      time2: { value: '2023-01-01 12:00:00' }
    };

    // 模拟axios.get
    axios.get = async () => ({
      data: {
        access_token: mockAccessToken,
        expires_in: 7200
      }
    });

    // 模拟axios.post
    axios.post = async () => ({
      data: {
        errcode: 0,
        errmsg: 'ok'
      }
    });

    const result = await sendWechatNotice(openId, templateData);
    assert.strictEqual(result.success, true);
    assert.strictEqual(result.message, '发送成功');
    console.log('✓ 发送微信通知测试通过');
  } catch (error) {
    console.error('✗ 发送微信通知测试失败:', error.message);
    process.exit(1);
  } finally {
    // 恢复原始方法
    axios.get = originalGet;
    axios.post = originalPost;
  }
}

// 运行测试
async function runTests() {
  await testGetAccessToken();
  await testSendWechatNotice();
  console.log('\n所有测试通过！');
}

runTests();

