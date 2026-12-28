/* Navegación entre secciones, menú móvil, animaciones y cursor */
(function(){
  var pages=["inicio","proyectos","curriculum"];
  var btn=document.querySelector(".menu-btn"), menu=document.getElementById("menu");
  function setMenu(open){
    menu.classList.toggle("open",open);
    btn.setAttribute("aria-expanded",open);
    btn.setAttribute("aria-label",open?"Cerrar menú":"Abrir menú");
  }
  btn.addEventListener("click",function(){setMenu(!menu.classList.contains("open"))});
  menu.addEventListener("click",function(e){if(e.target.closest("a"))setMenu(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape")setMenu(false)});

  // Barra de progreso de lectura
  var bar=document.createElement("div");
  bar.className="progress"; bar.setAttribute("aria-hidden","true");
  document.querySelector(".header").appendChild(bar);
  function progress(){
    var max=document.documentElement.scrollHeight-window.innerHeight;
    bar.style.transform="scaleX("+(max>0?window.scrollY/max:0)+")";
  }

  /* ---------- Movimiento ---------- */
  var root=document.documentElement;
  var moves=!window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var items=[], pending=[], curtain, ready=false;

  if(moves){
    root.classList.add("anim");
    curtain=document.createElement("div");
    curtain.className="curtain"; curtain.setAttribute("aria-hidden","true");
    document.body.appendChild(curtain);
    curtain.addEventListener("animationend",function(){curtain.classList.remove("go")});

    // El manifiesto entra palabra a palabra
    var claim=document.querySelector(".statement p");
    claim.innerHTML=claim.textContent.split(" ").map(function(w){return '<span class="w">'+w+"</span>"}).join(" ");

    // Qué se anima y cómo: máscara (t), barrido (w), sello (s), tecla (k) o subida
    [
      ["t",".hero h1 .pre, .hero h1 .word, .giant:not(.ghost), .h2, .nx-title, .nx-sub, .rd-sub, .pj-head h3, .big, .band h2, .contact .shout, .cv-role"],
      ["w",".hero .photo, .how .photo, .hx-media, .pj-browser, .pj-phone, .rd-result"],
      ["s",".note, .nx-pill, .pj-tag, .rd-tag, .pj-num"],
      ["k",".key"],
      ["",".hello, .word.ghost, .hero .lead, .hero .ctas, .cv-bio, .cv-bio2, .statement .w, .three > div, .sec-link, .hx-mig, .hx-p, .hx-more, .rows li, .how .intro, .steps li, .mail, .foot, .pj-hero p, .nx-lead, .nx-mig, .nx-facts > div, .nx-item, .nx-foot, .rd-lead, .rd-steps li, .rd-hint, .rd-list li, .rd-cap, .pj-title, .pj-sum, .pj-tech, .pj-meta, .pj-more, .pj-link, .job, .stack .row, .band .btn"]
    ].forEach(function(g){
      document.querySelectorAll(g[1]).forEach(function(el){
        if(el.classList.contains("rv")) return;
        el.classList.add("rv"); if(g[0]) el.classList.add("rv-"+g[0]);
        items.push(el);
      });
    });
    // Los hermanos que aparecen juntos entran escalonados
    items.forEach(function(el){
      var sib=Array.prototype.filter.call(el.parentNode.children,function(c){return c.classList.contains("rv")});
      el.style.setProperty("--d",Math.min(sib.indexOf(el),10)*(el.classList.contains("rv-k")?55:70)+"ms");
    });
  }

  // Las cifras cuentan desde cero
  function count(el){
    var end=el.dataset.n||(el.dataset.n=el.textContent), n=parseInt(end.replace(/\D/g,""),10), t0=performance.now();
    (function step(t){
      var k=Math.min(Math.max((t-t0)/900,0),1);
      el.textContent=k<1?end.replace(/\d+/,Math.round(n*(1-Math.pow(1-k,3)))):end;
      if(k<1) requestAnimationFrame(step);
    })(t0);
  }

  // Se mide la posición a mano: un observador no ve los elementos ocultos con clip-path
  function reveal(){
    if(!pending.length) return;
    var vh=window.innerHeight, atEnd=window.scrollY+vh>=root.scrollHeight-4;
    var line=window.scrollY<vh*.1?vh:vh*.92; // arriba del todo, lo visible entra sin esperar
    var show=pending.filter(function(el){
      var b=el.getBoundingClientRect();
      return b.width>0&&(b.top<line||atEnd);
    });
    if(!show.length) return;
    pending=pending.filter(function(el){return show.indexOf(el)<0});
    show.forEach(function(el){
      el.classList.add("in");
      var c=el.matches(".rd-steps li")?el.querySelector(".rd-n:not([aria-hidden])"):el.matches(".rd-result")?el.querySelector("strong"):null;
      if(c) count(c);
    });
  }

  // Las manos en ASCII se descifran al aparecer (y al pasar el ratón) y se acercan al bajar
  var hands=document.querySelector(".hands"), arts=Array.prototype.map.call(hands.querySelectorAll("pre"),function(el){return {el:el,text:el.textContent}});
  var decoded=false, decoding=false, signs="01<>/{}[]()=+*#$%&;:";
  function decode(){
    if(decoding) return; decoding=true;
    var step=0, steps=16;
    (function tick(){
      step++;
      arts.forEach(function(a){
        a.el.textContent=step<steps?a.text.replace(/\S/g,function(c){return Math.random()<step/steps?c:signs[Math.random()*signs.length|0]}):a.text;
      });
      if(step<steps) setTimeout(tick,65); else decoding=false;
    })();
  }
  if(moves) hands.addEventListener("mouseenter",decode);

  // Al bajar: las fotos y los textos en contorno se desplazan, y la cinta se acelera
  var drift=moves?document.querySelectorAll(".photo, .statement"):[], ghosts=moves?document.querySelectorAll(".ghost"):[];
  var tape=document.querySelector(".ticker-track"), lastY=0, boost=0, queued=false;
  function frame(){
    queued=false; progress();
    if(!moves) return;
    reveal();
    var vh=window.innerHeight, y=window.scrollY;
    drift.forEach(function(el){
      var b=el.getBoundingClientRect(); if(!b.height||b.bottom<0||b.top>vh) return;
      var k=Math.max(-1,Math.min(1,(b.top+b.height/2-vh/2)/vh));
      el.firstElementChild.style.setProperty("--py",(-k*b.height*.065).toFixed(1)+"px");
    });
    var hb=hands.getBoundingClientRect();
    if(hb.height&&hb.top<vh&&hb.bottom>0){
      hands.style.setProperty("--gap-x",(Math.max(0,Math.min(1,(hb.top+hb.height/2-vh/2)/(vh*.6)))*14).toFixed(2));
      if(!decoded&&hb.top<vh*.8){ decoded=true; decode(); }
    }
    ghosts.forEach(function(el){ if(el.offsetParent) el.style.setProperty("--px",(-Math.min(y,vh)*.18).toFixed(1)+"px"); });
    boost=Math.min(Math.abs(y-lastY)/12,5); lastY=y; speed();
  }
  function speed(){
    var a=tape.getAnimations&&tape.getAnimations()[0]; if(!a) return;
    a.playbackRate=1+boost;
    clearTimeout(speed.t); if(boost>0) speed.t=setTimeout(function(){boost=0;speed()},180);
  }
  function onScroll(){ if(!queued){queued=true;requestAnimationFrame(frame);} }

  function route(){
    var h=(location.hash||"#inicio").slice(1), page=h, target=null;
    if(pages.indexOf(h)<0){
      var el=document.getElementById(h), host=el&&el.closest(".page");
      if(el&&!host) return; // enlace de saltar al contenido: no cambia de página
      page=host?host.id.slice(2):"inicio"; if(host) target=h;
    }
    var next=document.getElementById("p-"+page), changes=!next.classList.contains("active");
    pages.forEach(function(p){document.getElementById("p-"+p).classList.toggle("active",p===page)});
    if(moves&&changes){
      // Cada página vuelve a presentarse al abrirla
      decoded=false;
      pending=items.filter(function(el){return next.contains(el)});
      pending.forEach(function(el){el.classList.remove("in")});
      if(ready){ curtain.classList.remove("go"); void curtain.offsetWidth; curtain.classList.add("go"); }
    }
    ready=true;
    document.querySelectorAll(".nav a[data-page]").forEach(function(a){
      if(a.dataset.page===(target==="contacto"?target:page)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    if(target) requestAnimationFrame(function(){document.getElementById(target).scrollIntoView(changes?{behavior:"instant"}:undefined)});
    else window.scrollTo({top:0,behavior:"instant"});
    onScroll();
  }
  window.addEventListener("hashchange",route);
  window.addEventListener("scroll",onScroll,{passive:true});
  window.addEventListener("resize",onScroll);
  route();
  if(!document.querySelector(".page.active")) document.getElementById("p-inicio").classList.add("active");

  // Cursor personalizado (solo con ratón y sin "reducir movimiento")
  if(window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    var dot=document.createElement("div"), ring=document.createElement("div"), label=document.createElement("span");
    dot.className="cur-dot"; ring.className="cur-ring"; ring.appendChild(label);
    dot.setAttribute("aria-hidden","true"); ring.setAttribute("aria-hidden","true");
    document.body.appendChild(dot); document.body.appendChild(ring);
    document.documentElement.classList.add("has-cursor","cur-hidden");
    var mx=-100,my=-100,rx=-100,ry=-100;
    window.addEventListener("mousemove",function(e){
      mx=e.clientX; my=e.clientY; document.documentElement.classList.remove("cur-hidden");
      dot.style.transform="translate3d("+mx+"px,"+my+"px,0)";
      var t=e.target, lab=t.closest(".pj-view, .pj-phone"), proj=t.closest(".hx, .rows a");
      if(lab){ label.textContent="Scroll"; ring.className="cur-ring is-label"; }
      else if(proj){ label.textContent="Ver"; ring.className="cur-ring is-label"; }
      else if(t.closest(".btn, .pj-link")){ ring.className="cur-ring is-link is-btn"; }
      else if(t.closest("a, button, summary")){ ring.className="cur-ring is-link"; }
      else ring.className="cur-ring";
    },{passive:true});
    document.addEventListener("mouseleave",function(){document.documentElement.classList.add("cur-hidden")});
    window.addEventListener("mousedown",function(){ring.classList.add("is-down")});
    window.addEventListener("mouseup",function(){ring.classList.remove("is-down")});
    (function loop(){
      rx+=(mx-rx)*.18; ry+=(my-ry)*.18;
      ring.style.transform="translate3d("+rx.toFixed(1)+"px,"+ry.toFixed(1)+"px,0)";
      requestAnimationFrame(loop);
    })();
  }
})();
