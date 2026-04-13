const axios = require('axios');
const { getConfig, updateWechatConfig } = require('../config/configManager');

// 获取微信access token
async function getAccessToken() {
  const config = getConfig();
  const { appId, appSecret } = config.wechat;
  
  try {
    const response = await axios.get(
      `https://api.weixin.qq.com/cgi-bin/token?grant_type=client_credential&appid=${appId}&secret=${appSecret}`
    );
    
    if (response.data.access_token) {
      // 更新配置中的access token
      updateWechatConfig({ accessToken: response.data.access_token });
      return response.data.access_token;
    } else {
      throw new Error('获取access token失败');
    }
  } catch (error) {
    console.error('获取access token失败:', error);
    throw error;
  }
}

// 发送微信服务通知
async function sendWechatNotice(openId, templateData) {
  const config = getConfig();
  let { accessToken, templateId } = config.wechat;
  
  // 如果没有access token，先获取
  if (!accessToken) {
    accessToken = await getAccessToken();
  }
  
  try {
    const response = await axios.post(
      `https://api.weixin.qq.com/cgi-bin/message/subscribe/send?access_token=${accessToken}`,
      {
        touser: openId,
        template_id: templateId,
        data: templateData
      }
    );
    
    if (response.data.errcode === 0) {
      return { success: true, message: '发送成功' };
    } else {
      // 如果是access token过期，重新获取并发送
      if (response.data.errcode === 40001) {
        accessToken = await getAccessToken();
        const retryResponse = await axios.post(
          `https://api.weixin.qq.com/cgi-bin/message/subscribe/send?access_token=${accessToken}`,
          {
            touser: openId,
            template_id: templateId,
            data: templateData
          }
        );
        
        if (retryResponse.data.errcode === 0) {
          return { success: true, message: '发送成功' };
        } else {
          throw new Error(`发送失败: ${retryResponse.data.errmsg}`);
        }
      } else {
        throw new Error(`发送失败: ${response.data.errmsg}`);
      }
    }
  } catch (error) {
    console.error('发送微信通知失败:', error);
    throw error;
  }
}

module.exports = {
  getAccessToken,
  sendWechatNotice
};
