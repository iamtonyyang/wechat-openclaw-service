// pages/index/index.js
const db = wx.cloud.database();

Page({
  data: {
    balance: 0 // 默认余额
  },

  onLoad() {
    this.fetchUserBalance(); // 页面加载时获取余额
  },

  // 1. 获取余额 (Demo：模拟从本地缓存读取)
  fetchUserBalance() {
    const b = wx.getStorageSync('user_balance') || 0;
    this.setData({ balance: b.toFixed(2) }); // 保留两位小数
  },

  // 2. 模拟充值 (Demo：点击充值按钮触发)
  recharge(e) {
    const amount = parseFloat(e.currentTarget.dataset.amount);
    if (!amount) return;

    wx.showLoading({ title: `正在充值 ${amount} 元`, mask: true });

    // 模拟后端处理时间
    setTimeout(() => {
      let currentBalance = parseFloat(this.data.balance) || 0;
      let newBalance = currentBalance + amount;
      
      // 更新本地缓存 (实际项目请在云函数中处理)
      wx.setStorageSync('user_balance', newBalance);
      
      this.setData({ balance: newBalance.toFixed(2) });
      wx.hideLoading();
      
      wx.showToast({
        title: '充值成功',
        icon: 'success',
        duration: 2000
      });
    }, 1200);
  },

  // 3. 页面跳转 (携带服务类型参数)
  navToBooking(e) {
    const type = e.currentTarget.dataset.type;
    wx.navigateTo({
      url: `/pages/booking/booking?type=${type}`
    });
  }
});