const app=getApp();
Page({
  data:{queue:[]},
  onShow(){this.setData({queue:app.globalData.data.audit||[]});},
  action(e){const index=Number(e.currentTarget.dataset.index),result=e.currentTarget.dataset.result;app.globalData.data.audit.splice(index,1);app.saveDemo();this.onShow();wx.showToast({title:result==="approve"?"模拟通过，未公开":"模拟退回"});}
});
