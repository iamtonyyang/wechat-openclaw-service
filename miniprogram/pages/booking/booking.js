const db = wx.cloud.database();

Page({
  data: {
    serviceType: ''
  },

  onLoad(options) {
    this.setData({ serviceType: options.type });
  },

  async submitOrder(e) {
    const { phone, remark } = e.detail.value;

    if (!phone) {
      return wx.showToast({ title: '请填写手机号', icon: 'none' });
    }

    wx.showLoading({ title: '提交中' });

    try {
      // 写入云数据库 orders 集合
      await db.collection('orders').add({
        data: {
          type: this.data.serviceType,
          phone: phone,
          remark: remark,
          createTime: db.serverDate(),
          status: 'pending'
        }
      });

      wx.hideLoading();
      wx.showModal({
        title: '预约成功',
        content: '我们的工作人员将尽快联系您',
        showCancel: false,
        success() {
          wx.navigateBack();
        }
      });
    } catch (err) {
      wx.hideLoading();
      console.error(err);
      wx.showToast({ title: '提交失败', icon: 'none' });
    }
  }
});