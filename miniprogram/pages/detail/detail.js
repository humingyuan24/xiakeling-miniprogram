const app=getApp();
Page({
  data:{post:null,liked:false,comment:""},
  onLoad(query){this.postId=query.id;this.refresh();},
  refresh(){const d=app.globalData.data,post=d.posts.find(item=>item.id===this.postId);this.setData({post:post||null,liked:d.likes.includes(this.postId)});},
  like(){const d=app.globalData.data;if(d.likes.includes(this.postId))d.likes=d.likes.filter(x=>x!==this.postId);else d.likes.push(this.postId);app.saveDemo();this.refresh();},
  inputComment(e){this.setData({comment:e.detail.value});},
  submitComment(){const text=this.data.comment.trim();if(!text||!this.data.post)return;this.data.post.comments.push({author:"匿名同学",text});app.saveDemo();this.setData({comment:""});this.refresh();wx.showToast({title:"回应已存在本机"});}
});
