Page({
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:4});},
  openSettings(){wx.navigateTo({url:"/pages/settings/settings"});},
  openAudit(){wx.navigateTo({url:"/pages/audit/audit"});},
  myPosts(){wx.showToast({title:"演示帖子保存在本机",icon:"none"});}
});
