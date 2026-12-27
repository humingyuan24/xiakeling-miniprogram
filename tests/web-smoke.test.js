const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const test = require("node:test");

function bootDemo() {
  const source = fs.readFileSync(path.join(__dirname, "..", "app.js"), "utf8");
  const elements = new Map();
  const getElementById = id => {
    if (!elements.has(id)) elements.set(id, {innerHTML:"",textContent:"",classList:{add(){},remove(){},toggle(){}},addEventListener(){}});
    return elements.get(id);
  };
  const handlers = {};
  const nav = ["home","topics","food","campus","profile","audit"].map(id=>({dataset:{nav:id},classList:{toggle(){}}}));
  const location = {hash:""};
  const storage = new Map();
  const document = {
    getElementById,
    addEventListener(name,handler){handlers[name]=handler;},
    querySelectorAll(selector){return selector==="[data-nav]"?nav:[];},
    querySelector(){return {classList:{toggle(){}}};},
    body:{classList:{add(){},remove(){},toggle(){},contains(){return false;}}}
  };
  const context = {
    document, location, URLSearchParams, console,
    FormData:class {constructor(form){this.values=form.formData||{};} get(key){return this.values[key]||"";}},
    localStorage:{getItem:key=>storage.get(key)||null,setItem:(key,value)=>storage.set(key,value),removeItem:key=>storage.delete(key)},
    window:{addEventListener(name,handler){handlers[name]=handler;}},
    setTimeout:()=>1,clearTimeout(){},confirm:()=>true
  };
  Object.defineProperty(location,"hash",{get(){return this._hash||"";},set(value){this._hash=value;if(handlers.hashchange)handlers.hashchange();}});
  vm.runInNewContext(source,context,{filename:"app.js"});
  return {elements,handlers,storage,getElementById};
}

function click(harness,target) {
  harness.handlers.click({target:{closest:()=>target}});
}

test("browser demo navigates, filters, publishes, likes, and comments locally",()=>{
  const app=bootDemo();
  assert.match(app.getElementById("view").innerHTML,/此刻/);
  click(app,{dataset:{route:"food"}});
  assert.match(app.getElementById("view").innerHTML,/干饭地图/);
  click(app,{dataset:{foodFilter:"南苑"}});
  assert.match(app.getElementById("view").innerHTML,/南苑食堂/);
  assert.doesNotMatch(app.getElementById("view").innerHTML,/北苑食堂/);
  click(app,{dataset:{food:"f1"}});
  assert.match(app.getElementById("view").innerHTML,/档口详情/);
  click(app,{dataset:{route:"create"}});
  const form={id:"post-form"};
  app.handlers.submit({target:{...form,formData:{channel:"瓜田",title:"<新帖>",body:"本机测试内容",anonymous:"on"}},preventDefault(){}});
  const detail=app.getElementById("view").innerHTML;
  assert.match(detail,/&lt;新帖&gt;/);
  assert.match(detail,/本机测试内容/);
  const posts=JSON.parse(app.storage.get("xiakeling-demo-v1")).posts;
  const created=posts[0];
  click(app,{dataset:{like:created.id}});
  assert.match(app.getElementById("view").innerHTML,/♥ 1 点赞/);
  const commentForm={id:"comment-form",dataset:{id:created.id},elements:{comment:{value:"测试回应"}}};
  app.handlers.submit({target:commentForm,preventDefault(){}});
  assert.match(app.getElementById("view").innerHTML,/测试回应/);
});

test("mini-program routes and custom tab component exist",()=>{
  const root=path.join(__dirname,"..","miniprogram");
  const config=JSON.parse(fs.readFileSync(path.join(root,"app.json"),"utf8"));
  const pages=[...config.pages,...config.subPackages.flatMap(pack=>pack.pages.map(page=>path.posix.join(pack.root,page)))];
  for(const page of pages){
    for(const extension of [".js",".json",".wxml",".wxss"])assert.ok(fs.existsSync(path.join(root,page+extension)),`${page+extension} exists`);
  }
  for(const extension of [".js",".json",".wxml",".wxss"])assert.ok(fs.existsSync(path.join(root,"custom-tab-bar","index"+extension)));
  assert.ok(config.tabBar.custom);
});
