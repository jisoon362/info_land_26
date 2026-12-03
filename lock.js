/* 게임 잠금: 선생님 갤러리에서 잠근 게임이면 화면을 덮는다.
   게임 페이지 맨 아래에 <script src="../../lock.js" data-game="번호"></script> 로 넣는다.
   서버에 연결되지 않으면 잠그지 않는다 (수업이 멈추지 않게). 15초마다 다시 확인해서 풀리면 저절로 열린다. */
(function(){
  "use strict";
  var me=document.currentScript,g=+(me&&me.getAttribute("data-game")),base=(me&&me.src||"").replace(/lock\.js.*$/,"");
  if(!g)return;
  var cover=null;
  function show(on){
    if(on&&!cover){
      cover=document.createElement("div");cover.setAttribute("role","alertdialog");cover.setAttribute("aria-label","게임 잠김");
      cover.style.cssText="position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:20px;background:var(--bg,#fff);color:var(--ink,#0f172a);text-align:center;font-family:inherit";
      cover.innerHTML='<div style="display:flex;flex-direction:column;gap:14px;align-items:center;max-width:420px">'+
        '<div style="font-size:72px;line-height:1">🔒</div>'+
        '<h2 style="margin:0;font-size:26px;font-weight:800">지금은 이 게임이 잠겨 있어요</h2>'+
        '<p style="margin:0;font-size:17px;color:var(--dim,#64748b)">선생님이 잠금을 풀면 이 화면이 저절로 열려요.</p>'+
        '<a href="'+base+'" style="margin-top:6px;padding:10px 18px;border-radius:999px;border:1px solid var(--line,#e2e5ea);color:inherit;text-decoration:none;font-weight:600">← 홈으로</a></div>';
      document.body.appendChild(cover);
    }else if(!on&&cover){cover.remove();cover=null}
  }
  function check(){
    var u=window.SHEET_URL;if(!u)return;
    fetch(u+"?view=locks&_="+Date.now(),{redirect:"follow"}).then(function(r){return r.json()}).then(function(j){
      if(j&&j.ok&&j.locks instanceof Array)show(j.locks.indexOf(g)>=0);
    }).catch(function(){});
  }
  function begin(){check();setInterval(function(){if(!document.hidden)check()},15000);document.addEventListener("visibilitychange",function(){if(!document.hidden)check()})}
  if(window.SHEET_URL!==undefined)begin();
  else{var s=document.createElement("script");s.src=base+"config.js?t="+Date.now();s.onload=begin;document.head.appendChild(s)}
})();
