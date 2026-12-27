const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.join(__dirname, "..");

test("browser demo contains v2 campus modules and route coverage",()=>{
  const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
  const js=fs.readFileSync(path.join(root,"app.js"),"utf8");
  const css=fs.readFileSync(path.join(root,"styles.css"),"utf8");
  assert.match(html,/下课铃 · 北江学院校园社区/);
  for(const route of ["gossip","food","messages","profile","compare","detail","stall","campus","login","verify","chat","friends","support","ticket-create","ticket-list","settings","audit","roadmap","assistant"]){
    assert.match(js,new RegExp(route.replace("-","-")));
  }
  assert.match(js,/北江学院/);
  assert.match(js,/BJU-3F2A/);
  assert.match(js,/微信一键登录/);
  assert.match(js,/陌生人/);
  assert.match(js,/工单/);
  assert.match(js,/传统校园墙 vs 下课铃/);
  assert.match(js,/data-review-filter/);
  assert.match(js,/id==="review-form"/);
  assert.match(js,/state\.reviews\.unshift/);
  assert.match(js,/本机演示数据/);
  assert.match(css,/\.compare-table/);
  assert.match(css,/\.review-modal/);
  assert.match(css,/--red:#E0341C/);
  assert.match(css,/--paper:#FBF8F0/);
  assert.doesNotMatch(css,/linear-gradient/);
});

test("mini-program has 5-tab navigation and messages page",()=>{
  const mini=path.join(root,"miniprogram");
  const config=JSON.parse(fs.readFileSync(path.join(mini,"app.json"),"utf8"));
  assert.equal(config.tabBar.list.length,5);
  assert.deepEqual(config.tabBar.list.map(x=>x.text),["此刻","瓜田","干饭","消息","我的"]);
  assert.ok(config.tabBar.custom);
  for(const page of ["pages/messages/messages","pages/home/home","pages/topics/topics","pages/food/food","pages/profile/profile"]){
    for(const ext of [".js",".json",".wxml",".wxss"])assert.ok(fs.existsSync(path.join(mini,page+ext)),page+ext);
  }
});
