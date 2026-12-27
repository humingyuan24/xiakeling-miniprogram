const app=getApp();
Page({
  data:{posts:[]},
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:0});this.setData({posts:app.globalData.data.posts});},
  like(e){const id=e.currentTarget.dataset.id,d=app.globalData.data;if(d.likes.includes(id))d.likes=d.likes.filter(x=>x!==id);else d.likes.push(id);app.saveDemo();this.onShow();},
  detail(e){wx.navigateTo({url:"/pages/detail/detail?id="+e.currentTarget.dataset.id});},
  create(){wx.navigateTo({url:"/pages/create/create"});},
  openTopics(){wx.switchTab({url:"/pages/topics/topics"});}
});
