(() => {
  "use strict";
  const NAV=[["home","◉","此刻"],["gossip","✳","瓜田"],["food","♨","干饭"],["messages","◫","消息"],["profile","◌","我的"]];
  const STORAGE="xiakeling-v2-demo";
  const seed={
    posts:[
      {id:"0217",type:"gossip",channel:"听说",title:"二食堂三楼新开的窗口排到楼梯口了，到底卖啥",body:"刚下课路过三楼，排队一直到楼梯口。有人知道是不是新菜、奶茶，还是阿姨手慢了吗？先别在评论区点名。",author:"图书馆钉子户 #4821",mask:true,likes:128,comments:43,votes:[["新菜",42],["奶茶",38],["只是阿姨手慢",20]],hot:true,pinned:true,time:"刚才"},
      {id:"0216",type:"gossip",channel:"求助",title:"图书馆四楼靠窗那排插座全坏了，有人报修吗",body:"下午在四楼复习，靠窗这排插座基本都不亮。有人已经报修，或者知道去哪里报吗？",author:"期末周复读机 #0913",mask:true,likes:86,comments:27,votes:[],hot:true,time:"12分钟前"},
      {id:"A-103",type:"lost",channel:"失物招领",title:"三教 305 捡到一把黑色雨伞",body:"雨伞上挂着一个柴犬钥匙扣。下午三教 305 捡到，现可在南苑三号楼值班室认领。",author:"小北",uid:"BJU-3F2A",verified:true,likes:18,comments:6,time:"28分钟前"},
      {id:"M-042",type:"market",channel:"二手",title:"九成新台灯 ¥25，南苑 4 号楼自提",body:"宿舍换灯了，这盏只用了一个学期，灯头可调，南苑 4 号楼自提。校内当面交易，别提前转账。",author:"南门烤冷面",uid:"BJU-7K1D",verified:false,likes:31,comments:12,price:"25",time:"41分钟前"},
      {id:"E-108",type:"event",channel:"活动",title:"周五 19:00 报告厅机械创新协会招新宣讲",body:"机械创新协会招新宣讲，地点报告厅；活动仅供校园信息展示，不收报名费、不做票务。",author:"机械创新协会",uid:"BJU-CLUB",verified:true,likes:52,comments:9,time:"1小时前"},
      {id:"F-007",type:"food_review",channel:"干饭测评",title:"一食堂一楼 3 号窗口 · 鸡排饭",body:"阿姨手稳分量冒尖，酱汁够不咸，综合口味很好。￥12，排队约 5 分钟。",author:"南门烤冷面",uid:"BJU-7K1D",verified:false,likes:64,comments:18,seal:"荐",time:"今天"},
      {id:"F-008",type:"food_review",channel:"干饭测评",title:"南门小吃街 · 烤冷面",body:"酱汁偏甜，排队约 10 分钟。这个价位有竞争力，但口味不稳定。",author:"深夜去图书馆",uid:"BJU-4D8C",verified:true,likes:24,comments:8,seal:"一般",time:"今天"}
    ],
    stalls:[
      {id:"07",name:"一食堂一楼 3 号窗口",dish:"鸡排饭",price:"12",avg:"4.6",taste:"4.7",portion:"4.8",value:"4.5",queue:"4.2",wait:"5",checks:"87",reviewCount:87,type:"好吃榜"},
      {id:"12",name:"南门小吃街 · 烤冷面",dish:"烤冷面",price:"8",avg:"3.6",taste:"3.5",portion:"3.8",value:"3.9",queue:"3.2",wait:"10",checks:"42",reviewCount:42,type:"性价比"},
      {id:"18",name:"二食堂三楼 · 麻辣香锅",dish:"麻辣香锅",price:"15",avg:"4.3",taste:"4.5",portion:"4.4",value:"4.1",queue:"4.0",wait:"8",checks:"63",reviewCount:63,type:"新店"},
      {id:"99",name:"北门快餐窗口",dish:"招牌炒面",price:"18",avg:"2.8",taste:"2.7",portion:"3.0",value:"2.6",queue:"2.9",wait:"15",checks:"8",reviewCount:8,type:"避雷榜"}
    ],
    reviews:[
      {id:"R-007-1",stallId:"07",author:"南门烤冷面",verdict:"荐",scores:{taste:5,portion:5,value:4,queue:4},content:"鸡排现炸，份量足。高峰期稍微要排一会儿。",time:"今天"},
      {id:"R-012-1",stallId:"12",author:"深夜去图书馆",verdict:"一般",scores:{taste:3,portion:4,value:4,queue:3},content:"酱汁偏甜，排队约十分钟；价格还算合适。",time:"今天"},
      {id:"R-018-1",stallId:"18",author:"小北",verdict:"荐",scores:{taste:5,portion:4,value:4,queue:4},content:"可以按自己口味选辣度，建议错峰去。",time:"昨天"},
      {id:"R-099-1",stallId:"99",author:"校园观察员",verdict:"雷",scores:{taste:2,portion:3,value:2,queue:3},content:"这是虚构演示评价，不对应真实商家。",time:"昨天"}
    ],
    checkins:{"07":87,"12":42,"18":63,"99":8},
    conversations:[
      {id:"conv-xiao-north",name:"小北",uid:"BJU-3F2A",verified:true,summary:"台灯还在吗？",time:"14:22",unread:2},
      {id:"conv-service",name:"客服-小铃",uid:"客服",verified:false,staff:true,summary:"工单已有处理进度",time:"昨天",unread:1}
    ],
    tickets:[
      {no:"TK-20261228-0004",category:"BUG反馈",title:"详情页图片偶尔加载失败",status:"open",sla:"已提交"},
      {no:"TK-20261228-0003",category:"内容举报",title:"帖子中疑似有联系方式",status:"processing",sla:"处理中"},
      {no:"TK-20261228-0002",category:"在校生认证",title:"认证照片需要重新核对",status:"waiting_user",sla:"待补充"},
      {no:"TK-20261228-0001",category:"账号问题",title:"头像昵称修改未生效",status:"resolved",sla:"已解决"}
    ],
    likes:[],favorites:[],comments:{},audit:[{title:"二食堂三楼窗口排队说明",body:"演示审核中的虚构投稿"}],
    me:{logged:true,verified:true,nickname:"小北",uid:"BJU-3F2A",allowStranger:true,notify:false}
  };
  let state=load();
  function load(){
    let saved;
    try{saved=JSON.parse(localStorage.getItem(STORAGE));}catch(e){}
    if(!saved||!Array.isArray(saved.posts))return structuredClone(seed);
    const migrated=Object.assign(structuredClone(seed),saved);
    migrated.stalls=seed.stalls.map(base=>{
      const current=(saved.stalls||[]).find(stall=>stall.id===base.id);
      return Object.assign({},base,current||{},{reviewCount:Number(current?.reviewCount??current?.checks??base.reviewCount)});
    });
    migrated.reviews=Array.isArray(saved.reviews)?saved.reviews:structuredClone(seed.reviews);
    migrated.checkins=Object.assign({},Object.fromEntries(migrated.stalls.map(stall=>[stall.id,Number(stall.checks)||0])),saved.checkins||{});
    return migrated;
  }
  function save(){localStorage.setItem(STORAGE,JSON.stringify(state));}
  function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  function go(path){location.hash="#/"+path;}
  function route(){return (location.hash.replace(/^#\/?/,"").split("?")[0].split("/").filter(Boolean));}
  function toast(text){const el=document.getElementById("toast");el.textContent=text;el.classList.add("show");clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove("show"),2200);}
  function navMarkup(mobile=false){return NAV.map(([id,icon,label])=>`<a class="nav-link" data-nav="${id}" href="#/${id}"><span class="nav-icon">${icon}</span><span>${label}</span><b class="nav-count" data-nav-count="${id}"></b></a>`).join("");}
  document.getElementById("side-nav").innerHTML=navMarkup(false);
  document.getElementById("mobile-nav").innerHTML=navMarkup(true);
  const verification=(verified)=>verified?'<span class="seal mini">在册</span>':"";
  function header(eyebrow,title,sub,action=""){return `<div class="view-head"><div><div class="eyebrow">${eyebrow}</div><h1 class="page-title">${title}</h1><p class="page-subtitle">${sub}</p></div>${action}</div>`;}
  function postCard(p){
    const liked=state.likes.includes(p.id);
    return `<article class="post-card ${p.hot?"hot-card":""}" data-open-post="${esc(p.id)}"><div class="post-meta"><b>${p.type==="gossip"?"瓜":p.type==="lost"?"失":p.type==="market"?"二":p.type==="event"?"活":"饭"} #${esc(p.id)}</b><span>${esc(p.channel)}</span><span>${esc(p.time)}</span>${p.hot?'<span class="seal mini hot-seal">热</span>':''}</div><h3>${esc(p.title)}</h3><p>${esc(p.body)}</p>${p.seal?`<span class="seal text-seal ${p.seal==="一般"?"grey":"red"}">${esc(p.seal)}</span>`:''}<div class="post-actions"><button data-like="${esc(p.id)}">${liked?"♥":"♡"} <b>${p.likes+(liked?1:0)}</b></button><button data-open-post="${esc(p.id)}">▢ ${p.comments}</button><button>···</button></div></article>`;
  }
  function renderHome(){
    const p=state.posts.find(x=>x.pinned);
    return `${header("北江学院 · 12月28日 周一","下课铃","学校不大，事不少。",'<button class="icon-button" data-route="messages" aria-label="消息">铃</button>')}
      <div class="ticker"><b>今日</b> 128 条新帖 · 23 人正在干饭 · 5 个新工单</div>
      <div class="campus-entry">${[["lost","失物招领","寻/招"],["market","二手","校内闲置"],["event","活动","报名信息"],["club","组局","拼饭/拼车"]].map(([cat,title,sub])=>`<button data-campus="${cat}"><strong>${title}</strong><small>${sub}</small></button>`).join("")}</div>
      <button class="compare-entry" data-route="compare"><b>传统校园墙 vs 下课铃</b><span>看看匿名投稿、食堂测评、失物招领等功能如何衔接 →</span></button>
      <section class="top-post"><div class="section-rule"><span>今日置顶</span><b class="stamp">置顶</b></div><h2>${esc(p.title)}</h2><div class="heat"><span></span><b>2.3k</b><em>瓜 #${p.id}</em></div></section>
      <section><div class="section-rule"><span>全校热榜 TOP 10</span></div><ol class="hot-list">${state.posts.filter(x=>x.hot).map((x,i)=>`<li data-open-post="${esc(x.id)}"><b>${String(i+1).padStart(2,"0")}</b><span>${esc(x.title)}</span>${i<2?'<em class="seal mini hot-seal">热</em>':''}</li>`).join("")}</ol></section>
      <section><div class="section-rule"><span>最新双列流</span><button class="text-button" data-route="gossip">去瓜田 →</button></div><div class="post-grid">${state.posts.slice(1).map(postCard).join("")}</div></section>
      <button class="fab" data-route="create">＋ 来一条</button>`;
  }
  function renderGossip(){
    const current=new URLSearchParams(location.hash.split("?")[1]||"").get("channel")||"全部";
    const chips=["全部","听说","吐槽","求助","投票","表白"];
    const rows=current==="全部"?state.posts.filter(p=>p.type==="gossip"):state.posts.filter(p=>p.type==="gossip"&&p.channel===current);
    return `${header("GOSSIP","瓜田","校内八卦与树洞，马甲只属于这一帖。",'<button class="red-button" data-route="create">发瓜</button>')}
      <div class="chip-scroll">${chips.map(c=>`<button class="filter-chip ${c===current?"active":""}" data-channel="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="post-grid">${rows.map(postCard).join("")}</div>
      ${rows.length?"":'<div class="empty-state">这儿还空着，第一条归你。</div>'}<button class="fab" data-route="create">＋ 来一条</button>`;
  }
  function renderFood(){
    const rank=new URLSearchParams(location.hash.split("?")[1]||"").get("rank")||"好吃榜";
    const canteen=new URLSearchParams(location.hash.split("?")[1]||"").get("canteen")||"全部";
    const ranks=["好吃榜","性价比","新店","避雷榜"],canteens=["全部","一食堂","二食堂","三食堂","南门","北门"];
    let rows=state.stalls;
    if(canteen!=="全部")rows=rows.filter(s=>s.name.includes(canteen));
    if(rank==="避雷榜")rows=rows.filter(s=>Number(s.avg)<3.5);
    else if(rank==="好吃榜")rows=rows.filter(s=>Number(s.avg)>=3.5).sort((a,b)=>Number(b.avg)-Number(a.avg));
    else if(rank==="性价比")rows=rows.slice().sort((a,b)=>Number(b.avg)/Number(b.price)-Number(a.avg)/Number(a.price));
    else if(rank==="新店")rows=rows.slice().sort((a,b)=>(b.type==="新店")-(a.type==="新店"));
    return `${header("CAMPUS BITES","干饭","档口榜单、打卡和测评。",'<button class="ink-button" data-draw>随机吃什么</button>')}
      <div class="tabs-line">${ranks.map(r=>`<button class="${r===rank?"active":""}" data-rank="${esc(r)}">${esc(r)}</button>`).join("")}</div>
      <div class="chip-scroll">${canteens.map(c=>`<button class="filter-chip ${c===canteen?"active":""}" data-canteen="${esc(c)}">${esc(c)}</button>`).join("")}</div>
      <div class="stall-list">${rows.map(s=>`<article class="stall-card" data-stall="${s.id}"><div class="stall-cover">饭</div><div class="stall-info"><small>档口 #${s.id}</small><h3>${esc(s.name)}</h3><p>${esc(s.dish)} · ¥${s.price}</p><div class="stall-metrics"><b>综合 ${s.avg}</b><span>排队 ${s.wait}′</span><span>打卡 ${state.checkins[s.id]??s.checks}</span></div></div><button class="red-button" data-checkin="${s.id}">打卡</button></article>`).join("")||'<div class="empty-state">这个范围暂时没有演示档口。</div>'}</div>`;
  }
  function renderMessages(){
    const unread=state.conversations.reduce((n,c)=>n+(c.unread||0),0);
    return `${header("MESSAGES","消息","好友私信、通知和工单都在这里。",'<button class="text-button" data-read-all>全部已读</button>')}
      <div class="message-entries"><button data-route="replies"><b>1</b><span>赞与回复</span></button><button data-route="notifications"><b>12</b><span>系统通知</span></button><button data-route="support"><b>${state.tickets.length}</b><span>我的工单</span></button><button data-route="friends"><b>1</b><span>好友申请</span></button></div>
      <div class="section-rule"><span>会话 <b>${unread}</b></span></div>
      <div class="conversation-list">${state.conversations.map(c=>`<article class="conversation" data-chat="${esc(c.id)}"><div class="avatar-square">${esc(c.name.slice(0,1))}${c.verified?'<b class="seal mini">在册</b>':''}${c.staff?'<b class="seal mini staff-seal">客服</b>':''}</div><div><h3>${esc(c.name)}</h3><p>${esc(c.summary)}</p></div><time>${esc(c.time)}</time>${c.unread?`<b class="unread">${c.unread}</b>`:''}</article>`).join("")}</div>
      ${state.conversations.length?"":'<div class="empty-state">还没人找你，先去瓜田转转。</div>'}`;
  }
  function renderProfile(){
    const me=state.me;
    return `${header("MY ACCOUNT","我的","北江学院 · 校园通 Lv.3",'<button class="icon-button" data-route="settings">⚙</button>')}
      ${me.logged?`<section class="profile-card"><div class="avatar-square large">${esc(me.nickname.slice(0,1))}</div><div><div class="profile-name">${esc(me.nickname)} ${me.verified?'<span class="seal mini">在册</span>':''}</div><small>BJU-3F2A</small><div class="level-line"><span></span><b>Lv.3</b></div></div></section>`:`<section class="profile-card login-card"><h2>点这里登录，发第一条瓜</h2><button class="red-button" data-route="login">微信一键登录</button></section>`}
      <div class="data-row"><b>发过 12</b><b>被赞 340</b><b>好友 23</b><b>工单 ${state.tickets.length}</b></div>
      <div class="menu-list"><button data-route="gossip">我的投稿 <span>12　→</span></button><button>我的收藏 <span>8　→</span></button><button>我的评论 <span>36　→</span></button><button data-route="food">我的测评 <span>${state.reviews.length} 条演示　→</span></button><button data-route="compare">校园墙功能对照 <span>产品说明　→</span></button><button data-route="support">我的工单 <span>${state.tickets.length}　→</span></button><button data-route="friends">好友 <span>23　→</span></button><button data-route="verify">${me.verified?"在校生认证": "去认证"} <span>${me.verified?"已在册":"待认证"}　→</span></button><button data-route="assistant">下课铃助手 <span>演示　→</span></button><button data-route="roadmap">上线优先级 <span>30天　→</span></button><button data-route="support">帮助与客服 <span>→</span></button><button data-route="settings">设置 <span>→</span></button></div>`;
  }
  function renderDetail(id){
    const p=state.posts.find(x=>x.id===id)||state.posts[0];
    const comments=state.comments[id]||["管理员：暂无新的补充说明。"];
    return `${header(p.type==="gossip"?"瓜田":p.channel,p.title,"编号 "+p.id+" · 演示帖子",'<button class="text-button" data-route="home">← 返回</button>')}
      ${p.type==="gossip"?'<div class="fact-note">网友投稿，未经核实，不代表平台立场。当事方可补充说明。</div>':''}
      ${p.type==="market"?'<div class="fact-note">校内当面交易，别提前转账；平台不做担保。</div>':''}
      <article class="detail-card"><div class="author-row"><div class="avatar-square">${esc((p.author||"匿").slice(0,1))}</div><div><b>${esc(p.author)}</b>${p.verified?'<span class="seal mini">在册</span>':''}<small>${esc(p.uid||("匿名马甲 · 本帖有效"))}</small></div></div><p class="detail-copy">${esc(p.body)}</p>
      ${p.votes&&p.votes.length?`<div class="vote-box">${p.votes.map((v,i)=>`<button data-vote="${i}"><span>${esc(v[0])}</span><b>${v[1]}%</b><i style="width:${v[1]}%"></i></button>`).join("")}<small>演示投票结果，不可在匿名马甲下更改身份规则。</small></div>`:""}
      <div class="detail-actions"><button data-like="${esc(p.id)}">♡ 点赞</button><button data-favorite="${esc(p.id)}">收藏</button><button data-share="${esc(p.id)}">分享</button></div>
      ${p.type==="market"||p.type==="lost"||p.type==="event"?`<div class="trade-actions"><button class="ink-button" data-chat-demo>私信 TA</button><button class="ink-button" data-route="friends">加好友</button></div>`:""}
      <div class="section-rule"><span>评论</span><div><button class="text-button">最早</button><button class="text-button">最热</button></div></div>
      <div class="comment-list">${comments.map((c,i)=>`<div class="comment"><b>${i?"同学":"小北"} · ${i+1}楼</b><p>${esc(c)}</p><small>刚刚　♡</small></div>`).join("")}</div>
      <form class="comment-form" data-comment-post="${esc(p.id)}"><input name="comment" placeholder="说两句…" maxlength="240"><button class="red-button">发出去</button></form></article>`;
  }
  function renderCreate(){
    return `${header("投稿","发一条","标题、正文和图片都只保存在这台设备。",'<button class="text-button" data-route="home">取消</button>')}
      <form class="register-form" id="post-form"><label><span>频道（必选）</span><select name="channel"><option>听说</option><option>吐槽</option><option>求助</option><option>投票</option><option>表白</option></select></label><label><span>标题（30字）</span><input name="title" maxlength="30" required placeholder="说事，别说人名。"><b class="count">0/30</b></label><label><span>正文（1000字）</span><textarea name="body" maxlength="1000" required placeholder="说事，别说人名。"></textarea><b class="count">0/1000</b></label>
      <label class="check-line"><span>使用匿名马甲</span><input type="checkbox" name="anonymous" checked></label><label class="check-line"><span>已阅读社区公约</span><input type="checkbox" name="policy" required></label><div class="notice">提交不会上传真实服务器，也不代表已通过平台内容审核。</div><button class="red-button" type="submit">发出去</button></form>`;
  }
  function renderStall(id){
    const s=state.stalls.find(x=>x.id===id)||state.stalls[0];
    const filter=new URLSearchParams(location.hash.split("?")[1]||"").get("review")||"全部";
    const reviews=state.reviews.filter(review=>review.stallId===s.id&&(filter==="全部"||review.verdict===filter));
    const filters=["全部","荐","一般","雷"];
    return `${header("档口 #"+s.id,"档口详情","档口 "+s.name, '<button class="text-button" data-route="food">← 返回干饭</button>')}
      <article class="stall-detail"><div class="stall-cover big">饭</div><h2>${esc(s.name)}</h2><p>${esc(s.dish)} · ¥${s.price} · 排队 ${s.wait}′</p><div class="score-grid"><div><b>${s.taste}</b><span>口味</span></div><div><b>${s.portion}</b><span>分量</span></div><div><b>${s.value}</b><span>性价比</span></div><div><b>${s.queue}</b><span>排队</span></div></div><p class="overall">综合 ${s.avg} · 基于 ${s.reviewCount} 条演示测评</p><div class="trade-actions"><button class="red-button" data-checkin="${s.id}">打卡</button><button class="ink-button" data-review="${s.id}">写测评</button><button class="ink-button" data-favorite="stall-${s.id}">收藏</button></div><div class="notice">评分算法：口味 50% + 分量 20% + 性价比 20% + 排队 10%。评价仅保存在本机，不对应真实商家或真实顾客，请理性参考。</div></article>
      <section class="stall-reviews"><div class="section-rule"><span>同学测评 <b>${s.reviewCount}</b></span><button class="text-button" data-review="${s.id}">＋ 写一条</button></div><div class="chip-scroll">${filters.map(value=>`<button class="filter-chip ${filter===value?"active":""}" data-review-filter="${esc(value)}">${value==="全部"?"全部":value+"评"}</button>`).join("")}</div><div class="review-list">${reviews.map(review=>`<article class="food-review"><header><b>${esc(review.verdict)}评</b><span>${esc(review.author)}</span><time>${esc(review.time)}</time></header><p>${esc(review.content)}</p><small>口味 ${review.scores.taste} · 分量 ${review.scores.portion} · 性价比 ${review.scores.value} · 排队 ${review.scores.queue}</small></article>`).join("")||'<div class="empty-state">还没有这类演示测评，欢迎写下第一条。</div>'}</div></section>`;
  }
  function renderCompare(){
    const rows=[
      ["匿名投稿","通常由墙主代收、筛选和转发","支持自助投稿与演示审核队列；本 demo 不连接真实审核服务"],
      ["二手信息","信息流里容易被新内容淹没","提供二手分类、详情与演示私信；不提供交易担保"],
      ["食堂评价","评价散落在零星讨论里","档口评分、分项测评、评价筛选与榜单；数据全部虚构"],
      ["找搭子","发帖后等待评论或私聊","提供组局分类入口；兴趣匹配和真实联系仍未接入"],
      ["失物招领","旧消息不易检索","独立分类列表与详情；真实位置和联系方式不应发布"],
      ["商家推广","单条转发曝光","可规划持续展示；效果统计尚未实现，也没有真实商家数据"]
    ];
    return `${header("PRODUCT NOTE","传统校园墙 vs 下课铃","这是产品方向对照，不是对任何校园墙服务的评价。")}
      <div class="compare-intro"><b>希望从“发出一条消息”走向“找到并处理校园需求”。</b><p>下表描述的是演示版已有的交互与后续设想，不代表真实用户规模、服务效果或已接入的运营能力。</p></div>
      <div class="compare-table-wrap"><table class="compare-table"><thead><tr><th>场景</th><th>传统校园墙常见方式</th><th>下课铃演示版 / 规划</th></tr></thead><tbody>${rows.map(row=>`<tr><th>${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`).join("")}</tbody></table></div>
      <div class="compare-highlight"><div><span>高频入口</span><h2>今天吃什么？</h2><p>档口评分与可筛选的同学测评，是让学生回来查看的一个候选理由。当前仅为虚构 mock 数据，真实口碑需经实际运营验证。</p><button class="red-button" data-route="food">去看干饭榜 →</button></div><div class="compare-stamp">饭<br>测评</div></div>
      <div class="notice">隐私提醒：不要在公开帖子或评价中提交真实姓名、学号、手机号、精确住址等个人信息。演示投稿、评分、审核与私信均未发送到服务器。</div>`;
  }
  function openReviewComposer(stallId){
    const s=state.stalls.find(stall=>stall.id===stallId);if(!s)return;
    const rating=(name,label)=>`<label class="rating-field"><span>${label}</span><select name="${name}" required><option value="5">5 分 · 很满意</option><option value="4">4 分 · 满意</option><option value="3">3 分 · 一般</option><option value="2">2 分 · 不太满意</option><option value="1">1 分 · 不满意</option></select></label>`;
    const modal=document.createElement("div");modal.className="modal-backdrop review-backdrop";
    modal.innerHTML=`<section class="review-modal" role="dialog" aria-modal="true" aria-labelledby="review-title"><header><div><small>本机演示评价</small><h2 id="review-title">写测评 · ${esc(s.name)}</h2></div><button type="button" class="icon-button" data-close-review aria-label="关闭">×</button></header><form id="review-form" data-review-stall="${s.id}"><label class="rating-field"><span>总体印象</span><select name="verdict"><option>荐</option><option>一般</option><option>雷</option></select></label>${rating("taste","口味")}${rating("portion","分量")}${rating("value","性价比")}${rating("queue","排队体验")}<label class="rating-field"><span>具体体验（10–240 字）</span><textarea name="content" minlength="10" maxlength="240" required placeholder="描述菜品、价格或排队体验；请勿点名攻击个人。"></textarea></label><p class="notice">提交只更新本机 mock 数据，不会上传或被视为真实审核通过。</p><div class="trade-actions"><button type="button" class="ink-button" data-close-review>取消</button><button type="submit" class="red-button">保存演示测评</button></div></form></section>`;
    modal.addEventListener("click",event=>{if(event.target===modal||event.target.closest("[data-close-review]"))modal.remove();});
    document.body.appendChild(modal);
    modal.querySelector("textarea").focus();
  }
  function renderCampus(cat){
    const meta={lost:["失物招领","lost"],market:["二手","market"],event:["活动","event"],club:["组局","club"]}[cat]||["校园列表","lost"];
    const rows=state.posts.filter(p=>p.type===meta[1]||(cat==="lost"&&p.type==="lost"));
    return `${header("CAMPUS","校园 · "+meta[0],"虚构校园信息，不对应真实交易或活动。",'<button class="text-button" data-route="home">← 此刻</button>')}
      <div class="chip-scroll"><button class="filter-chip active">${meta[0]}</button><button class="filter-chip" data-campus="lost">失物</button><button class="filter-chip" data-campus="market">二手</button><button class="filter-chip" data-campus="event">活动</button><button class="filter-chip" data-campus="club">组局</button></div>
      <div class="campus-list">${rows.map(postCard).join("")||'<div class="empty-state">这儿还空着，第一条归你。</div>'}</div>`;
  }
  function renderLogin(){
    return `${header("北江学院","下课铃","学校不大，事不少。")}
      <section class="login-card"><div class="login-seal">铃</div><div class="rights"><b>匿名发瓜</b><b>食堂测评</b><b>找搭子</b><b>丢东西有人回</b></div><label class="register-line"><input type="checkbox" id="agree"><span>我已阅读并同意《用户协议》《隐私保护指引》《社区公约》</span></label><button class="red-button full login-button" data-login>微信一键登录</button><p class="legal-copy">演示登录只会在本设备保存身份，不读取真实微信头像、openid 或手机号。</p></section>`;
  }
  function renderVerify(){
    return `${header("在校生认证","在册","认证后可发 5 条/日、主动私信与加好友。")}
      ${state.me.verified?'<section class="verified-card"><span class="seal">在册</span><h2>认证已通过</h2><p>演示认证状态；学号与证件照不会出现在公开接口中。</p></section>':`<form class="register-form"><label><span>学号（演示）</span><input maxlength="12" placeholder="8–12 位数字"></label><label><span>姓名（演示）</span><input maxlength="12" placeholder="姓名仅用于演示"></label><label><span>院系</span><select><option>机电</option><option>计科</option><option>经管</option><option>外语</option><option>艺术</option></select></label><div class="notice">证件照仅用于身份核验演示，不上传真实数据。正式上线需审核后 7 天删除。</div><button type="button" class="red-button" data-demo-verify>提交演示认证</button></form>`}`;
  }
  function renderChat(){
    return `${header("二手台灯砍价","小北","BJU-3F2A　·　在册",'<button class="text-button" data-route="friends">好友　···</button>')}
      <div class="chat-safety">下课铃提醒：二手交易请校内当面，不要提前转账、不要扫陌生码。<button data-close-safety>×</button></div>
      <div class="chat-list"><time>今天 14:10</time><div class="chat-row other"><div class="avatar-square">北</div><div class="bubble">台灯还在吗？南苑 4 号楼可以面交。</div></div><div class="chat-row self"><div class="bubble">还在。明天 18 点门口可以吗？</div></div><div class="chat-row other"><div class="post-card-msg"><small>下课铃　NO.M-042</small><b>九成新台灯 ¥25</b><span>南苑 4 号楼自提</span></div></div><div class="chat-row self"><div class="bubble">好，明天见。已读</div></div></div>
      <form class="chat-input" id="chat-form"><button type="button">＋</button><input name="message" maxlength="500" placeholder="发一条消息"><button type="submit" class="send">发送</button></form>`;
  }
  function renderFriends(){
    return `${header("FRIENDS","好友","申请、搜索和朋友都在这里。",'<button class="red-button" data-route="friends">＋ 添加好友</button>')}
      <div class="tabs-line"><button class="active">好友 23</button><button>申请 1</button></div><div class="friend-list"><article><div class="avatar-square">北</div><div><b>小北</b><span class="seal mini">在册</span><small>BJU-3F2A</small></div><button class="ink-button" data-chat-demo>私信</button></article></div><div class="notice">搜索或申请好友仍需在校生认证；被拒后 7 天内不可再次申请。演示申请可直接操作。</div>`;
  }
  function renderSupport(){
    return `${header("HELP DESK","帮助与客服","报告问题、找答案、提交工单。")}
      <label class="search-box"><span>搜问题</span><input placeholder="比如『怎么认证』或『帖子被删了』"></label><div class="faq-list">${[["账号与登录","登录不上 / 换号 / 注销"],["在校生认证","材料不清晰 / 驳回原因"],["发帖与匿名","马甲怎么来的 / 为什么被删"],["干饭测评","评分怎么算 / 如何打卡"],["聊天与好友","陌生人能发几条 / 如何撤回"],["举报与申诉","封禁申诉 / 举报时限"]].map((q,i)=>`<details><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join("")}</div>
      <div class="service-note">举报 24 小时内处理 · 工单 48 小时内给结果 · 封禁申诉 72 小时内回复</div><div class="trade-actions"><button class="red-button" data-route="ticket-create">提交工单</button><button class="ink-button" data-route="ticket-list">我的工单 (${state.tickets.length})</button></div>`;
  }
  function renderTicketCreate(){
    return `${header("新工单","提交工单","请勿填写密码、验证码或身份证号。")}
      <form class="register-form" id="ticket-form"><label><span>类别</span><select name="category"><option>账号问题</option><option>在校生认证</option><option>封禁申诉</option><option>内容举报</option><option>功能建议</option><option>BUG反馈</option><option>其他</option></select></label><label><span>问题描述（10–1000字）</span><textarea name="body" minlength="10" maxlength="1000" required placeholder="简要写清楚发生了什么、希望怎样处理。"></textarea></label><label><span>联系方式（选填，仅客服可见）</span><input maxlength="40" name="contact" placeholder="演示表单，不建议填写真实信息"></label><button class="red-button" type="submit">提交工单</button></form>`;
  }
  function renderTicketList(){
    return `${header("MY TICKETS","我的工单","工单编号、状态和客服回复。",'<button class="red-button" data-route="ticket-create">提交工单</button>')}
      <div class="ticket-list">${state.tickets.map(t=>`<article data-ticket="${esc(t.no)}"><small>${esc(t.no)}</small><h3>${esc(t.title)}</h3><p>${esc(t.category)}</p><span class="ticket-status ${t.status}">${esc(t.sla)}</span></article>`).join("")}</div>`;
  }
  function renderTicketDetail(no){
    const t=state.tickets.find(x=>x.no===no)||state.tickets[0];
    return `${header(t.category,t.no,"演示工单状态与对话流",'<button class="text-button" data-route="ticket-list">← 工单列表</button>')}
      <div class="ticket-status-line"><span class="done">已提交</span><span class="${t.status==="open"?"active":""}">处理中</span><span class="${t.status==="waiting_user"?"active":""}">待补充</span><span class="${t.status==="resolved"?"done":""}">已解决</span><span>已关闭</span></div><article class="ticket-thread"><div class="system">你已提交工单</div><div class="bubble customer"><b>小北</b><p>${esc(t.title)}</p></div>${t.status!=="open"?'<div class="bubble staff"><b class="staff-label">客服 小铃</b><p>已收到，正在核对演示记录。</p></div>':''}<div class="system">内部备注不会返回给用户</div></article>${t.status==="resolved"?'<div class="rating"><b>仍未解决？重新打开一次</b><span>☆ ☆ ☆ ☆ ☆</span></div>':'<form class="chat-input ticket-reply"><input placeholder="补充说明"><button type="button" class="send">发送</button></form>'}`;
  }
  function renderSettings(){
    return `${header("PREFERENCES","设置","偏好只保存在当前浏览器。")}
      <div class="settings-list"><label><span><b>允许非好友私信</b><small>陌生人可发一条短消息</small></span><input type="checkbox" data-setting="allowStranger" ${state.me.allowStranger?"checked":""}></label><label><span><b>微信通知（订阅消息）</b><small>演示开关，不连接微信订阅</small></span><input type="checkbox" data-setting="notify" ${state.me.notify?"checked":""}></label><button data-route="friends">好友与拉黑记录　→</button><button data-route="support">帮助与客服　→</button><button data-reset>清除本机演示数据　→</button></div><div class="admin-entry"><button data-route="audit">进入运营后台（演示）</button></div><footer>下课铃 v2.0 · 北江学院</footer>`;
  }
  function renderAudit(){
    return `${header("运营后台","审核 / 客服 / 数据","演示角色：超管；前端入口不构成权限控制。")}
      <div class="admin-grid">${["内容审核","举报","认证审核","工单","用户","数据","角色"].map(x=>`<button>${x}<small>${x==="工单"?state.tickets.length+" 条待处理":"演示分区"}</small></button>`).join("")}</div><div class="section-rule"><span>待审核演示内容</span></div>${state.audit.map((x,i)=>`<article class="review-item"><h3>${esc(x.title)}</h3><p>${esc(x.body)}</p><div><button class="red-button" data-audit="${i}" data-result="approve">通过</button><button class="ink-button" data-audit="${i}" data-result="reject">折叠</button></div></article>`).join("")}`;
  }
  function renderReplies(){return `${header("NOTIFICATIONS","赞与回复","点赞、评论、回复和好友动态。")}<div class="notice-list"><article><b>小北</b> 赞了你的帖子《二手台灯》<small>14:20</small></article><article><b>期末周复读机</b> 回复了你 <small>昨天</small></article></div>`;}
  function renderNotifications(){return `${header("NOTIFICATIONS","系统通知","审核、认证、置顶与封禁通知。")}<div class="notice-list"><article><b>认证审核</b> 演示认证已通过<small>今天</small></article><article><b>社区公告</b> 校园社区公约已更新<small>昨天</small></article></div>`;}
  function renderRoadmap(){
    return `<div class="roadmap-shell"><div class="roadmap-kicker">产品开发计划 · mock</div><h1>上线优先级</h1><p>我建议先上线微信小程序，不急着开发独立 App。</p>
      <div class="roadmap-list">
        <section><small>第 1—7 天</small><h2>产品完善与资质核查</h2><ol><li>完善前端、数据库和认证</li><li>建立审核和举报系统</li><li>核实小程序发布条件</li></ol></section>
        <section><small>第 8—14 天</small><h2>种子用户测试</h2><ol><li>邀请 30 名同学体验演示版</li><li>收集使用反馈</li><li>按上线条件开展真实用户测试</li></ol></section>
        <section><small>第 15—21 天</small><h2>校园冷启动</h2><ol><li>联系校园墙、社团和班级群管理员</li><li>试招校园推广合伙人</li><li>以 100—300 名真实用户为目标</li></ol></section>
        <section><small>第 22—30 天</small><h2>验证运营模式</h2><ol><li>统计日活跃、发帖量和七日留存率</li><li>优化最受欢迎的功能</li><li>与周边商家讨论初步合作</li></ol></section>
      </div><div class="roadmap-note"><b>特别注意上线资质</b><p>在中国大陆运营 UGC 与私信项目，需要核实主体、备案、社交类目及数据合规要求；外部场地和具体身份核验以真实运营为准。</p></div></div>`;
  }
  function renderAssistant(){
    return `<div class="assistant-shell"><header><button class="assistant-menu" data-assistant-menu>☰</button><div class="assistant-brand">下课铃助手<small>北江学院校园生活</small></div><button class="assistant-more" data-share>•••</button></header>
      <main><section class="assistant-hero"><div><span>大学生专属 · 校园生活社区</span><h1>你的大学，不止上课。</h1></div><div class="assistant-photo" role="img" aria-label="校园生活演示照片">校</div></section>
      <div class="assistant-actions">${["校园新鲜事","二手闲置交易","寻找兴趣搭子","今天食堂吃什么"].map((x,i)=>`<button data-assistant-prompt="${esc(x)}">${esc(x)}</button>`).join("")}</div>
      <section class="assistant-discover"><div><h2>发现身边有趣的人和事</h2><p>微信扫码，发现你的校园。</p></div><div class="qr-demo" aria-label="演示二维码"><i></i><b>二维码位置</b></div></section></main>
      <form class="assistant-input" id="assistant-form"><button type="button" data-assistant-menu>＋</button><input name="prompt" placeholder="询问下课铃"><button type="submit" class="assistant-send" aria-label="发送">发送</button></form></div>`;
  }
  function render(){
    const [r="home",arg]=""; // route() is read below
    const parts=route(), routeName=parts[0]||"home", param=parts[1];
    const map={gossip:renderGossip,food:renderFood,messages:renderMessages,profile:renderProfile,compare:renderCompare,create:renderCreate,login:renderLogin,verify:renderVerify,chat:renderChat,friends:renderFriends,support:renderSupport,"ticket-create":renderTicketCreate,"ticket-list":renderTicketList,settings:renderSettings,audit:renderAudit,replies:renderReplies,notifications:renderNotifications,roadmap:renderRoadmap,assistant:renderAssistant,campus:()=>renderCampus(param||"lost")};
    let html;
    if(routeName==="detail")html=renderDetail(param||"0217");
    else if(routeName==="stall")html=renderStall(param||"07");
    else if(routeName==="ticket")html=renderTicketDetail(param);
    else html=(map[routeName]||(routeName==="home"?renderHome:renderHome))();
    document.getElementById("view").innerHTML=html;
    document.getElementById("crumb").textContent={home:"此刻",gossip:"瓜田",food:"干饭",messages:"消息",profile:"我的",compare:"功能对照",detail:"帖子详情",stall:"档口详情",create:"发一条",login:"登录",verify:"在校生认证",chat:"会话",friends:"好友",support:"帮助与客服","ticket-create":"提交工单","ticket-list":"我的工单",ticket:"工单详情",settings:"设置",audit:"运营后台",roadmap:"上线优先级",assistant:"下课铃助手",campus:"校园"}[routeName]||"下课铃";
    document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===routeName||(routeName==="gossip"&&a.dataset.nav==="gossip")));
    const unread=state.conversations.reduce((n,c)=>n+(c.unread||0),0);
    document.querySelectorAll("[data-nav-count]").forEach(n=>n.textContent=n.dataset.navCount==="messages"&&unread?String(unread>99?"99+":unread):"");
  }
  document.addEventListener("click",e=>{
    const el=e.target.closest("button,a");if(!el)return;
    if(el.dataset.assistantPrompt){const input=document.querySelector("#assistant-form input");if(input){input.value=el.dataset.assistantPrompt;toast("已带入演示提问");}return;}
    if(el.hasAttribute("data-assistant-menu")){go("roadmap");return;}
    if(el.hasAttribute("data-share")){openShareSheet();return;}
    if(el.dataset.route){go(el.dataset.route);return;}
    if(el.dataset.review){openReviewComposer(el.dataset.review);return;}
    if(el.dataset.reviewFilter){location.hash="#/stall/"+route()[1]+"?review="+encodeURIComponent(el.dataset.reviewFilter);render();return;}
    if(el.dataset.openPost){go("detail/"+el.dataset.openPost);return;}
    if(el.dataset.stall){go("stall/"+el.dataset.stall);return;}
    if(el.dataset.campus){go("campus/"+el.dataset.campus);return;}
    if(el.dataset.channel){location.hash="#/"+("gossip")+"?channel="+encodeURIComponent(el.dataset.channel);render();return;}
    if(el.dataset.rank){location.hash="#/food?rank="+encodeURIComponent(el.dataset.rank);render();return;}
    if(el.dataset.canteen){location.hash="#/food?canteen="+encodeURIComponent(el.dataset.canteen);render();return;}
    if(el.dataset.like){const p=state.posts.find(x=>x.id===el.dataset.like);if(!p)return;const i=state.likes.indexOf(p.id);i>=0?state.likes.splice(i,1):state.likes.push(p.id);save();render();return;}
    if(el.dataset.favorite){const i=state.favorites.indexOf(el.dataset.favorite);i>=0?state.favorites.splice(i,1):state.favorites.push(el.dataset.favorite);save();toast(i>=0?"已取消收藏":"已收藏");return;}
    if(el.dataset.chat){state.conversations.find(c=>c.id===el.dataset.chat)?.unread&&(state.conversations.find(c=>c.id===el.dataset.chat).unread=0);save();go("chat");return;}
    if(el.hasAttribute("data-chat-demo")){go("chat");return;}
    if(el.hasAttribute("data-draw")){draw();return;}
    if(el.hasAttribute("data-checkin")){const id=el.dataset.checkin;state.checkins[id]=(Number(state.checkins[id])||0)+1;save();render();toast("已记录本机演示打卡");return;}
    if(el.hasAttribute("data-demo-verify")){state.me.verified=true;save();toast("演示认证已通过");go("verify");return;}
    if(el.dataset.login){if(document.getElementById("agree")?.checked){state.me.logged=true;save();toast("演示登录成功");go("profile");}else{el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake");const p=document.querySelector(".legal-copy");p?.classList.add("error");}return;}
    if(el.hasAttribute("data-read-all")){state.conversations.forEach(c=>c.unread=0);save();render();toast("会话已全部标记已读");return;}
    if(el.dataset.vote!==undefined){toast("演示投票已提交，不可更改");return;}
    if(el.dataset.ticket){go("ticket/"+encodeURIComponent(el.dataset.ticket));return;}
    if(el.dataset.audit!==undefined){state.audit.splice(Number(el.dataset.audit),1);save();render();toast(el.dataset.result==="approve"?"演示内容已通过":"演示内容已折叠");return;}
    if(el.hasAttribute("data-reset")){if(confirm("清除本机演示互动并恢复初始数据？")){localStorage.removeItem(STORAGE);state=structuredClone(seed);save();go("home");}return;}
  });
  document.addEventListener("change",e=>{
    if(e.target.dataset.setting==="allowStranger"){state.me.allowStranger=e.target.checked;save();}
    if(e.target.dataset.setting==="notify"){state.me.notify=e.target.checked;save();}
  });
  document.addEventListener("submit",e=>{
    e.preventDefault();
    if(e.target.id==="assistant-form"){const input=e.target.elements.prompt,question=input.value.trim();if(!question)return;toast("演示助手已收到提问："+question);input.value="";return;}
    if(e.target.id==="review-form"){
      const d=new FormData(e.target),content=d.get("content")?.trim(),stall=state.stalls.find(item=>item.id===e.target.dataset.reviewStall);
      if(!stall||!content||content.length<10){toast("请填写至少 10 字的测评");return;}
      const scores={taste:Number(d.get("taste")),portion:Number(d.get("portion")),value:Number(d.get("value")),queue:Number(d.get("queue"))};
      const weight=Math.max(1,Number(stall.reviewCount)||1);
      for(const key of Object.keys(scores))stall[key]=((Number(stall[key])*weight+scores[key])/(weight+1)).toFixed(1);
      stall.avg=(Number(stall.taste)*.5+Number(stall.portion)*.2+Number(stall.value)*.2+Number(stall.queue)*.1).toFixed(1);
      stall.reviewCount=weight+1;
      state.reviews.unshift({id:"R-"+Date.now(),stallId:stall.id,author:"本机演示同学",verdict:d.get("verdict"),scores,content,time:"刚刚"});
      save();document.querySelector(".review-backdrop")?.remove();render();toast("测评已保存到本机演示数据");return;
    }
    if(e.target.id==="post-form"){const d=new FormData(e.target),title=d.get("title")?.trim(),body=d.get("body")?.trim(),policy=d.get("policy");if(!title||!body||!policy){toast("标题、正文和社区公约均为必填");return;}state.posts.unshift({id:String(Date.now()).slice(-4),type:"gossip",channel:d.get("channel"),title,body,author:d.get("anonymous")?"匿名马甲 #4821":state.me.nickname,mask:!!d.get("anonymous"),likes:0,comments:0,time:"刚刚"});state.audit.unshift({title,body});save();go("detail/"+state.posts[0].id);toast("已发布到本机演示");}
    if(e.target.id==="ticket-form"){const d=new FormData(e.target),body=d.get("body")?.trim();if(!body||body.length<10){toast("问题描述至少 10 字");return;}const no="TK-20261228-"+String(state.tickets.length+4).padStart(4,"0");state.tickets.unshift({no,category:d.get("category"),title:body,status:"open",sla:"已提交"});save();go("ticket/"+no);toast("工单已提交到演示队列");}
    if(e.target.id==="chat-form"){const input=e.target.elements.message;if(!input.value.trim())return;toast("演示消息已发送；真实私信需接入云函数");input.value="";}
  });
  function openShareSheet(){
    const m=document.createElement("div");m.className="modal-backdrop share-backdrop";m.innerHTML=`<section class="share-sheet"><header><b>分享下课铃的链接？</b><button data-close-share>×</button></header><p>这个链接可以让其他人直接打开演示站，聊天和工单不会包含真实私密数据。</p><div class="share-link">${esc(location.href.split("#")[0])}</div><div class="share-actions"><button class="ink-button" data-copy-share>复制链接</button><button class="red-button" data-close-share>完成</button></div></section>`;
    m.addEventListener("click",ev=>{if(ev.target.hasAttribute("data-close-share")||ev.target===m)m.remove();if(ev.target.hasAttribute("data-copy-share")){navigator.clipboard?.writeText(location.href.split("#")[0]).then(()=>toast("演示链接已复制")).catch(()=>toast("请手动复制地址"));}});
    document.body.appendChild(m);
  }
  function draw(){
    const stalls=state.stalls.filter(s=>Number(s.avg)>=3.8),p=stalls[Math.floor(Math.random()*stalls.length)];
    const m=document.createElement("div");m.className="modal-backdrop";m.innerHTML=`<section class="draw-modal"><div class="eyebrow">LUNCH DRAW</div><h2>今天吃这家</h2><div class="draw-tube">签筒</div><div class="draw-slip">${esc(p.name)}<br><b>${esc(p.dish)} · ¥${p.price}</b><span class="seal mini red">就吃它</span></div><button class="red-button" data-close-draw>再抽一次</button></section>`;
    m.addEventListener("click",ev=>{if(ev.target.hasAttribute("data-close-draw")||ev.target===m)m.remove();});document.body.appendChild(m);
  }
  document.getElementById("menu-toggle").addEventListener("click",()=>go("roadmap"));
  window.addEventListener("hashchange",()=>{document.querySelectorAll(".share-backdrop").forEach(el=>el.remove());render();});
  if(!location.hash)location.hash="#/home";
  render();
})();
