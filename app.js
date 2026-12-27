(() => {
  "use strict";
  const nav = [
    ["home", "◉", "此刻"], ["topics", "✳", "瓜田"], ["food", "♨", "干饭"],
    ["campus", "⌂", "校园"], ["profile", "◌", "我的"], ["audit", "▤", "审核台"]
  ];
  const initialPosts = [
    {id:"p1",channel:"此刻",author:"晚风同学",title:"图书馆三楼靠窗位今天空出来好多",body:"刚下课去图书馆，三楼西侧靠窗还有好几个位置，插座也能用。想安静自习的同学可以去看看～",likes:28,comments:["收到！谢谢分享","刚好要去"],time:"8分钟前",pinned:true},
    {id:"p2",channel:"瓜田",author:"匿名同学",title:"有人知道东门新开的那家奶茶店吗",body:"路过看到今天在试营业，招牌好像是桂花乌龙，有没有同学尝过？排队情况怎么样呀",likes:16,comments:["我喝了，少糖挺好喝"],time:"21分钟前"},
    {id:"p3",channel:"求助",author:"小树同学",title:"求推荐适合期末复习的安静角落",body:"宿舍最近有点吵，想找个能坐一下午的地方。图书馆满位的时候大家都去哪儿呀？",likes:11,comments:[],time:"36分钟前"},
    {id:"p4",channel:"分享",author:"今天吃啥",title:"食堂二楼的番茄牛腩饭终于回归了！",body:"今天路过看到窗口又开了，肉量还可以，汤汁拌饭刚刚好。午饭不知道吃什么可以冲～",likes:34,comments:["记下了","几点去不用排队？"],time:"1小时前"}
  ];
  const foods = [
    {id:"f1",name:"南苑食堂 · 一楼",emoji:"🍜",kind:"面食 / 快餐",rating:"4.8",price:"¥12–20",desc:"现煮汤面和家常小炒，午间营业。"},
    {id:"f2",name:"北苑食堂 · 二楼",emoji:"🍛",kind:"盖饭 / 小炒",rating:"4.6",price:"¥10–22",desc:"每日轮换菜品，提供素食选项。"},
    {id:"f3",name:"西门小吃街",emoji:"🥟",kind:"小吃 / 夜宵",rating:"4.7",price:"¥8–25",desc:"多家独立摊位组成的演示商户。"},
    {id:"f4",name:"清禾轻食档",emoji:"🥗",kind:"轻食 / 沙拉",rating:"4.5",price:"¥16–28",desc:"虚构的轻食窗口，菜单仅供演示。"},
    {id:"f5",name:"二食堂 · 早餐档",emoji:"🥟",kind:"早餐 / 包点",rating:"4.4",price:"¥5–12",desc:"早间供应豆浆、包子和粥品。"},
    {id:"f6",name:"湖畔咖啡角",emoji:"☕",kind:"饮品 / 咖啡",rating:"4.6",price:"¥9–24",desc:"靠近校园步道的虚构休息点。"}
  ];
  const campus = [
    ["📚","学习搭子","自习与课程讨论"],["🏠","失物招领","寻找与归还物品"],["🎭","社团活动","校园兴趣小组"],["💬","问问同学","校园生活互助"],
    ["🗺️","校园地图","教学楼与生活设施"],["📅","活动日历","近期校园活动"],["🛍️","闲置交换","虚构物品信息"],["🧭","新生指南","校园生活小贴士"]
  ];
  const key = "xiakeling-demo-v1";
  let homeSort="hot";
  let state;
  try { state = JSON.parse(localStorage.getItem(key) || "null"); } catch { state = null; }
  if (!state || !Array.isArray(state.posts)) state = {posts:initialPosts,likes:[],comments:{},settings:{anonymous:true,quiet:false},audit:[]};
  state.posts.forEach(p => { if (!Array.isArray(p.comments)) p.comments=[]; });
  if (!Array.isArray(state.likes)) state.likes=[];
  if (!Array.isArray(state.audit)) state.audit=[];
  state.settings=Object.assign({anonymous:true,quiet:false},state.settings||{});
  const save = () => localStorage.setItem(key, JSON.stringify(state));
  const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const names = Object.fromEntries(nav.map(([id,,name]) => [id,name]));
  const routeNow = () => (location.hash.replace(/^#\/?/,"").split("?")[0].split("/").filter(Boolean));
  const go = path => { location.hash = "/" + path; };
  const toast = message => {
    const node=document.getElementById("toast"); node.textContent=message; node.classList.add("show");
    clearTimeout(toast.timer); toast.timer=setTimeout(()=>node.classList.remove("show"),2200);
  };
  const navMarkup = mobile => nav.filter(item => mobile ? item[0]!=="audit" : true).map(([id,emoji,label]) =>
    `<a class="nav-link" data-nav="${id}" href="#/${id}"><span class="nav-emoji">${emoji}</span>${label}</a>`).join("");
  document.getElementById("side-nav").innerHTML=navMarkup(false);
  document.getElementById("mobile-nav").innerHTML=navMarkup(true);
  const avatar = author => `<span class="mini-avatar">${escapeHtml(author.slice(0,1))}</span>`;
  const postCard = post => {
    const liked=state.likes.includes(post.id), comments=post.comments||[];
    return `<article class="post-card"><div class="post-meta">${avatar(post.author)}<span>${escapeHtml(post.author)}</span><span>${escapeHtml(post.time||"刚刚")}</span><span class="post-channel">${escapeHtml(post.channel)}</span></div>
      <h3 class="post-title"><a class="post-open" href="#/detail/${encodeURIComponent(post.id)}">${post.pinned?"📌 ":""}${escapeHtml(post.title)}</a></h3>
      <p class="post-body">${escapeHtml(post.body)}</p><div class="post-actions"><button class="${liked?"liked":""}" data-like="${escapeHtml(post.id)}">${liked?"♥":"♡"} ${post.likes+(liked?1:0)}</button><button data-open="${escapeHtml(post.id)}">▢ ${comments.length} 条评论</button><button data-share="${escapeHtml(post.id)}">↗ 分享</button></div></article>`;
  };
  const header = (eyebrow,title,subtitle,button="") => `<div class="view-head"><div><div class="eyebrow">${eyebrow}</div><h1 class="page-title">${title}</h1><p class="page-subtitle">${subtitle}</p></div>${button}</div>`;
  function renderHome(){
    const sorted=[...state.posts].sort((a,b)=>homeSort==="hot"?(Number(!!b.pinned)-Number(!!a.pinned)||b.likes-a.likes):(b.createdAt||0)-(a.createdAt||0));
    return `${header("A LITTLE CAMPUS MOMENT","此刻","下课铃响了，来看看校园里正在发生什么。",'<button class="primary-button" data-route="create">＋ 发一条</button>')}
      <section class="feature-card"><div class="eyebrow">HELLO, CAMPUS</div><h2>把校园日常，<br>留在下课铃里。</h2><p>分享一件小事、问一个小问题，或者看看今天大家都在聊什么。</p><button class="primary-button" data-route="create">写下此刻　↗</button></section>
      <div class="tabs"><button class="tab-button ${homeSort==="hot"?"active":""}" data-sort="hot">🔥 热门</button><button class="tab-button ${homeSort==="latest"?"active":""}" data-sort="latest">⌁ 最新</button><button class="tab-button" data-route="topics">话题广场</button></div>
      <div class="feed-grid">${sorted.map(postCard).join("")}</div>`;
  }
  function renderTopics(){
    const selected=new URLSearchParams(location.hash.split("?")[1]||"").get("tag")||"全部";
    const topics=["全部","瓜田","分享","求助","失物招领","学习"];
    const shown=selected==="全部"?state.posts:state.posts.filter(p=>p.channel===selected);
    return `${header("CAMPUS CHAT","瓜田","校园话题和同学们的生活碎片。",'<button class="primary-button" data-route="create">＋ 参与讨论</button>')}
      <div class="pill-row">${topics.map(t=>`<button class="filter-chip ${t===selected?"active":""}" data-topic="${t}">${t}</button>`).join("")}</div>
      ${shown.length?`<div class="feed-grid">${shown.map(postCard).join("")}</div>`:'<div class="empty-state">这个话题暂时还没有内容，来做第一个分享的人吧。</div>'}`;
  }
  function renderFood(){
    const options=["全部","南苑","北苑","西门","轻食","早餐"], selected=new URLSearchParams(location.hash.split("?")[1]||"").get("filter")||"全部";
    let rows=foods.filter(f=>selected==="全部"||f.name.includes(selected)||f.kind.includes(selected));
    return `${header("CAMPUS BITES","干饭地图","虚构食堂与档口信息，仅供交互演示。",'<button class="secondary-button" data-draw>🎲 帮我选一家</button>')}
      <div class="pill-row">${options.map(t=>`<button class="filter-chip ${selected===t?"active":""}" data-food-filter="${t}">${t}</button>`).join("")}</div>
      <div class="food-list">${rows.map(f=>`<article class="food-card" data-food="${f.id}"><div class="food-art">${f.emoji}</div><div class="rating">★ ${f.rating} <span style="color:#929a91;font-weight:400">· 演示评分</span></div><h3>${f.name}</h3><p>${f.kind}</p><div class="food-price">${f.price}</div></article>`).join("")}</div>`;
  }
  function renderCampus(){
    return `${header("AROUND CAMPUS","校园生活","校园入口和列表都是演示内容，不代表真实校园服务。")}
      <div class="campus-grid">${campus.map(([emoji,title,desc],i)=>`<article class="campus-card" data-list="${i}"><span class="campus-emoji">${emoji}</span><h3>${title}</h3><p>${desc}</p></article>`).join("")}</div>
      <div class="section-row"><h2>同学们在聊</h2><button class="text-button" data-route="home">看全部　→</button></div><div class="feed-grid">${state.posts.slice(0,2).map(postCard).join("")}</div>`;
  }
  function renderProfile(){
    return `${header("YOUR CORNER","我的","管理这台设备上的演示内容。")}
      <section class="profile-card"><span class="avatar">铃</span><div><h2>下课同学</h2><p>匿名演示身份 · 不关联真实账号</p></div></section>
      <div class="panel"><div class="section-row"><h2>我的小角落</h2></div><div class="list-row">我的帖子 <span>${state.posts.length} 条　→</span></div><div class="list-row">我的点赞 <span>${state.likes.length} 条　→</span></div><div class="list-row">演示草稿 <span>仅本设备保存</span></div></div>
      <div class="section-row"><h2>偏好与说明</h2></div><div class="setting-row"><span>⚙</span><div><b>设置</b><small>偏好、隐私与演示数据管理</small></div><button class="secondary-button" data-route="settings">打开</button></div>
      <div class="setting-row"><span>▤</span><div><b>内容审核台</b><small>仅用于查看虚构的演示队列</small></div><button class="secondary-button" data-route="audit">打开</button></div>`;
  }
  function renderCreate(){
    return `${header("SAY SOMETHING","发一条","请勿填写真实姓名、学号、联系方式或其他个人敏感信息。")}
      <form class="panel form-panel" id="post-form"><div class="field"><label for="channel">选择频道</label><select name="channel" id="channel"><option>此刻</option><option>瓜田</option><option>分享</option><option>求助</option><option>失物招领</option><option>学习</option></select></div>
      <div class="field"><label for="title">标题</label><input id="title" name="title" maxlength="60" required placeholder="用一句话说说发生了什么"></div>
      <div class="field"><label for="body">正文</label><textarea id="body" name="body" maxlength="1200" required placeholder="分享校园生活，但不要包含真实个人信息。"></textarea></div>
      <label class="check-row"><input type="checkbox" name="anonymous" checked> 匿名发布（演示身份）</label><div class="policy-box">演示版不会上传内容，也不连接真实审核服务。内容过滤仅为简单本地示例，不能替代正式平台审核或 msgSecCheck。</div>
      <p><button class="primary-button" type="submit">发布到本机演示</button>　<button class="secondary-button" type="button" data-route="home">取消</button></p></form>`;
  }
  function renderDetail(id){
    const post=state.posts.find(p=>p.id===id);
    if(!post)return `<div class="empty-state">没有找到这条演示帖子。<p><button class="secondary-button" data-route="home">回到此刻</button></p></div>`;
    const comments=post.comments||[];
    return `${header(post.channel.toUpperCase(),"帖子详情","演示内容 · 互动只保存在本机。",'<button class="secondary-button" data-route="home">← 返回</button>')}
      <div class="detail-layout"><article class="detail-main"><div class="post-meta">${avatar(post.author)}${escapeHtml(post.author)}<span>${escapeHtml(post.time||"刚刚")}</span><span class="post-channel">${escapeHtml(post.channel)}</span></div><h1>${escapeHtml(post.title)}</h1><div class="detail-copy">${escapeHtml(post.body)}</div>
      <div class="post-actions"><button data-like="${escapeHtml(post.id)}">${state.likes.includes(post.id)?"♥":"♡"} ${post.likes+(state.likes.includes(post.id)?1:0)} 点赞</button></div>
      <section class="comments"><h2>同学回应 · ${comments.length}</h2>${comments.map(c=>`<div class="comment"><b>${escapeHtml(c.author||"匿名同学")}</b>${escapeHtml(c.text||c)}</div>`).join("")||'<p class="page-subtitle">还没有回应，友善地开启对话吧。</p>'}
      <form id="comment-form" data-id="${escapeHtml(post.id)}"><label class="field"><span>写一条回应</span><input name="comment" maxlength="240" required placeholder="避免分享个人敏感信息"></label><button class="secondary-button">发送回应</button></form></section></article>
      <aside class="detail-aside"><div class="panel"><div class="eyebrow">COMMUNITY NOTE</div><p class="page-subtitle">请友善交流；举报和人工审核在真实服务接入前不具备生产保障。</p><button class="text-button" data-route="audit">演示审核台 →</button></div></aside></div>`;
  }
  function renderFoodDetail(id){
    const f=foods.find(item=>item.id===id);
    if(!f)return `<div class="empty-state">没有找到这个虚构档口。</div>`;
    return `${header("FOOD SPOT","档口详情","以下为虚构商户及菜单数据。",'<button class="secondary-button" data-route="food">← 返回干饭</button>')}
      <section class="panel"><div class="food-hero">${f.emoji}</div><div class="eyebrow">${f.kind}</div><h2>${f.name}</h2><p class="page-subtitle">${f.desc}</p><p><span class="rating">★ ${f.rating}</span>　<span class="food-price">${f.price} · mock</span></p><div class="section-row"><h2>推荐菜单</h2></div><div class="list-row">今日招牌 <span>${f.kind.split(" / ")[0]}　${f.price.split("–")[0]}</span></div><div class="list-row">清爽搭配 <span>时令蔬菜　演示菜单</span></div><p class="policy-box">菜单、评分、营业时间都不是实时或真实信息，请勿据此安排实际消费。</p></section>`;
  }
  function renderSettings(){
    return `${header("PREFERENCES","设置","偏好只保存在当前浏览器。")}
      <div class="panel"><div class="setting-row"><span>◌</span><div><b>默认匿名发帖</b><small>使用演示匿名身份显示帖子</small></div><input class="switch" type="checkbox" data-setting="anonymous" ${state.settings.anonymous?"checked":""}></div>
      <div class="setting-row"><span>☾</span><div><b>安静模式</b><small>演示开关，不会发送通知</small></div><input class="switch" type="checkbox" data-setting="quiet" ${state.settings.quiet?"checked":""}></div>
      <div class="setting-row"><span>⌫</span><div><b>清除本机演示数据</b><small>恢复虚构初始帖子，清空本地互动</small></div><button class="secondary-button danger-button" data-reset>清除</button></div>
      <div class="section-row"><h2>隐私与审核说明</h2></div><p class="policy-box">本演示不采集真实校园身份信息。所有帖子及商户均为 mock。内容安全需正式接入服务端认证、数据库、平台认可审核能力（如 msgSecCheck）和人工复核流程后才能上线；本地过滤不能替代审核。</p></div>`;
  }
  function renderList(id){
    const [emoji,title,desc]=campus[Number(id)]||campus[0];
    return `${header("CAMPUS LIST",title,desc+" · 虚构演示列表。",'<button class="secondary-button" data-route="campus">← 校园入口</button>')}
      <div class="panel"><div class="list-row"><span>${emoji}　今天图书馆靠窗位还空着吗？</span><span>演示求助　→</span></div><div class="list-row"><span>🌿　周末校园散步搭子</span><span>虚构活动　→</span></div><div class="list-row"><span>📎　欢迎发布友善的校园分享</span><span>mock　→</span></div><p class="page-subtitle">此列表为前端样例，不代表真实社团、活动或校园设施。</p></div>`;
  }
  function renderAudit(){
    return `${header("DEMO MODERATION","审核台","仅为虚构审核队列，操作不会影响任何真实用户或内容。",'<span class="mock-badge">SIMULATION ONLY</span>')}
      <div class="policy-box">当前没有连接真实审核系统。正式上线前须由服务端执行内容安全检查并建立人工复核及申诉流程。</div>
      <div class="section-row"><h2>待审核演示内容</h2><span class="eyebrow">${state.audit.length} 条模拟队列</span></div>
      ${state.audit.length?state.audit.map((item,i)=>`<article class="review-item"><div class="post-meta">匿名演示作者　·　新提交</div><h3>${escapeHtml(item.title)}</h3><p class="post-body">${escapeHtml(item.body)}</p><footer><button class="secondary-button" data-audit="${i}" data-result="approve">模拟通过</button><button class="secondary-button danger-button" data-audit="${i}" data-result="reject">模拟退回</button></footer></article>`).join(""):'<div class="empty-state">演示队列为空。你在发帖页提交的虚构内容会出现在此处。</div>'}`;
  }
  function render(){
    const [route="home",param]=routeNow();
    const pages={home:renderHome,topics:renderTopics,food:renderFood,campus:renderCampus,profile:renderProfile,create:renderCreate,settings:renderSettings,audit:renderAudit};
    const view=document.getElementById("view");
    if(route==="detail")view.innerHTML=renderDetail(decodeURIComponent(param||""));
    else if(route==="food-detail")view.innerHTML=renderFoodDetail(decodeURIComponent(param||""));
    else if(route==="list")view.innerHTML=renderList(param||"0");
    else view.innerHTML=(pages[route]||renderHome)();
    document.getElementById("crumb").textContent=names[route]||({detail:"帖子详情","food-detail":"档口详情",list:"校园列表"}[route]||"此刻");
    document.querySelectorAll("[data-nav]").forEach(a=>a.classList.toggle("active",a.dataset.nav===route));
    document.querySelector(".sidebar").classList.toggle("show-mobile",document.body.classList.contains("menu-open"));
  }
  document.addEventListener("click",event=>{
    const target=event.target.closest("button,a,[data-food],[data-list]");
    if(!target)return;
    if(target.dataset.route){go(target.dataset.route);document.body.classList.remove("menu-open");return;}
    if(target.dataset.like){const id=target.dataset.like;if(state.likes.includes(id))state.likes=state.likes.filter(x=>x!==id);else state.likes.push(id);save();render();return;}
    if(target.dataset.open){go("detail/"+encodeURIComponent(target.dataset.open));return;}
    if(target.dataset.share){navigator.clipboard?.writeText(location.href.split("#")[0]+"#/detail/"+encodeURIComponent(target.dataset.share)).then(()=>toast("演示链接已复制")).catch(()=>toast("可以复制帖子地址分享"));return;}
    if(target.dataset.topic){location.hash="/topics?tag="+encodeURIComponent(target.dataset.topic);render();return;}
    if(target.dataset.foodFilter){location.hash="/food?filter="+encodeURIComponent(target.dataset.foodFilter);render();return;}
    if(target.dataset.food){go("food-detail/"+target.dataset.food);return;}
    if(target.dataset.list){go("list/"+target.dataset.list);return;}
    if(target.hasAttribute("data-draw")){drawFood();return;}
    if(target.dataset.sort){homeSort=target.dataset.sort;render();return;}
    if(target.dataset.audit!==undefined){const idx=Number(target.dataset.audit),item=state.audit[idx];if(item){state.audit.splice(idx,1);save();render();toast(target.dataset.result==="approve"?"已模拟通过（未发布）":"已模拟退回");}return;}
    if(target.hasAttribute("data-reset")){if(confirm("清除本设备上的演示互动并恢复初始数据？")){localStorage.removeItem(key);state={posts:initialPosts,likes:[],comments:{},settings:{anonymous:true,quiet:false},audit:[]};save();go("home");render();toast("演示数据已重置");}return;}
  });
  document.addEventListener("change",event=>{
    if(event.target.matches("[data-setting]")){state.settings[event.target.dataset.setting]=event.target.checked;save();toast("偏好已保存到本机");}
  });
  document.addEventListener("submit",event=>{
    if(event.target.id==="post-form"){event.preventDefault();const data=new FormData(event.target),title=String(data.get("title")||"").trim(),body=String(data.get("body")||"").trim();
      if(!title||!body)return;
      const post={id:"p"+Date.now(),channel:String(data.get("channel")),author:data.get("anonymous")?"匿名同学":"下课同学",title,body,likes:0,comments:[],time:"刚刚",createdAt:Date.now()};
      state.posts.unshift(post);state.audit.unshift({title,body});save();toast("已保存为本机演示帖子");go("detail/"+post.id);return;
    }
    if(event.target.id==="comment-form"){event.preventDefault();const post=state.posts.find(p=>p.id===event.target.dataset.id),input=event.target.elements.comment,text=input.value.trim();if(post&&text){post.comments.push({author:"匿名同学",text});save();render();toast("回应已保存在本机");}}
  });
  function drawFood(){
    const picked=foods[Math.floor(Math.random()*foods.length)];
    const overlay=document.createElement("div");overlay.className="modal-backdrop";overlay.innerHTML=`<section class="modal"><div class="eyebrow">DEMO LUNCH DRAW</div><h2>今天就吃这家！</h2><p>随机结果只来自虚构演示档口。</p><div class="draw-result">${picked.emoji}　${picked.name}</div><button class="primary-button" data-modal-food="${picked.id}">看看档口详情</button>　<button class="secondary-button" data-close>再抽一次</button></section>`;
    overlay.addEventListener("click",e=>{if(e.target===overlay||e.target.closest("[data-close]")){overlay.remove();return;}const button=e.target.closest("[data-modal-food]");if(button){overlay.remove();go("food-detail/"+button.dataset.modalFood);}});
    document.body.appendChild(overlay);
  }
  document.getElementById("menu-toggle").addEventListener("click",()=>{document.body.classList.toggle("menu-open");render();});
  window.addEventListener("hashchange",render);
  if(!location.hash)location.hash="/home";
  render();
})();
