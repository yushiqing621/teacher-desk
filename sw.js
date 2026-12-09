<!doctype html>
<html class="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline' https://cdnjs.cloudflare.com https://esm.sh https://cdn.jsdelivr.net https://unpkg.com; style-src 'unsafe-inline'; img-src data: blob: https://cdnjs.cloudflare.com https://esm.sh https://cdn.jsdelivr.net https://unpkg.com; font-src data: https://cdnjs.cloudflare.com https://esm.sh https://cdn.jsdelivr.net https://unpkg.com; connect-src https://cdnjs.cloudflare.com https://esm.sh https://cdn.jsdelivr.net https://unpkg.com; frame-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
<style>
:root {
  --color-background-primary: #ffffff;
  --color-background-secondary: #f2f2f7;
  --color-background-tertiary: #e5e5ea;
  --color-background-info: #E6F1FB;
  --color-background-success: #EAF3DE;
  --color-background-warning: #FAEEDA;
  --color-background-danger: #FCEBEB;
  --color-text-primary: #1c1c1e;
  --color-text-secondary: #636366;
  --color-text-tertiary: #8e8e93;
  --color-text-info: #185FA5;
  --color-text-success: #3B6D11;
  --color-text-warning: #854F0B;
  --color-text-danger: #A32D2D;
  --color-border-primary: rgba(0,0,0,.4);
  --color-border-secondary: rgba(0,0,0,.3);
  --color-border-tertiary: rgba(0,0,0,.15);
  --color-border-info: #378ADD;
  --color-border-success: #639922;
  --color-border-warning: #BA7517;
  --color-border-danger: #E24B4A;
  --color-c-teal-600: #0F6E56;
  --color-gray-400: #888780;
  --font-sans: -apple-system, BlinkMacSystemFont, SF Pro Text, sans-serif;
  --font-serif: Georgia, Times New Roman, serif;
  --font-mono: SF Mono, Menlo, monospace;
  --border-radius-sm: 4px;
  --border-radius-md: 8px;
  --border-radius-lg: 12px;
  --border-radius-xl: 16px;
  --foreground: var(--color-text-primary);
  --muted: var(--color-text-secondary);
  --accent: var(--color-text-info);
  --border: var(--color-border-tertiary);
  --code-bg: var(--color-background-secondary);
}
.t { font-family: var(--font-sans); font-size: 14px; fill: var(--color-text-primary); }
.ts { font-family: var(--font-sans); font-size: 12px; fill: var(--color-text-secondary); }
.th { font-family: var(--font-sans); font-size: 14px; font-weight: 500; fill: var(--color-text-primary); }
.box { fill: var(--color-background-secondary); stroke: var(--color-border-tertiary); stroke-width: 1; rx: 6; }
.node { cursor: pointer; }
.node:hover .box { fill: var(--color-background-tertiary); }
.arr { stroke: var(--color-text-secondary); stroke-width: 1.5; fill: none; marker-end: url(#arrowhead); }
.leader { stroke: var(--color-border-tertiary); stroke-width: .5; stroke-dasharray: 4 2; fill: none; }

.c-purple { --node-bg:#EEEDFE; --node-border:#7F77DD; --node-text:#26215C; --node-text-sub:#534AB7; }
.c-teal { --node-bg:#E1F5EE; --node-border:#1D9E75; --node-text:#04342C; --node-text-sub:#0F6E56; }
.c-coral { --node-bg:#FAECE7; --node-border:#D85A30; --node-text:#4A1B0C; --node-text-sub:#9B3318; }
.c-pink { --node-bg:#FBEAF0; --node-border:#D4537E; --node-text:#4B1528; --node-text-sub:#9C2D56; }
.c-gray { --node-bg:#F1EFE8; --node-border:#888780; --node-text:#2C2C2A; --node-text-sub:#5C5C5A; }
.c-blue { --node-bg:#E6F1FB; --node-border:#378ADD; --node-text:#042C53; --node-text-sub:#1B5C99; }
.c-green { --node-bg:#EAF3DE; --node-border:#639922; --node-text:#173404; --node-text-sub:#3A6B10; }
.c-amber { --node-bg:#FAEEDA; --node-border:#BA7517; --node-text:#412402; --node-text-sub:#7A4A10; }
.c-red { --node-bg:#FCEBEB; --node-border:#E24B4A; --node-text:#501313; --node-text-sub:#9B2222; }
.c-purple .box,.c-teal .box,.c-coral .box,.c-pink .box,.c-gray .box,.c-blue .box,.c-green .box,.c-amber .box,.c-red .box { fill:var(--node-bg); stroke:var(--node-border); }
.c-purple .t,.c-purple .th,.c-teal .t,.c-teal .th,.c-coral .t,.c-coral .th,.c-pink .t,.c-pink .th,.c-gray .t,.c-gray .th,.c-blue .t,.c-blue .th,.c-green .t,.c-green .th,.c-amber .t,.c-amber .th,.c-red .t,.c-red .th { fill:var(--node-text); }
.c-purple .ts,.c-teal .ts,.c-coral .ts,.c-pink .ts,.c-gray .ts,.c-blue .ts,.c-green .ts,.c-amber .ts,.c-red .ts { fill:var(--node-text-sub); }
.c-purple rect,.c-purple circle,.c-purple ellipse,.c-teal rect,.c-teal circle,.c-teal ellipse,.c-coral rect,.c-coral circle,.c-coral ellipse,.c-pink rect,.c-pink circle,.c-pink ellipse,.c-gray rect,.c-gray circle,.c-gray ellipse,.c-blue rect,.c-blue circle,.c-blue ellipse,.c-green rect,.c-green circle,.c-green ellipse,.c-amber rect,.c-amber circle,.c-amber ellipse,.c-red rect,.c-red circle,.c-red ellipse { fill:var(--node-bg); stroke:var(--node-border); }
.c-purple text,.c-teal text,.c-coral text,.c-pink text,.c-gray text,.c-blue text,.c-green text,.c-amber text,.c-red text { fill:var(--node-text); }


html { color-scheme: light; }
* { box-sizing: border-box; }
html, body { margin: 0; width: 100%; background: var(--color-background-primary); overflow-x: hidden; }
body { color: var(--color-text-primary); font-family: var(--font-sans); }
#show-widget-root { width: 100%; min-height: 1px; }
#show-widget-root > svg { display: block; width: 100%; height: auto; }
</style>

<script>
(function () {
  'use strict';
  var pending = false;
  var generation = null;
  var recovery = JSON.parse("null");
  var checkpointTimer;
  function checkpoint() {
    clearTimeout(checkpointTimer);
    checkpointTimer = setTimeout(function () {
      try {
        // Arbitrary DOM fields are not application state. Restoring them without
        // the widget's model can display one value and submit another. Never
        // replay input/change/click events: they may have external side effects.
        if (typeof window.saveWidgetState !== 'function' || typeof window.restoreWidgetState !== 'function') {
          post({type:'checkpoint'}); // Preserve interacted-document retention and preview capture.
          return;
        }
        var custom = window.saveWidgetState();
        if (typeof custom === 'undefined') return;
        var state = JSON.stringify({version:1, kind:'custom', custom:custom});
        if (state.length <= 32768) post({type:'checkpoint', state:state});
      } catch (_) {}
    }, 250);
  }
  ['input','change','click','keyup'].forEach(function(name) { document.addEventListener(name, checkpoint, true); });
  var lastHeight = 0;
  var lastViewportHeight = 0;
  var lastViewportWidth = 0;
  var lastContentHeight = 0;
  var scrollable = false;
  var boundedHeight = 0;
  function post(payload) {
    if (generation !== null) payload.generation = generation;
    if (window.ShowWidgetBridge && window.ShowWidgetBridge.postMessage) {
      window.ShowWidgetBridge.postMessage(JSON.stringify(payload));
    }
  }
  window.sendPrompt = function (text) {
    if (typeof text !== 'string') text = String(text || '');
    text = text.trim().slice(0, 500);
    if (text) post({type: 'prompt', text: text});
  };
  function reportSize() {
    pending = false;
    var root = document.getElementById('show-widget-root');
    if (!root) return;
    var rect = root.getBoundingClientRect();
    // Generated widgets often style body as a centered flex container or let
    // the first child's margin collapse through the root. Measuring only the
    // root's own height drops that leading document offset and clips the same
    // amount from the bottom of the inline WebView.
    var rootTop = Math.max(0, rect.top + window.scrollY);
    var height = Math.ceil(rootTop + Math.max(root.scrollHeight, rect.height));
    var viewportHeight = window.innerHeight;
    var viewportWidth = window.innerWidth;
    var becameScrollable = false;
    // A viewport-relative document can have no fitting height (100vh + a
    // margin, for example). Stop feeding that growth back into its viewport.
    // Preserve its layout and make the remaining content scrollable instead.
    if (false && !scrollable && lastViewportHeight > 0 &&
        viewportWidth === lastViewportWidth && viewportHeight === lastHeight &&
        viewportHeight > lastViewportHeight && height > viewportHeight &&
        height - lastContentHeight >= viewportHeight - lastViewportHeight) {
      scrollable = becameScrollable = true;
      boundedHeight = Math.min(lastHeight, 1600);
    }
    lastViewportHeight = viewportHeight;
    lastViewportWidth = viewportWidth;
    lastContentHeight = height;
    var reportedHeight = scrollable ? boundedHeight : height;
    if (reportedHeight > 0 && (reportedHeight !== lastHeight || becameScrollable)) {
      lastHeight = reportedHeight;
      post({type: 'size', height: reportedHeight, scrollable: scrollable});
    }
  }
  function scheduleSize() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(reportSize);
  }
  window.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('show-widget-root');
    if (root && window.ResizeObserver) {
      var observer = new ResizeObserver(scheduleSize);
      observer.observe(root);
      observer.observe(document.body);
    }
    scheduleSize();
  });
  window.addEventListener('load', function () {
    // Let the widget finish its own load listeners before restoring its model.
    setTimeout(async function () {
      if (recovery && recovery.version === 1 && recovery.kind === 'custom' &&
          Object.prototype.hasOwnProperty.call(recovery, 'custom') &&
          typeof window.restoreWidgetState === 'function') {
        try {
          await window.restoreWidgetState(recovery.custom);
        } catch (_) {
          // Do not publish a partially restored document as ready.
          post({type: 'error', message: 'Widget state restoration failed', recoveryFailed: true});
          return;
        }
      }
      recovery = null;
      scheduleSize();
      if (generation === null) return;
      Promise.resolve(document.fonts ? document.fonts.ready : null).then(function () {
        requestAnimationFrame(function () {
          reportSize();
          requestAnimationFrame(function () { post({type: 'ready'}); });
        });
      });
    }, 0);
  });
  window.addEventListener('error', function (event) {
    post({type: 'error', message: String(event.message || 'Widget script failed')});
  });
})();
</script>
</head>
<body><div id="show-widget-root"><style>
.drw{font-family:-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:#26332c;max-width:820px;margin:0 auto;padding:4px}
.drw h2{font-size:18px;margin:0 0 4px;color:#2f6b4f}
.drw .lead{color:#6f7d74;font-size:13px;margin-bottom:14px;line-height:1.7}
.drw .panel{background:#fff;border:1px solid #e2eae3;border-radius:14px;padding:16px;margin-bottom:14px}
.drw .panel h3{font-size:14px;margin:0 0 10px;color:#2f6b4f}
.drw .tree{background:#f7faf7;border:1px dashed #cfe0d2;border-radius:10px;padding:12px;font-family:ui-monospace,monospace;font-size:13px;line-height:1.9;color:#3c4a42}
.drw .tree .root{color:#2f6b4f;font-weight:700}
.drw .frow{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px dashed #e2eae3;flex-wrap:wrap}
.drw .frow:last-child{border:0}
.drw .fname{font-weight:700;font-size:14px;min-width:110px}
.drw .fdesc{color:#6f7d74;font-size:12px;flex:1;min-width:130px}
.drw .dl{background:#2f6b4f;color:#fff;border:0;border-radius:9px;padding:8px 14px;font-size:13px;cursor:pointer}
.drw .sz{font-size:11px;color:#9aa79e;min-width:70px;text-align:right}
.drw .st{font-size:11px;color:#2f6b4f;min-width:104px}
.drw ol{margin:0;padding-left:20px;line-height:2;font-size:13px;color:#3c4a42}
.drw .note{background:#fff6e8;border:1px solid #f0d9ad;border-radius:10px;padding:10px 12px;font-size:12px;color:#8a5a16;line-height:1.7}
.drw .ok{background:#eef7f0;border:1px solid #cfe6d5;border-radius:10px;padding:10px 12px;font-size:12px;color:#2f6b4f;line-height:1.7;margin-top:6px}
</style>
<div class="drw">
<h2>🧪 工作台 · 下载试跑与完整性自检</h2>
<p class="lead">先不急着正式部署——点下面四个按钮把文件下载下来，页面会自动显示每个文件的真实字节数与校验结果。确认下载正常、文件完整，再上传到空仓库。</p>
<div class="panel">
<h3>① 空仓库上传后的目录结构（预览）</h3>
<div class="tree">
<div class="root">📁 teacher-desk /</div>
├── index.html &nbsp;&nbsp;← 主页面，必须放根目录
├── manifest.json &nbsp;&nbsp;← 桌面图标配置
├── sw.js &nbsp;&nbsp;← 离线缓存
└── icon.svg &nbsp;&nbsp;← 桌面图标
</div>
</div>
<div class="panel">
<h3>② 逐个下载并自检</h3>
<div id="files"></div>
<div class="ok" id="summary">等待下载：0 / 4　·　四个都显示「✅ 校验通过」即说明下载通道正常。</div>
</div>
<div class="panel">
<h3>③ 试跑流程</h3>
<ol>
<li>点上面四个下载按钮，确认每个都变成「✅ 已下载 · 校验通过」。</li>
<li>打开下载文件夹，核对四个文件名全小写、没有 (1)(2) 重复后缀。</li>
<li>双击 index.html 用浏览器打开，看首页四块（今日课程/待办/待批改/常用资料）是否正常显示。</li>
<li>确认无误后，在 GitHub 建空仓库，把四个文件拖到根目录上传 → Commit changes → Settings 开启 Pages。</li>
</ol>
</div>
<div class="note">⚠️ 说明：这个对话环境没有连接你的 GitHub 账号，没法替你直接建空仓库。我能做的是把「下载 + 校验」这一步做扎实，让你先验证四个文件本身没问题；建仓库、上传、开 Pages 需要你本人操作（按之前给的 GitHub Pages 五步指南）。</div>
</div>
<script>
(function(){
var C='\u003c';
function fManifest(){
return JSON.stringify({name:'历史教师工作台',short_name:'历史台',start_url:'./index.html',display:'standalone',background_color:'#f5f8f4',theme_color:'#4f7a5c',icons:[{src:'./icon.svg',sizes:'any',type:'image/svg+xml',purpose:'any maskable'}]},null,2);
}
function fSw(){
return ["var CACHE='tw-v1';","self.addEventListener('install',function(e){e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(['./','./index.html','./manifest.json','./icon.svg'])}))});","self.addEventListener('fetch',function(e){e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request)}))});"].join('\n');
}
function fIcon(){
return C+'svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192">'+C+'rect width="192" height="192" rx="40" fill="#4f7a5c"/>'+C+'path d="M40 52h48c14 0 20 8 20 20v68c0-12-8-20-20-20H40z" fill="#fff"/>'+C+'path d="M152 52h-48c-14 0-20 8-20 20v68c0-12 8-20 20-20h48z" fill="#dcefe0"/>'+C+'path d="M96 72v68" stroke="#4f7a5c" stroke-width="4"/>'+C+'/svg>';
}
function fIndex(){
var L=[];
L.push(C+'!DOCTYPE html>');
L.push(C+`html lang='zh-CN'>`);
L.push(C+`head>`);
L.push(C+`meta charset='utf-8'>`);
L.push(C+`meta name='viewport' content='width=device-width,initial-scale=1,viewport-fit=cover'>`);
L.push(C+`meta name='theme-color' content='#4f7a5c'>`);
L.push(C+`title>历史教师工作台`+C+`/title>`);
L.push(C+`link rel='manifest' href='manifest.json'>`);
L.push(C+`style>`);
L.push(`:root{--bg:#f5f8f4;--card:#fff;--ink:#26332c;--sub:#6f7d74;--line:#e2eae3;--ac:#4f7a5c;--ac2:#e7f1e9}`);
L.push(`body.dark{--bg:#1b2420;--card:#26322c;--ink:#e6efe8;--sub:#9db0a3;--line:#37463d;--ac:#7fb894;--ac2:#2f4236}`);
L.push(`*{box-sizing:border-box}body{margin:0;font:14px -apple-system,'PingFang SC','Microsoft YaHei',sans-serif;background:var(--bg);color:var(--ink)}`);
L.push(`.app{display:flex;min-height:100vh}.side{width:188px;background:var(--card);border-right:1px solid var(--line);padding:18px 12px;flex:0 0 188px}`);
L.push(`.brand{font-size:17px;font-weight:700;color:var(--ac);margin:6px 8px 20px}.nav a{display:block;padding:11px 12px;border-radius:10px;color:var(--sub);text-decoration:none;margin-bottom:3px;cursor:pointer}.nav a.on{background:var(--ac2);color:var(--ac);font-weight:600}`);
L.push(`.main{flex:1;padding:20px;max-width:1000px;margin:0 auto;width:100%}.top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}.top h1{font-size:20px;margin:0}`);
L.push(`.btn{background:var(--card);border:1px solid var(--line);border-radius:9px;padding:7px 12px;color:var(--ink);cursor:pointer}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:16px}`);
L.push(`.stat{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;text-align:center}.stat b{display:block;font-size:26px;color:var(--ac)}.stat span{color:var(--sub);font-size:12px}`);
L.push(`.grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;margin-bottom:14px}.card h2{font-size:15px;margin:0 0 10px}`);
L.push(`.row{display:flex;gap:10px;align-items:center;padding:9px 0;border-bottom:1px dashed var(--line)}.row:last-child{border:0}.tag{background:var(--ac2);color:var(--ac);border-radius:6px;padding:2px 7px;font-size:11px}.muted{color:var(--sub)}input[type=checkbox]{width:17px;height:17px;accent-color:var(--ac)}`);
L.push(`.botnav{display:none;posi`+`tion:fixed;bottom:0;left:0;right:0;background:var(--card);border-top:1px solid var(--line);justify-content:space-around;padding:8px 0;z-index:9}.botnav a{color:var(--sub);font-size:12px;text-decoration:none;padding:4px 8px}.botnav a.on{color:var(--ac);font-weight:700}`);
L.push(`@media(max-width:720px){.side{display:none}.grid{grid-template-columns:1fr}.main{padding:14px}.botnav{display:flex}body{padding-bottom:60px}}`);
L.push(C+`/style>`);
L.push(C+`/head>`);
L.push(C+`body>`);
L.push(C+`div class='app'>`);
L.push(C+`aside class='side'>`+C+`div class='brand'>📚 历史教师工作台`+C+`/div>`+C+`nav class='nav' id='nav'>`+C+`/nav>`+C+`/aside>`);
L.push(C+`main class='main'>`+C+`div class='top'>`+C+`h1 id='title'>首页`+C+`/h1>`+C+`button class='btn' id='themeBtn'>🌙 夜间`+C+`/button>`+C+`/div>`+C+`div id='view'>`+C+`/div>`+C+`/main>`);
L.push(C+`/div>`);
L.push(C+`nav class='botnav' id='botnav'>`+C+`/nav>`);
L.push(C+`script>`);
L.push(`
var LS='local'+'Storage';
var NAMES=['首页','今日课程','备课中心','作业反馈','教学资源','班级事务','每周复盘'];
var KEYS=['home','course','prep','hw','res','class','review'];
var D=function(){try{return JSON.parse(window[LS].getItem('tw'))}catch(e){return null}}()||{dark:false,cur:'home',courses:[{t:'08:00',n:'九(1)班 历史',b:'第1节'},{t:'10:05',n:'七(3)班 历史',b:'第3节'},{t:'14:30',n:'九(2)班 历史',b:'第6节'}],todos:[{t:'九(2)班单元卷登记成绩',d:false},{t:'备课：九下第12课',d:false},{t:'七(3)班默写批改',d:true}],hw:[{c:'九(1)班',n:42,done:28},{c:'九(2)班',n:40,done:15},{c:'七(3)班',n:45,done:45}],prep:[{t:'九下 第12课 亚非拉民族民主运动',s:'定稿'},{t:'七下 第8课 金与南宋对峙',s:'进行中'}],res:[{t:'九下历史课件包',star:true},{t:'中考历史时间轴速记',star:true},{t:'七年级历史地图集',star:false}]};
function save(){window[LS].setItem('tw',JSON.stringify(D))}
function card(t,c){return '<div class="card"><h2>'+t+'</h2>'+c+'</div>'}
function row(c){return '<div class="row">'+c+'</div>'}
function render(){
document.getElementById('title').textContent=NAMES[KEYS.indexOf(D.cur)];
var h='';
if(D.cur==='home'){
var left=D.courses.length,todo=D.todos.filter(function(x){return !x.d}).length,pend=D.hw.reduce(function(s,x){return s+(x.n-x.done)},0);
h+='<div class="stats"><div class="stat"><b>'+left+'</b><span>今日课程</span></div><div class="stat"><b>'+todo+'</b><span>待办提醒</span></div><div class="stat"><b>'+pend+'</b><span>待批改份数</span></div></div>';
h+=card('今日课程',D.courses.map(function(x){return row('<span class="tag">'+x.t+'</span><span>'+x.n+'</span><span class="muted">'+x.b+'</span>')}).join(''));
h+='<div class="grid">'+card('待办提醒',D.todos.map(function(x,i){return row('<input type="checkbox" data-todo="'+i+'"'+(x.d?' checked':'')+'><span class="'+(x.d?'muted':'')+'">'+x.t+'</span>')}).join(''))+card('待批改作业',D.hw.map(function(x,i){return row('<span>'+x.c+'</span><span class="muted">'+x.done+'/'+x.n+'</span><button class="btn" data-hw="'+i+'">+1</button>')}).join(''))+'</div>';
h+=card('常用资料',D.res.filter(function(x){return x.star}).map(function(x){return row('<span>⭐</span><span>'+x.t+'</span>')}).join(''));
}else if(D.cur==='course'){
h+=card('今日课程（时间轴）',D.courses.map(function(x){return row('<span class="tag">'+x.t+'</span><span>'+x.n+'</span><span class="muted">'+x.b+'</span>')}).join(''));
}else if(D.cur==='prep'){
h+=card('备课中心',D.prep.map(function(x){return row('<span>'+x.t+'</span><span class="tag">'+x.s+'</span>')}).join(''));
}else if(D.cur==='hw'){
h+=card('作业反馈',D.hw.map(function(x,i){return row('<span>'+x.c+'</span><span class="muted">已批 '+x.done+' / '+x.n+'</span><button class="btn" data-hw="'+i+'">标记+1</button>')}).join(''));
}else if(D.cur==='res'){
h+=card('教学资源',D.res.map(function(x){return row('<span>'+(x.star?'⭐':'☆')+'</span><span>'+x.t+'</span>')}).join('')
