/* Hero background video: muted, looping, never blocks the page.
   - Poster shows first; the file is loaded only by JS (no-JS = poster).
   - Skipped for "reduce motion" and data-saver users (poster stays).
   - Pause/play button (WCAG 2.2.2) and auto-pause while the hero is off-screen. */
(function(){
  var v=document.getElementById("heroVideo"), b=document.getElementById("heroToggle");
  if(!v) return;
  var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  var save=navigator.connection&&navigator.connection.saveData;
  var userPaused=false;
  function setBtn(p){ if(!b) return; b.classList.toggle("paused",p); b.setAttribute("aria-label",p?"Videonu oynat":"Videonu dayandır"); }
  if(reduce||save){ if(b) b.hidden=true; return; }
  v.src=v.dataset.src; v.muted=true;
  var p=v.play(); if(p&&p.catch) p.catch(function(){ setBtn(true); userPaused=true; });
  setBtn(false);
  if(b) b.addEventListener("click",function(){
    if(v.paused){ v.play(); userPaused=false; setBtn(false); } else { v.pause(); userPaused=true; setBtn(true); }
  });
  if("IntersectionObserver" in window) new IntersectionObserver(function(e){
    if(userPaused) return; e[0].isIntersecting? v.play().catch(function(){}) : v.pause();
  }).observe(v);
})();
