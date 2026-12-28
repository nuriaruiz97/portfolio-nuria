/* Navegación entre secciones, menú móvil y barra de progreso */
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

  function route(){
    var h=(location.hash||"#inicio").slice(1), page=h, target=null;
    if(pages.indexOf(h)<0){
      var el=document.getElementById(h), host=el&&el.closest(".page");
      if(el&&!host) return; // enlace de saltar al contenido: no cambia de página
      page=host?host.id.slice(2):"inicio"; if(host) target=h;
    }
    pages.forEach(function(p){document.getElementById("p-"+p).classList.toggle("active",p===page)});
    document.querySelectorAll(".nav a[data-page]").forEach(function(a){
      if(a.dataset.page===(target==="contacto"?target:page)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
    if(target) requestAnimationFrame(function(){document.getElementById(target).scrollIntoView()});
    else window.scrollTo({top:0,behavior:"instant"});
    progress();
  }
  window.addEventListener("hashchange",route);
  window.addEventListener("scroll",progress,{passive:true});
  window.addEventListener("resize",progress);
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
