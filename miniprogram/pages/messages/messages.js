Page({
  data:{conversations:[
    {name:"小北",uid:"BJU-3F2A",summary:"台灯还在吗？",time:"14:22",unread:2},
    {name:"客服-小铃",uid:"客服",summary:"工单已有处理进度",time:"昨天",unread:1}
  ]},
  onShow(){const tab=this.getTabBar&&this.getTabBar();if(tab)tab.setData({selected:3});}
});
