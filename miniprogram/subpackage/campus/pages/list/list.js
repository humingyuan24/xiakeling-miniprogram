const app=getApp();
Page({
  data:{item:{emoji:"📚",title:"校园列表",desc:"虚构演示"}},
  onLoad(query){const item=app.globalData.campus[Number(query.id)]||["📚","校园列表","虚构演示"];this.setData({item:{emoji:item[0],title:item[1],desc:item[2]}});}
});
