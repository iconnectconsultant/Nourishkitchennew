/* Nourish Kitchen — enhanced interactions (single dark theme + mobile pro)
   Includes:
   - mobile nav drawer
   - active nav highlight
   - reveal-on-scroll
   - smooth anchor scrolling
   - subtle parallax glow (mouse only)
   - tilt interaction (mouse only)
   - animated counters
   - scroll progress bar
   - magnetic hover on buttons (mouse only)
   - cursor glow (mouse only)
   - toast helper
*/
(function(){
  const root = document.documentElement;
  const isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0);

  function toast(msg){
    let el = document.querySelector(".toast");
    if(!el){
      el = document.createElement("div");
      el.className = "toast";
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("show");
    window.clearTimeout(el._t);
    el._t = window.setTimeout(()=> el.classList.remove("show"), 2400);
  }

  function initNavActive(){
    const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".navlinks a, .navpanel-links a").forEach(a=>{
      const href = (a.getAttribute("href") || "").toLowerCase();
      if(href === path) a.classList.add("active");
    });
  }

  function initReveal(){
    const items = document.querySelectorAll(".reveal");
    if(!("IntersectionObserver" in window) || items.length === 0){
      items.forEach(x=>x.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries)=>{
      for(const e of entries){
        if(e.isIntersecting){
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.14 });
    items.forEach(x=> io.observe(x));
  }

  function smoothAnchors(){
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener("click", (e)=>{
        const id = a.getAttribute("href");
        const el = id && document.querySelector(id);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:"smooth", block:"start"});
        }
      });
    });
  }

  function parallaxGlow(){
    const bg = document.querySelector(".bg-hero");
    if(!bg || isTouch) return;

    let targetX = 0, targetY = 0, x = 0, y = 0;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function onMove(e){
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const px = (e.clientX / w) - 0.5;
      const py = (e.clientY / h) - 0.5;
      targetX = px * 10;
      targetY = py * 10;
    }

    function tick(){
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      bg.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(tick);
    }

    if(!reduce){
      window.addEventListener("mousemove", onMove, { passive:true });
      requestAnimationFrame(tick);
    }
  }

  function tiltCards(){
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce || isTouch) return;

    const items = document.querySelectorAll(".card, .media, .feature, .offer");
    items.forEach(el=>{
      el.style.transformStyle = "preserve-3d";
      el.addEventListener("mousemove", (e)=>{
        const r = el.getBoundingClientRect();
        const mx = e.clientX - r.left;
        const my = e.clientY - r.top;
        const rx = ((my / r.height) - 0.5) * -8;
        const ry = ((mx / r.width) - 0.5) * 10;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-1px)`;
      });
      el.addEventListener("mouseleave", ()=>{
        el.style.transform = "";
      });
    });
  }

  function animateCount(el, to, dur=900){
    const start = performance.now();
    const from = 0;
    const decimals = (String(to).includes(".")) ? 1 : 0;
    function step(now){
      const t = Math.min(1, (now - start)/dur);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = from + (to - from) * eased;
      el.textContent = val.toFixed(decimals);
      if(t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function counters(){
    document.querySelectorAll("[data-count]").forEach(el=>{
      const to = Number(el.getAttribute("data-count") || "0");
      if(!isNaN(to)) animateCount(el, to);
    });
  }

  function wireCopy(){
    document.querySelectorAll("[data-copy]").forEach(btn=>{
      btn.addEventListener("click", async ()=>{
        const text = btn.getAttribute("data-copy");
        try{
          await navigator.clipboard.writeText(text);
          toast("Copied ✓");
        }catch{
          toast("Copy not supported");
        }
      });
    });
  }

  function progressBar(){
    let bar = document.querySelector("[data-progress]");
    if(!bar){
      bar = document.createElement("div");
      bar.setAttribute("data-progress","");
      bar.style.position = "fixed";
      bar.style.left = "0";
      bar.style.top = "0";
      bar.style.height = "3px";
      bar.style.width = "0%";
      bar.style.zIndex = "200";
      bar.style.background = "linear-gradient(90deg, rgba(241,221,154,.0), rgba(241,221,154,.95), rgba(10,163,154,.85))";
      bar.style.boxShadow = "0 10px 30px rgba(241,221,154,.22)";
      document.body.appendChild(bar);
    }
    function onScroll(){
      const h = document.documentElement;
      const max = (h.scrollHeight - h.clientHeight) || 1;
      const p = (h.scrollTop / max) * 100;
      bar.style.width = `${Math.min(100, Math.max(0, p))}%`;
    }
    window.addEventListener("scroll", onScroll, { passive:true });
    onScroll();
  }

  function cursorGlow(){
    if(isTouch) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce) return;

    const glow = document.createElement("div");
    glow.style.position = "fixed";
    glow.style.left = "0";
    glow.style.top = "0";
    glow.style.width = "220px";
    glow.style.height = "220px";
    glow.style.borderRadius = "999px";
    glow.style.pointerEvents = "none";
    glow.style.zIndex = "0";
    glow.style.filter = "blur(28px)";
    glow.style.opacity = "0.35";
    glow.style.background = "radial-gradient(circle at 30% 30%, rgba(10,163,154,.55), rgba(241,221,154,.28), transparent 62%)";
    document.body.appendChild(glow);

    let x=0,y=0,tx=0,ty=0;
    window.addEventListener("mousemove",(e)=>{
      tx = e.clientX - 110;
      ty = e.clientY - 110;
    }, { passive:true });

    function tick(){
      x += (tx - x)*0.12;
      y += (ty - y)*0.12;
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function magneticButtons(){
    if(isTouch) return;
    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if(reduce) return;

    const btns = document.querySelectorAll(".btn");
    btns.forEach(b=>{
      b.addEventListener("mousemove",(e)=>{
        const r = b.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width/2);
        const my = e.clientY - (r.top + r.height/2);
        b.style.transform = `translate(${mx*0.08}px, ${my*0.08}px)`;
      });
      b.addEventListener("mouseleave", ()=> b.style.transform = "");
    });
  }

  function navDrawer(){
    const drawer = document.querySelector("[data-nav-drawer]");
    const openBtn = document.querySelector("[data-nav-toggle]");
    const closeBtns = document.querySelectorAll("[data-nav-close]");
    if(!drawer || !openBtn) return;

    function open(){
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";
    }
    function close(){
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden","true");
      document.body.style.overflow = "";
    }

    openBtn.addEventListener("click", open);
    closeBtns.forEach(b=> b.addEventListener("click", close));
    drawer.addEventListener("click", (e)=>{
      const t = e.target;
      if(t && t.matches && t.matches(".navbackdrop")) close();
    });
    window.addEventListener("keydown", (e)=>{
      if(e.key === "Escape") close();
    });
  }

  window.NK = { toast };

  document.addEventListener("DOMContentLoaded", ()=>{
    // Force single theme (dark)
    root.removeAttribute("data-theme");

    initNavActive();
    initReveal();
    smoothAnchors();
    navDrawer();
    counters();
    wireCopy();

    progressBar();
    parallaxGlow();
    tiltCards();
    magneticButtons();
    cursorGlow();
  });
})();
