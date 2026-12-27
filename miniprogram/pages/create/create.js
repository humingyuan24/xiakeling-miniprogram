const app=getApp();
Page({
  data:{channels:["此刻","瓜田","分享","求助","失物招领","学习"],channelIndex:0,anonymous:true,title:"",body:""},
  chooseChannel(e){this.setData({channelIndex:Number(e.detail.value)});},
  toggleAnonymous(e){this.setData({anonymous:e.detail.value});},
  inputTitle(e){this.setData({title:e.detail.value});},
  inputBody(e){this.setData({body:e.detail.value});},
  publish(){
    const title=this.data.title.trim(),body=this.data.body.trim();
    if(!title||!body){wx.showToast({title:"请填写标题和正文",icon:"none"});return;}
    const id="p"+Date.now(),post={id,channel:this.data.channels[this.data.channelIndex],author:this.data.anonymous?"匿名同学":"下课同学",title,body,likes:0,comments:[],time:"刚刚",createdAt:Date.now()};
    const data=app.globalData.data;data.posts.unshift(post);data.audit.unshift({title,body});app.saveDemo();
    wx.showToast({title:"已保存在本机演示"});setTimeout(()=>wx.redirectTo({url:"/pages/detail/detail?id="+id}),350);
  }
});
