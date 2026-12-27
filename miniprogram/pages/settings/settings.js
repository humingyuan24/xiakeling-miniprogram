const app=getApp();
Page({
  data:{anonymous:true,quiet:false},
  onShow(){const settings=app.globalData.data.settings||{};this.setData({anonymous:settings.anonymous!==false,quiet:!!settings.quiet});},
  change(e){const name=e.currentTarget.dataset.name;app.globalData.data.settings[name]=e.detail.value;app.saveDemo();},
  clearData(){wx.showModal({title:"清除演示数据？",content:"将恢复虚构初始内容并清空本机互动。",confirmText:"清除",success:result=>{if(result.confirm){app.resetDemo();wx.showToast({title:"演示数据已重置"});}}});}
});
