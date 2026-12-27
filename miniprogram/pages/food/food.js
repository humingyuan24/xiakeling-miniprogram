const app=getApp();
Page({
  data:{foods:[],filters:["全部","南苑","北苑","西门"],selected:"全部"},
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:2});this.filter();},
  filter(){const rows=app.globalData.foods;this.setData({foods:this.data.selected==="全部"?rows:rows.filter(f=>f.name.indexOf(this.data.selected)>=0)});},
  choose(e){this.setData({selected:e.currentTarget.dataset.name});this.filter();},
  detail(e){wx.navigateTo({url:"/pages/food-detail/food-detail?id="+e.currentTarget.dataset.id});},
  draw(){const rows=app.globalData.foods,pick=rows[Math.floor(Math.random()*rows.length)];wx.showModal({title:"今天就吃这家！",content:pick.emoji+" "+pick.name+"（虚构演示档口）",confirmText:"看详情",success:r=>{if(r.confirm)wx.navigateTo({url:"/pages/food-detail/food-detail?id="+pick.id});}});}
});
