/* Admin shell shared by every admin page: icons, sidebar, toast, confirm dialog.
   A page sets <body data-page="rezervasiyalar"> and has <aside class="side" id="side"></aside>. */
(function(){
  var S='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
  var I=window.ICON={
    cal:S+'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    menu:S+'<path d="M7 3v8a2 2 0 0 0 2 2v8M7 3v5M11 3v5a4 4 0 0 1-4 4M17 3c-2 2-2 6-2 8h3v10"/></svg>',
    tag:S+'<path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z"/><circle cx="8" cy="8" r="1.6"/></svg>',
    ball:S+'<circle cx="12" cy="12" r="9"/><path d="m12 7 4 3-1.5 5h-5L8 10z"/><path d="M12 3v4M21 10l-5 0M3 10h5M7 20l2.5-5M17 20l-2.5-5"/></svg>',
    img:S+'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg>',
    help:S+'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01"/></svg>',
    pin:S+'<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    gear:S+'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
    users:S+'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/></svg>',
    ext:S+'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    out:S+'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/></svg>',
    phone:S+'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.1 5.1 0 0 0 1.1 2.7 11.7 11.7 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg>',
    check:S+'<path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
    x:S+'<path d="M6 6l12 12M18 6 6 18"/></svg>',
    plus:S+'<path d="M12 5v14M5 12h14"/></svg>',
    search:S+'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    users2:S+'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    clock:S+'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    door:S+'<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18M15 12v.01"/></svg>',
    alert:S+'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/></svg>',
    burger:S+'<path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    chev:S+'<path d="m9 6 6 6-6 6"/></svg>',
    note:S+'<path d="M4 4h16v12H8l-4 4z"/></svg>',
    eye:S+'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeoff:S+'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.1 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
    lock:S+'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    undo:S+'<path d="M9 14 4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/></svg>',
    edit:S+'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/></svg>',
    trash:S+'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>',
    copy:S+'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
    grip:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>',
    more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    upload:S+'<path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
    up:S+'<path d="m6 15 6-6 6 6"/></svg>',
    left:S+'<path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    star:S+'<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/></svg>',
    down:S+'<path d="m6 9 6 6 6-6"/></svg>',
    play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5Z"/></svg>',
    key:S+'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3M14 9l2 2"/></svg>',
    home:S+'<path d="M3 11 12 3l9 8M5 9.5V20h5v-6h4v6h5V9.5"/></svg>',
    globe:S+'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>',
    device:S+'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',
    laptop:S+'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
    link:S+'<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1"/></svg>',
    ig:S+'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/></svg>',
    shield:S+'<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/></svg>',
    layers:S+'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    gamepad:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 6h10a5 5 0 0 1 4.9 6l-.9 4.2a2.5 2.5 0 0 1-4.3 1.1L14.5 15h-5l-2.2 2.3A2.5 2.5 0 0 1 3 16.2L2.1 12A5 5 0 0 1 7 6Zm1 3v2H6v2h2v2h2v-2h2v-2h-2V9H8Zm8.5 1a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z"/></svg>'
  };

  /* pages that exist in the mockup; the rest show as "tezliklə" until they are built */
  var NAV=[
    {grp:"Əsas"},
    {id:"rezervasiyalar",href:"index.html",ic:"cal",t:"Rezervasiyalar",count:true},
    {grp:"Məzmun"},
    {id:"menyu",href:"menyu.html",ic:"menu",t:"Menyu"},
    {id:"kampaniyalar",href:"kampaniyalar.html",ic:"tag",t:"Kampaniyalar"},
    {id:"matclar",href:"matclar.html",ic:"ball",t:"Matçlar"},
    {id:"qalereya",href:"qalereya.html",ic:"img",t:"Qalereya"},
    {id:"faq",href:"faq.html",ic:"help",t:"FAQ"},
    {id:"filiallar",href:"filiallar.html",ic:"pin",t:"Filiallar"},
    {grp:"Sistem"},
    {id:"ayarlar",href:"ayarlar.html",ic:"gear",t:"Ayarlar"},
    {id:"adminler",href:"adminler.html",ic:"users",t:"Adminlər"}
  ];
  var BUILT={rezervasiyalar:1,menyu:1,kampaniyalar:1,matclar:1,qalereya:1,faq:1,filiallar:1,ayarlar:1,adminler:1};

  window.renderSide=function(newCount){
    var page=document.body.dataset.page, side=document.getElementById("side");
    if(!side) return;
    var h='<a class="logo" href="index.html"><img src="../../../assets/brand/logo.svg" alt="Dortmund Game Center"><small>Admin</small></a>';
    NAV.forEach(function(n){
      if(n.grp){ h+='<div class="grp">'+n.grp+'</div>'; return; }
      var on=n.id===page?' on':'';
      if(!BUILT[n.id]) h+='<span class="it dis" title="Bu ekranın maketi növbəti addımda">'+I[n.ic]+n.t+'<span class="soon">tezliklə</span></span>';
      else h+='<a class="it'+on+'" href="'+n.href+'"'+(on?' aria-current="page"':'')+'>'+I[n.ic]+n.t+(n.count&&newCount?'<span class="cnt" id="navCount">'+newCount+'</span>':'')+'</a>';
    });
    h+='<div class="foot2"><a class="it" href="../index.html" target="_blank" rel="noopener">'+I.ext+'Saytı aç</a>'+
       '<div class="me"><a class="who" href="adminler.html?admin=admin1" title="Profilim"><span class="av">A1</span><span><b>Admin 1</b><small>admin1</small></span></a><a href="giris.html" title="Çıxış" aria-label="Çıxış">'+I.out+'</a></div></div>';
    side.innerHTML=h;
  };
  window.setNavCount=function(n){
    var c=document.getElementById("navCount");
    if(!c && n){ renderSide(n); return; }
    if(c){ if(n) c.textContent=n; else c.remove(); }
  };

  /* mobile: burger opens the sidebar */
  document.addEventListener("click",function(e){
    var side=document.getElementById("side"), scrim=document.getElementById("sideScrim");
    if(e.target.closest("[data-burger]")){ side.classList.add("show"); scrim.classList.add("show"); }
    else if(e.target===scrim){ side.classList.remove("show"); scrim.classList.remove("show"); }
  });

  var tt;
  window.toast=function(msg,ms){
    var t=document.getElementById("toast");
    if(!t){ t=document.createElement("div"); t.id="toast"; t.className="toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
    t.innerHTML=I.check+msg; t.classList.add("show"); clearTimeout(tt); tt=setTimeout(function(){t.classList.remove("show")},ms||2600);
  };

  /* confirm dialog: ask(title, text, okLabel, danger) -> Promise<boolean> */
  window.ask=function(title,text,ok,danger){
    return new Promise(function(res){
      var m=document.createElement("div"); m.className="modal"; m.setAttribute("role","dialog"); m.setAttribute("aria-modal","true");
      m.innerHTML='<div class="box"><h3>'+title+'</h3><p>'+text+'</p><div class="acts"><button class="btn btn-ghost sm" data-a="0">Ləğv et</button><button class="btn sm '+(danger?'btn-bad':'btn-primary')+'" data-a="1">'+ok+'</button></div></div>';
      document.body.appendChild(m); m.querySelector('[data-a="1"]').focus();
      function done(v){ m.remove(); document.removeEventListener("keydown",key); res(v); }
      function key(e){ if(e.key==="Escape") done(false); }
      document.addEventListener("keydown",key);
      m.addEventListener("click",function(e){ var b=e.target.closest("[data-a]"); if(b) done(b.dataset.a==="1"); else if(e.target===m) done(false); });
    });
  };


  /* ================= editor helpers shared by content pages ================= */
  /* AZ/RU text field with language tabs (spec: AZ required, RU falls back to AZ) */
  window.langBlock=function(id,label,az,ru,multi,ph){
    var tag=multi?'textarea':'input';
    return '<div class="fl" data-lang="'+id+'"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px"><label class="lbl" for="'+id+'Az">'+label+'</label>'+
      '<div class="lt" role="tablist"><button type="button" class="on" data-lang-t="az">AZ</button><button type="button" data-lang-t="ru">RU'+(ru?'':'<i title="boşdur"></i>')+'</button></div></div>'+
      '<'+tag+' class="in" id="'+id+'Az" placeholder="'+ph+'"'+(multi?'':' value="'+esc(az)+'"')+'>'+(multi?esc(az)+'</textarea>':'')+
      '<'+tag+' class="in" id="'+id+'Ru" lang="ru" hidden placeholder="Rusca — boş qalsa saytda AZ göstərilir"'+(multi?'':' value="'+esc(ru)+'"')+'>'+(multi?esc(ru)+'</textarea>':'')+'</div>';
  };
  document.addEventListener("click",function(e){
    var lt=e.target.closest&&e.target.closest("[data-lang-t]"); if(!lt) return;
    var box=lt.closest("[data-lang]"), id=box.dataset.lang, ru=lt.dataset.langT==="ru";
    box.querySelectorAll("[data-lang-t]").forEach(function(b){b.classList.toggle("on",b===lt)});
    document.getElementById(id+"Az").hidden=ru; document.getElementById(id+"Ru").hidden=!ru; document.getElementById(ru?id+"Ru":id+"Az").focus();
  });
  window.showAz=function(id){ var box=document.querySelector('[data-lang="'+id+'"]'); if(box) box.querySelector('[data-lang-t="az"]').click(); };
  window.val=function(id){var e=document.getElementById(id);return e?e.value.trim():"";};
  window.fieldErr=function(id,msg){var el=document.getElementById(id);el.classList.add("bad");var p=document.createElement("p");p.className="err";p.textContent=msg;(el.closest(".fl")||el.parentNode).appendChild(p);return el;};
  window.clearErrs=function(root){root.querySelectorAll(".err:not([data-keep])").forEach(function(x){x.remove()});root.querySelectorAll(".bad").forEach(function(x){x.classList.remove("bad")});};
  window.firstErr=function(el){ if(!el) return; el.scrollIntoView({block:"center",behavior:"smooth"}); if(el.focus) el.focus({preventScroll:true}); };

  /* toast with a 6-second "Geri al" (undo) button */
  var undoFn=null, ut;
  window.toastUndo=function(msg,fn){
    toast(msg,6000); undoFn=fn; var t=document.getElementById("toast");
    var b=document.createElement("button"); b.textContent="Geri al"; b.style.cssText="margin-left:10px;color:#B0127A;font-weight:800;text-decoration:underline";
    b.onclick=function(){ if(undoFn){var f=undoFn;undoFn=null;f();toast("Geri alındı");} };
    t.appendChild(b); clearTimeout(ut); ut=setTimeout(function(){undoFn=null;},6000);
  };

  /* dialog with several buttons: buttons=[[value,label,class],…]; "cancel" closes. Resolves {a,m} or null */
  window.ask3=function(title,text,buttons){
    return new Promise(function(res){
      var m=document.createElement("div"); m.className="modal"; m.setAttribute("role","dialog"); m.setAttribute("aria-modal","true");
      m.innerHTML='<div class="box"><h3>'+title+'</h3><div style="color:var(--muted);font-size:14px">'+text+'</div><div class="acts three">'+
        buttons.map(function(b){return '<button type="button" class="btn sm '+b[2]+'" data-a="'+b[0]+'">'+b[1]+'</button>'}).join("")+'</div></div>';
      document.body.appendChild(m); (m.querySelectorAll("[data-a]")[1]||m.querySelector("[data-a]")).focus();
      function done(v){m.remove();document.removeEventListener("keydown",key);res(v);}
      function key(e){if(e.key==="Escape")done(null);}
      document.addEventListener("keydown",key);
      m.addEventListener("click",function(e){var b=e.target.closest("[data-a]");if(b)done(b.dataset.a==="cancel"?null:{a:b.dataset.a,m:m});else if(e.target===m)done(null);});
    });
  };

  /* image picker block (id-based: one per page) */
  window.imgBlock=function(title,src,help){
    return '<div class="fgrp"><h4>'+I.img+title+'</h4><div class="drop"><div class="pv" id="fImgPv" style="'+(src?'background-image:url('+src+')':'')+'">'+(src?'':I.img)+'</div>'+
      '<div class="tx"><div class="btns"><label class="btn btn-ghost xs" style="cursor:pointer">'+I.upload+'<span>'+(src?'Dəyiş':'Yüklə')+'</span><input type="file" id="fImg" accept="image/*" hidden></label>'+
      '<button type="button" class="btn btn-ghost xs" id="fImgDel"'+(src?'':' hidden')+'>Sil</button></div>'+help+'</div></div></div>';
  };
  window.pickImage=function(root,onChange){
    root.addEventListener("change",function(e){
      if(e.target.id!=="fImg"||!e.target.files[0]) return;
      var rd=new FileReader(); rd.onload=function(){ var pv=document.getElementById("fImgPv"); pv.style.backgroundImage="url("+rd.result+")"; pv.innerHTML=""; document.getElementById("fImgDel").hidden=false; onChange(rd.result); toast("Şəkil seçildi — yadda saxlayanda yüklənəcək"); };
      rd.readAsDataURL(e.target.files[0]);
    });
    root.addEventListener("click",function(e){
      if(e.target.id!=="fImgDel") return; var pv=document.getElementById("fImgPv"); pv.style.backgroundImage=""; pv.innerHTML=I.img; e.target.hidden=true; onChange(""); EP.markDirty();
    });
  };
  /* branch checkboxes */
  window.branchBlock=function(sel,title){
    return '<div class="fgrp"><h4>'+I.pin+(title||'Hansı filiallarda')+'</h4><div class="brs">'+BRANCHES.map(function(b){return '<label class="ck"><input type="checkbox" name="br" value="'+b.slug+'"'+(sel.indexOf(b.slug)>=0?' checked':'')+'>'+esc(b.name)+'</label>'}).join("")+'</div>'+
      '<p class="err" id="brErr" data-keep hidden>Ən azı bir filial seç.</p></div>';
  };
  window.checkedBranches=function(root){return [].map.call(root.querySelectorAll("input[name=br]:checked"),function(x){return x.value});};

  /* ================= edit/create page ("EP") =================
     A page has  <div class="top" id="topList">…</div><div class="top" id="topEdit" hidden></div>
                 <div id="listView">…</div><div id="editView" hidden></div>
     EP.show({back,crumb,kicker,title,main,side,saveLabel,onAction(name,el),onLeave()})  */
  var EP=window.EP={active:null,dirty:false};
  EP.show=function(o){
    EP.active=o; EP.dirty=false;
    var tl=document.getElementById("topList"), te=document.getElementById("topEdit"), lv=document.getElementById("listView"), ev=document.getElementById("editView");
    var acts=o.acts!=null?o.acts:'<button type="button" class="btn btn-ghost sm" data-a="cancel">Ləğv et</button><button type="button" class="btn btn-primary sm" data-a="save">'+I.check+'<span>'+(o.saveLabel||"Yadda saxla")+'</span></button>';
    var crumbs=o.crumbs||[[o.back,o.crumb]];
    var ch=crumbs.map(function(c){return c[0]?'<a href="'+c[0]+'"'+(c[0]===o.back?' data-back':' data-nav')+'>'+esc(c[1])+'</a>':esc(c[1])}).join(" › ")+(o.kicker?' › '+o.kicker:'');
    te.innerHTML=(o.back?'<a class="iconbtn" href="'+o.back+'" data-back aria-label="Geri">'+I.left+'</a>':'<button class="iconbtn burger" data-burger aria-label="Menyu">'+I.burger+'</button>')+
      '<div class="ttl"><div class="crumb">'+ch+'</div><h1 id="epTitle">'+o.title+'</h1></div><div class="sp"></div>'+
      '<span class="dirty-dot">Yadda saxlanmayıb</span><div class="tacts">'+acts+'</div>';
    ev.innerHTML='<form class="epage" id="epForm" novalidate><div class="emain" id="epMain">'+o.main+'</div><aside class="eside" id="epSide">'+o.side+'</aside></form><div class="savebar"'+(acts?'':' hidden')+'>'+acts+'</div>';
    if(tl) tl.hidden=true; if(lv) lv.hidden=true; te.hidden=false; ev.hidden=false; te.classList.remove("is-dirty");
    if(!o.keepScroll) scrollTo(0,0); document.title=(o.docTitle||o.crumb||o.title)+" — Dortmund Game Center Admin (maket)";
    var f=ev.querySelector("input:not([type=file]):not([type=checkbox]):not([type=radio]),textarea"); if(f&&o.focus!==false) f.focus({preventScroll:true});
  };
  EP.hide=function(){
    EP.active=null; EP.dirty=false;
    document.getElementById("topList").hidden=false; document.getElementById("listView").hidden=false;
    var te=document.getElementById("topEdit"), ev=document.getElementById("editView"); te.hidden=true; ev.hidden=true; te.innerHTML=""; ev.innerHTML="";
  };
  EP.setActs=function(html){ var t=document.querySelector("#topEdit .tacts"), b=document.querySelector("#editView .savebar"); if(t) t.innerHTML=html; if(b){ b.innerHTML=html; b.hidden=!html; } };
  EP.clean=function(){ EP.dirty=false; var te=document.getElementById("topEdit"); if(te) te.classList.remove("is-dirty"); };
  EP.markDirty=function(){ if(!EP.active) return; EP.dirty=true; document.getElementById("topEdit").classList.add("is-dirty"); };
  EP.guard=function(fn){ // run fn now, or after "leave without saving?" when the page has unsaved changes
    if(!EP.dirty){ fn(); return; }
    ask("Dəyişikliklər yadda saxlanmayıb","Çıxsan, bu səhifədə etdiyin dəyişikliklər itəcək.","Saxlamadan çıx",true).then(function(ok){ if(ok){ EP.dirty=false; fn(); } });
  };
  EP.leave=function(){ // back / cancel with unsaved-changes guard
    if(!EP.active) return;
    var go=function(){ var o=EP.active; EP.dirty=false; o.onLeave(); };
    if(!EP.dirty){ go(); return; }
    ask("Dəyişikliklər yadda saxlanmayıb","Çıxsan, bu səhifədə etdiyin dəyişikliklər itəcək.","Saxlamadan çıx",true).then(function(ok){ if(ok) go(); });
  };
  /* fields that save themselves carry data-nodirty and never trigger the "not saved" warning */
  function dirtyFrom(e){ if(EP.active&&e.target.closest("#epForm")&&!e.target.closest("[data-nodirty]")) EP.markDirty(); }
  document.addEventListener("input",dirtyFrom);
  document.addEventListener("change",dirtyFrom);
  document.addEventListener("click",function(e){
    if(!EP.active) return;
    var bk=e.target.closest("[data-back]"); if(bk){ e.preventDefault(); EP.leave(); return; }
    var lk=e.target.closest("a[href]");
    if(lk&&EP.dirty&&!lk.target&&!lk.hasAttribute("data-nav")&&!e.ctrlKey&&!e.metaKey&&lk.getAttribute("href").charAt(0)!=="#"){
      e.preventDefault(); ask("Dəyişikliklər yadda saxlanmayıb","Çıxsan, bu səhifədə etdiyin dəyişikliklər itəcək.","Saxlamadan çıx",true).then(function(ok){ if(ok){ EP.dirty=false; location.href=lk.href; } }); return; }
    var a=e.target.closest("#topEdit [data-a],#editView [data-a]"); if(!a) return;
    e.preventDefault();
    if(a.dataset.a==="cancel") EP.leave(); else EP.active.onAction(a.dataset.a,a);
  });
  document.addEventListener("keydown",function(e){ // Ctrl/Cmd+S saves
    if(EP.active&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="s"){ e.preventDefault(); EP.active.onAction("save"); }
  });
  window.addEventListener("beforeunload",function(e){ if(EP.dirty){ e.preventDefault(); e.returnValue=""; } });

  /* tiny router: pages call route() on load and after go(url); browser back/forward works */
  window.go=function(url){ history.pushState(null,"",url); if(window.route) window.route(); };
  window.addEventListener("popstate",function(){ if(window.route) window.route(); });

  /* "⋯" menu: popMenu(row, [[key,icon,label,"bad"?]|"hr"], onPick) */
  var curPop=null;
  window.popMenu=function(row,items,onPick){
    closePop();
    var p=document.createElement("div"); p.className="pop"; p.setAttribute("role","menu");
    p.innerHTML=items.map(function(x){return x==="hr"?'<hr>':'<button type="button" role="menuitem"'+(x[3]?' class="bad"':'')+' data-m="'+x[0]+'">'+(I[x[1]]||"")+x[2]+'</button>'}).join("");
    row.appendChild(p); curPop=p; p.querySelector("button").focus();
    p.addEventListener("click",function(e){ var b=e.target.closest("[data-m]"); if(!b) return; e.stopPropagation(); closePop(); onPick(b.dataset.m); });
  };
  function closePop(){ if(curPop){ curPop.remove(); curPop=null; } }
  document.addEventListener("click",function(e){ if(curPop&&!e.target.closest(".pop")&&!e.target.closest("[data-pop]")) closePop(); });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape") closePop(); });

  /* drag to reorder: sortable(container, itemSelector, function(fromId,toId,after){…}) — items carry data-id */
  window.sortable=function(box,sel,onDrop){
    var drag=null;
    function pos(el,e){var r=el.getBoundingClientRect(), grid=getComputedStyle(box).display==="grid";
      return grid?(e.clientX<r.left+r.width/2?"before":"after"):(e.clientY<r.top+r.height/2?"before":"after");}
    function clr(){box.querySelectorAll(".drop-before,.drop-after").forEach(function(x){x.classList.remove("drop-before","drop-after")});}
    box.addEventListener("dragstart",function(e){var r=e.target.closest&&e.target.closest(sel);if(!r)return;drag=r.dataset.id;r.classList.add("dragging");e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",drag);});
    box.addEventListener("dragover",function(e){if(!drag)return;var el=e.target.closest(sel);if(!el)return;e.preventDefault();clr();el.classList.add("drop-"+pos(el,e));});
    box.addEventListener("drop",function(e){if(!drag)return;var el=e.target.closest(sel);clr();if(!el)return;e.preventDefault();var d=drag;drag=null;if(d!==el.dataset.id)onDrop(d,el.dataset.id,pos(el,e)==="after");});
    box.addEventListener("dragend",function(){clr();drag=null;box.querySelectorAll(".dragging").forEach(function(x){x.classList.remove("dragging")});});
  };
  window.moveItem=function(arr,from,to,after){ var a=arr.indexOf(from); arr.splice(a,1); arr.splice(arr.indexOf(to)+(after?1:0),0,from); };

  /* several photos with a cover: photosBlock(id,title,list,help) ; getPhotos(id) -> [src…] (first = cover) */
  var PH={};
  window.photosBlock=function(id,title,list,help){
    PH[id]=list.slice();
    return '<div class="fgrp"><h4>'+I.img+title+'</h4><div class="phs" id="'+id+'">'+phsInner(id)+'</div>'+(help?'<p class="hint">'+help+'</p>':'')+'</div>';
  };
  function phsInner(id){
    return PH[id].map(function(src,k){return '<div class="ph1'+(k===0?' cover':'')+'" style="background-image:url('+src+')">'+(k===0?'<span class="cv">Əsas</span>':'<button type="button" class="mk" data-ph-cover="'+k+'" title="Əsas şəkil et" aria-label="Əsas şəkil et">'+I.star+'</button>')+
      '<button type="button" class="rm" data-ph-rm="'+k+'" aria-label="Şəkli sil">'+I.x+'</button></div>'}).join("")+
      '<label class="ph1 add">'+I.plus+'<span>Şəkil əlavə et</span><input type="file" accept="image/*" multiple hidden data-ph-add></label>';
  }
  function phsRender(id){ var b=document.getElementById(id); if(!b) return; b.innerHTML=phsInner(id); b.dispatchEvent(new Event("change",{bubbles:true})); }
  window.getPhotos=function(id){ return (PH[id]||[]).slice(); };
  document.addEventListener("click",function(e){
    var c=e.target.closest("[data-ph-cover]"), r=e.target.closest("[data-ph-rm]"); if(!c&&!r) return;
    var id=(c||r).closest(".phs").id, L=PH[id];
    if(c){ var k=+c.dataset.phCover; L.unshift(L.splice(k,1)[0]); }
    else L.splice(+r.dataset.phRm,1);
    phsRender(id);
  });
  document.addEventListener("change",function(e){
    if(!e.target.matches||!e.target.matches("[data-ph-add]")) return;
    var id=e.target.closest(".phs").id, fs=[].slice.call(e.target.files), n=fs.length;
    fs.forEach(function(f){ var rd=new FileReader(); rd.onload=function(){ PH[id].push(rd.result); if(--n===0){ phsRender(id); toast(fs.length+" şəkil əlavə edildi — yadda saxlayanda yüklənəcək"); } }; rd.readAsDataURL(f); });
  });

  /* Azerbaijani date helpers */
  var MON=["yanvar","fevral","mart","aprel","may","iyun","iyul","avqust","sentyabr","oktyabr","noyabr","dekabr"];
  var WD=["Bazar","Bazar ertəsi","Çərşənbə axşamı","Çərşənbə","Cümə axşamı","Cümə","Şənbə"];
  function day0(t){var d=new Date(t);d.setHours(0,0,0,0);return d.getTime();}
  window.AZD={
    MON:MON, WD:WD, day0:day0,
    hm:function(t){var d=new Date(t);return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0");},
    rel:function(t){var diff=Math.round((day0(t)-day0(Date.now()))/864e5);
      return diff===0?"Bu gün":diff===1?"Sabah":diff===-1?"Dünən":new Date(t).getDate()+" "+MON[new Date(t).getMonth()];},
    dayHead:function(t){ // group header: "Bu gün / Sabah / Dünən" or the weekday, plus the date
      var d=new Date(t), diff=Math.round((day0(t)-day0(Date.now()))/864e5), s=d.getDate()+" "+MON[d.getMonth()];
      var h=diff===0?"Bu gün":diff===1?"Sabah":diff===-1?"Dünən":null;
      return h?{h:h,s:s+", "+WD[d.getDay()]}:{h:WD[d.getDay()],s:s};
    },
    long:function(t){var d=new Date(t);return d.getDate()+" "+MON[d.getMonth()]+", "+WD[d.getDay()];},
    ago:function(t){var m=Math.max(1,Math.round((Date.now()-t)/6e4));
      return m<60?m+" dəq əvvəl":m<1440?Math.round(m/60)+" saat əvvəl":Math.round(m/1440)+" gün əvvəl";}
  };
  window.esc=function(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]});};
})();
