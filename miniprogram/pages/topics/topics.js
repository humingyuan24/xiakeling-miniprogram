const app=getApp();
Page({
  data:{posts:[],channels:["全部","瓜田","分享","求助","失物招领","学习"],selected:"全部"},
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:1});this.filter();},
  filter(){const all=app.globalData.data.posts;this.setData({posts:this.data.selected==="全部"?all:all.filter(p=>p.channel===this.data.selected)});},
  choose(e){this.setData({selected:e.currentTarget.dataset.name});this.filter();},
  detail(e){wx.navigateTo({url:"/pages/detail/detail?id="+e.currentTarget.dataset.id});},
  create(){wx.navigateTo({url:"/pages/create/create"});}
});
