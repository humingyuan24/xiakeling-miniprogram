Component({
  data:{selected:0,list:[
    {pagePath:"/pages/home/home",text:"此刻",icon:"◉"},
    {pagePath:"/pages/topics/topics",text:"瓜田",icon:"✳"},
    {pagePath:"/pages/food/food",text:"干饭",icon:"♨"},
    {pagePath:"/pages/messages/messages",text:"消息",icon:"◫"},
    {pagePath:"/pages/profile/profile",text:"我的",icon:"◌"}
  ]},
  methods:{
    switchTab(e){const index=e.currentTarget.dataset.index,item=this.data.list[index];this.setData({selected:index});wx.switchTab({url:item.pagePath});}
  }
});
