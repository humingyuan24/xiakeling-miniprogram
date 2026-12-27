const app=getApp();
Page({
  data:{items:[]},
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:3});this.setData({items:app.globalData.campus.map(item=>({emoji:item[0],title:item[1],desc:item[2]}))});},
  open(e){wx.navigateTo({url:"/subpackage/campus/pages/list/list?id="+e.currentTarget.dataset.id});}
});
