const seedPosts = [
  {id:"p1",channel:"此刻",author:"晚风同学",title:"图书馆三楼靠窗位今天空出来好多",body:"刚下课去图书馆，三楼西侧靠窗还有好几个位置，插座也能用。想安静自习的同学可以去看看～",likes:28,comments:["收到！谢谢分享","刚好要去"],time:"8分钟前",createdAt:4},
  {id:"p2",channel:"瓜田",author:"匿名同学",title:"有人知道东门新开的那家奶茶店吗",body:"路过看到今天在试营业，招牌好像是桂花乌龙，有没有同学尝过？排队情况怎么样呀",likes:16,comments:["我喝了，少糖挺好喝"],time:"21分钟前",createdAt:3},
  {id:"p3",channel:"求助",author:"小树同学",title:"求推荐适合期末复习的安静角落",body:"宿舍最近有点吵，想找个能坐一下午的地方。图书馆满位的时候大家都去哪儿呀？",likes:11,comments:[],time:"36分钟前",createdAt:2},
  {id:"p4",channel:"分享",author:"今天吃啥",title:"食堂二楼的番茄牛腩饭终于回归了！",body:"今天路过看到窗口又开了，肉量还可以，汤汁拌饭刚刚好。午饭不知道吃什么可以冲～",likes:34,comments:["记下了","几点去不用排队？"],time:"1小时前",createdAt:1}
];
const foods = [
  {id:"f1",name:"南苑食堂 · 一楼",emoji:"🍜",kind:"面食 / 快餐",rating:"4.8",price:"¥12–20",desc:"现煮汤面和家常小炒，午间营业。"},
  {id:"f2",name:"北苑食堂 · 二楼",emoji:"🍛",kind:"盖饭 / 小炒",rating:"4.6",price:"¥10–22",desc:"每日轮换菜品，提供素食选项。"},
  {id:"f3",name:"西门小吃街",emoji:"🥟",kind:"小吃 / 夜宵",rating:"4.7",price:"¥8–25",desc:"多家独立摊位组成的演示商户。"}
];
const campus = [["📚","学习搭子","自习与课程讨论"],["🏠","失物招领","寻找与归还物品"],["🎭","社团活动","校园兴趣小组"],["💬","问问同学","校园生活互助"],["🗺️","校园地图","教学楼与生活设施"],["📅","活动日历","近期校园活动"],["🛍️","闲置交换","虚构物品信息"],["🧭","新生指南","校园生活小贴士"]];
App({
  globalData:{},
  onLaunch(){
    let data;
    try { data=wx.getStorageSync("xiakeling-demo-v1"); } catch (e) { console.warn("Local demo storage unavailable",e); }
    if(!data||!Array.isArray(data.posts))data={posts:seedPosts,likes:[],audit:[],settings:{anonymous:true,quiet:false}};
    if(!Array.isArray(data.likes))data.likes=[];
    if(!Array.isArray(data.audit))data.audit=[];
    data.settings=Object.assign({anonymous:true,quiet:false},data.settings||{});
    this.globalData.data=data;
    this.globalData.foods=foods;
    this.globalData.campus=campus;
    this.saveDemo();
  },
  saveDemo(){try{wx.setStorageSync("xiakeling-demo-v1",this.globalData.data);}catch(e){console.warn("Could not save local demo data",e);}},
  resetDemo(){this.globalData.data={posts:seedPosts,likes:[],audit:[],settings:{anonymous:true,quiet:false}};this.saveDemo();}
});
