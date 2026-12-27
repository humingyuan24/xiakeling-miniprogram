const app=getApp();
Page({
  data:{food:null},
  onLoad(query){const food=app.globalData.foods.find(item=>item.id===query.id);this.setData({food:food||null});}
});
