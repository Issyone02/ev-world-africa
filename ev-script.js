"use strict";
/* ---- EV World Supabase Config ---- */
const EV_CONFIG = {
  supabaseUrl: "https://xxshwafgckjmhnlvanal.supabase.co",
  supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4c2h3YWZnY2tqbWhubHZhbmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzMwNzYsImV4cCI6MjExMzU0OTA3Nn0.AYJ1QAjFD2Xepd_qS_txrYnZ5tHWIdu3lBHrmP7lbiQ"
};

const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc=s=>String(s ?? "").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* Dropdowns: hover on desktop (CSS), click/tap everywhere (JS) */
$$(".dbtn").forEach(b=>b.addEventListener("click",e=>{
  e.stopPropagation();
  const li=b.parentElement, open=li.classList.toggle("open");
  b.setAttribute("aria-expanded",String(open));
}));
document.addEventListener("click",e=>{
  if(!e.target.closest(".li-dd")) $$(".li-dd.open").forEach(li=>{li.classList.remove("open");$(".dbtn",li).setAttribute("aria-expanded","false");});
  const wp=$("#waPanel");
  if(wp && !e.target.closest(".wa")) wp.classList.remove("open");
});
document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".li-dd.open").forEach(li=>li.classList.remove("open"));});

/* ---- Robust Mobile Navigation ---- */
const hd = document.getElementById('hd');
const mb = document.getElementById('mb');

// 1. Toggle Main Menu
if (mb) {
  mb.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = hd.classList.toggle('m-open');
    mb.setAttribute('aria-expanded', isOpen);
  });
}

// 2. Toggle Dropdowns (About Us & Services)
document.addEventListener('click', (e) => {
  // Check if clicked element is a dropdown button
  const btn = e.target.closest('.dbtn');
  if (!btn) return;
  
  e.preventDefault();
  e.stopPropagation();
  
  const li = btn.closest('.li-dd');
  if (!li) return;
  
  const isOpen = li.classList.contains('open');
  
  // Close ALL other dropdowns first (accordion style)
  document.querySelectorAll('.li-dd.open').forEach(openLi => {
    if (openLi !== li) {
      openLi.classList.remove('open');
      const otherBtn = openLi.querySelector('.dbtn');
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    }
  });
  
  // Toggle current
  li.classList.toggle('open');
  btn.setAttribute('aria-expanded', !isOpen);
});

// 3. CLOSE MENU WHEN A LINK IS CLICKED (Fixes the blocking issue)
document.addEventListener('click', (e) => {
  const link = e.target.closest('.nav a');
  if (!link) return;
  
  // Only act if we are in mobile view (menu is open)
  if (hd.classList.contains('m-open')) {
    hd.classList.remove('m-open');
    if (mb) mb.setAttribute('aria-expanded', 'false');
    
    // Also close any open dropdowns
    document.querySelectorAll('.li-dd.open').forEach(li => {
      li.classList.remove('open');
      const btn = li.querySelector('.dbtn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }
});

// 4. Close menu when clicking outside the header
document.addEventListener('click', (e) => {
  if (!e.target.closest('.hd')) {
    hd.classList.remove('m-open');
    document.querySelectorAll('.li-dd.open').forEach(li => {
      li.classList.remove('open');
      const btn = li.querySelector('.dbtn');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    if (mb) mb.setAttribute('aria-expanded', 'false');
  }
});

/* FAQ accordion */
$$(".faq-q").forEach(q=>q.addEventListener("click",()=>{
  const it=q.parentElement, was=it.classList.contains("open");
  $$(".faq-item.open").forEach(i=>i.classList.remove("open"));
  if(!was) it.classList.add("open");
}));

/* Scroll reveal (io exposed globally so dynamically-created cards can be observed) */
window._io=null;
if(!calm && "IntersectionObserver" in window){
  window._io=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add("in");window._io.unobserve(en.target);}
  }),{threshold:.12});
  $$(".rv, .fly-left, .fly-right, .fly-up, .fu").forEach(el=>window._io.observe(el));
}else $$(".rv,.fu,.fly-left,.fly-right,.fly-up").forEach(el=>el.classList.add("in"));

/* Hero video: pause when hidden / reduced motion; animated fallback if file missing */
const vid=$(".hero-vid");
if(vid){
  const fail=()=>$("#hero").classList.add("no-vid");
  const ok=()=>$("#hero").classList.remove("no-vid");
  vid.addEventListener("error",fail,true);   /* catches <source> load failures too */
  vid.addEventListener("loadeddata",ok);
  if(calm){vid.removeAttribute("autoplay");vid.pause();fail();}
  else{
    setTimeout(()=>{if(vid.readyState===0)fail();},3500);
    document.addEventListener("visibilitychange",()=>document.hidden?vid.pause():vid.play().catch(()=>{}));
  }
}

/* WhatsApp panel (guarded so pages without the widget don't crash the script) */
const waBtn=$("#waBtn");
if(waBtn)waBtn.addEventListener("click",e=>{e.stopPropagation();const wp=$("#waPanel");if(wp)wp.classList.toggle("open");});

/* About picture slider: fade + dots + auto-slide + swipe + tap zones + lightbox */
const ps=$("#pslider");
if(ps){
  const ims=$$("img",ps),dotBox=$(".pdots",ps);
  ims.forEach((_,n)=>dotBox.append(Object.assign(document.createElement("button"),{type:"button",ariaLabel:"Show photo "+(n+1)})));
  const ds=$$("button",dotBox);
  if(!ims.length)dotBox.style.display="none";
  let i=0,t,lbOpen=false;
  const goP=k=>{i=(k+ims.length)%ims.length;ims.forEach((x,n)=>x.classList.toggle("on",n===i));ds.forEach((x,n)=>x.setAttribute("aria-current",String(n===i)));if(lbOpen)showLb(i);};
  const autoP=()=>{clearInterval(t);if(!calm&&ims.length>1)t=setInterval(()=>goP(i+1),5000);};
  ds.forEach((b,n)=>b.addEventListener("click",e=>{e.stopPropagation();goP(n);autoP();}));
  ps.addEventListener("mouseenter",()=>clearInterval(t));
  ps.addEventListener("mouseleave",autoP);

  /* ---- Lightbox (built once, on demand) ---- */
  let lb=null,lbImg=null,lbCnt=null;
  const buildLb=()=>{
    if(lb)return;
    lb=document.createElement("dialog");lb.className="gal-dlg ps-lb";
    lb.innerHTML='<div class="gal-top"><span class="gal-count">1 / 1</span><div class="gal-tools"><button class="gal-close" aria-label="Close">&times;</button></div></div>'+
      '<div class="gal-box"><button class="gal-nav gal-prev" aria-label="Previous photo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg></button><img src="" alt=""><button class="gal-nav gal-next" aria-label="Next photo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg></button></div>';
    document.body.append(lb);
    lbImg=lb.querySelector(".gal-box img");lbCnt=lb.querySelector(".gal-count");
    lb.querySelector(".gal-close").addEventListener("click",()=>lb.close());
    lb.querySelector(".gal-prev").addEventListener("click",e=>{e.stopPropagation();goP(i-1);});
    lb.querySelector(".gal-next").addEventListener("click",e=>{e.stopPropagation();goP(i+1);});
    lb.addEventListener("click",e=>{if(e.target===lb)lb.close();});
    lb.addEventListener("close",()=>{lbOpen=false;autoP();});
    document.addEventListener("keydown",e=>{if(!lb.open)return;if(e.key==="ArrowRight")goP(i+1);if(e.key==="ArrowLeft")goP(i-1);});
  };
  const showLb=k=>{if(!lb||!ims[k])return;lbImg.src=ims[k].src;lbImg.alt=ims[k].alt||"";lbCnt.textContent=(k+1)+" / "+ims.length;};
  const openLb=k=>{buildLb();lbOpen=true;showLb(k);clearInterval(t);if(!lb.open)lb.showModal();};

  /* ---- Visible arrow buttons ---- */
  const mkArrow=dir=>{
    const b=document.createElement("button");b.type="button";b.className="ps-arrow "+(dir<0?"ps-prev":"ps-next");
    b.setAttribute("aria-label",dir<0?"Previous photo":"Next photo");
    b.innerHTML=dir<0?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>'
                     :'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
    b.addEventListener("click",e=>{e.stopPropagation();goP(i+dir);autoP();});
    ps.append(b);
  };
  if(ims.length>1){mkArrow(-1);mkArrow(1);}

  /* ---- Pointer: swipe vs tap zones (left/center/right) ---- */
  let sx=0,sy=0,st=0,moved=false;
  ps.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;st=Date.now();moved=false;clearInterval(t);});
  ps.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8)moved=true;});
  ps.addEventListener("pointerup",e=>{
    if(e.target.closest(".pdots, .ps-arrow")){autoP();return;}   // dots/arrows handle themselves
    const dx=e.clientX-sx,dy=e.clientY-sy,dt=Date.now()-st;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){goP(dx<0?i+1:i-1);autoP();return;}  // swipe
    if(moved||dt>600){autoP();return;}                            // drag / long press → ignore
    const r=ps.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
    if(x<0.28)goP(i-1);            // tap LEFT  → previous
    else if(x>0.72)goP(i+1);       // tap RIGHT → next
    else openLb(i);                // tap CENTER → open lightbox
    autoP();
  });
  ps.addEventListener("pointercancel",()=>autoP());

  goP(0);autoP();
  document.addEventListener("visibilitychange",()=>document.hidden?clearInterval(t):autoP());
}
/* Core Values accordion */
$$(".cv-q").forEach(q=>q.addEventListener("click",()=>{
  const it=q.parentElement,was=it.classList.contains("open");
  $$(".cv-item.open").forEach(x=>x.classList.remove("open"));
  if(!was)it.classList.add("open");
}));

/* ---- Editable content: stats + testimonials ----
   STATS: replace these sample figures with REAL numbers from the CEO before launch.
   TESTIMONIALS: add real client quotes; while the list is empty the section stays hidden. */
const STATS=[
  ["Home Stations",120,"+"],
  ["Commercial Systems",35,"+"],
  ["Public Chargers",50,"+"],
  ["Professionals Trained",300,"+"]
];
/* ["Quote","Name","Role / Company","Logo file"] — logo shows initials medallion until the file exists */
/* ["Quote","Name","Role / Company","Logo file","Star rating 1-5"] */
const TESTIMONIALS=[
  ["We are delighted to have established a business relationship with EV World Africa. Their equipment is not only of high quality but also impressively well-branded, reflecting their commitment to excellence. We look forward to continuing our partnership with EV World Africa and we are excited for the future prospects it holds.","Mr. Ituma CHUKWUEMEKA Enviable","CEO at Enviable Transport Services","assets/logo-enviable.webp",5],
  ["As Fleet Manager at IHS Towers, choosing EV World Africa for our electric vehicle needs was a no-brainer. The process was seamless, and we couldn't be happier with our Brand New Volkswagen ID6, while we also patiently await the delivery of the XPeng vehicles. We did extensive research and came to the knowledge that these are top-rated electric vehicle brands. Highly recommend!","Shola Fatunase","Fleet Manager at IHS Towers","assets/logo-ihs.webp",5],
  ["I can't say enough about EV World Africa. They made my transition to electric mobility seamless. The diverse range of vehicles, charging support, and exceptional service – it's the total package!","Aril Technologies Limited","","assets/logo-aril.webp",5]
];
const stSec=$("#stats");
if(stSec&&STATS.length){
  stSec.hidden=false;
  const box=$(".st-grid",stSec);
  STATS.forEach(([l,n,s])=>{
    const d=document.createElement("div");
    d.innerHTML=`<p class="st-n" data-n="${n}" data-s="${s||""}">0${s||""}</p><p class="st-l">${l}</p>`;
    box.append(d);
  });
  const run=el=>{
    const target=+el.dataset.n,suf=el.dataset.s||"";
    if(calm){el.textContent=target+suf;return}
    const t0=performance.now(),dur=1400;
    const tick=t=>{const k=Math.min((t-t0)/dur,1);
      el.textContent=Math.round(target*(1-Math.pow(1-k,3)))+suf;
      if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  };
  const io2=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){run(en.target);io2.unobserve(en.target)}
  }),{threshold:.4});
  $$(".st-n",stSec).forEach(el=>io2.observe(el));
}
/* ---- Testimonials carousel: peeking cards, stars, logo+name row, black arrows, auto-slide ---- */
const initialsOf=n=>n.replace(/^(Mr\.?|Mrs\.?|Barr\.?|Dr\.?)\s+/,"").split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const STAR='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"/></svg>';
$$(".ts-sec").forEach(sec=>{
  sec.hidden = false; // Always visible for anchor scrolling
  if(!TESTIMONIALS.length) {
    // Show empty state if no testimonials
    const host = $(".ts-grid", sec);
    if (host) host.innerHTML = '<p style="text-align:center;color:var(--mut);padding:40px;">No testimonials yet.</p>';
    return;
  }
  const lab=$(".lab-c",sec),sh=$(".sh-c",sec);
  // Keep headings visible for better UX
  // if(lab)lab.style.display="none";if(sh)sh.style.display="none";
  const host=$(".ts-grid",sec);
  const head=document.createElement("div");head.className="ts-head";
  head.append(Object.assign(document.createElement("h2"),{textContent:"Testimonials"}));
  const track=document.createElement("div");track.className="ts-track";
  TESTIMONIALS.forEach(([q,n,r,lg,rt])=>{
    const s=document.createElement("div");s.className="ts-slide";
    const c=document.createElement("div");c.className="ts-card";
    const stars=document.createElement("div");stars.className="ts-stars";
    const rating=Math.max(1,Math.min(5,Math.round(rt||5)));
    stars.setAttribute("role","img");stars.setAttribute("aria-label","Rated "+rating+" out of 5");
    stars.innerHTML=STAR.repeat(rating);
    c.append(stars,Object.assign(document.createElement("p"),{textContent:q}));
    const who=document.createElement("div");who.className="ts-who";
    const logo=document.createElement("div");logo.className="ts-logo";
    const med=()=>logo.append(Object.assign(document.createElement("div"),{className:"lg-in",textContent:initialsOf(n)}));
    if(lg){const im=document.createElement("img");im.src=lg;im.alt=n+" logo";im.loading="lazy";
      im.addEventListener("error",()=>{im.remove();med();},{once:true});logo.append(im);}else med();
    const nm=document.createElement("div");
    nm.append(Object.assign(document.createElement("b"),{textContent:n}));
    if(r)nm.append(Object.assign(document.createElement("span"),{textContent:r}));
    who.append(logo,nm);c.append(who);
    s.append(c);track.append(s);
  });
  const win=document.createElement("div");win.className="ts-win";win.append(track);
  const ctrl=document.createElement("div");ctrl.className="ts-ctrl";
  const mk=d=>{const b=document.createElement("button");b.type="button";b.className="ts-btn";
    b.setAttribute("aria-label",d<0?"Previous testimonials":"Next testimonials");
    b.innerHTML=d<0?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>'
                   :'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';return b};
  const prev=mk(-1),next=mk(1);ctrl.append(prev,next);
  const car=document.createElement("div");car.className="ts-car";car.append(win,ctrl);
  host.replaceChildren(head,car);
  let i=0,tm;
  const stepPx=()=>{const s=track.children[0];if(!s)return 0;
    const gap=parseFloat(getComputedStyle(track).columnGap||getComputedStyle(track).gap)||24;
    return s.getBoundingClientRect().width+gap};
  const maxI=()=>Math.max(0,TESTIMONIALS.length-Math.max(1,Math.floor(win.clientWidth/stepPx())));
  const go=k=>{const m=maxI();i=k<0?m:(k>m?0:k);track.style.transform="translateX(-"+(i*stepPx())+"px)"};
  const auto=()=>{clearInterval(tm);if(!calm&&TESTIMONIALS.length>1)tm=setInterval(()=>go(i+1),5000)};
  prev.addEventListener("click",()=>{go(i-1);auto();});
  next.addEventListener("click",()=>{go(i+1);auto();});
  car.addEventListener("mouseenter",()=>clearInterval(tm));
  car.addEventListener("mouseleave",auto);
  addEventListener("resize",()=>go(i));
  document.addEventListener("visibilitychange",()=>document.hidden?clearInterval(tm):auto());
  go(0);auto();
});

/* ---- About gallery: paste image URLs here, one per line; grid + counter update themselves ---- */
const GAL=[
  "https://evworldafrica.com/wp-content/uploads/2025/04/IMG_9481-scaled.jpg",
];
const galGrid=document.querySelector("#gallery .gal-grid");
if(galGrid){
  galGrid.replaceChildren(...GAL.map((src,i)=>{
    const b=document.createElement("button");
    b.type="button";b.className="gal-item";b.setAttribute("aria-label","Open photo "+(i+1));
    b.append(Object.assign(document.createElement("img"),{src,alt:"EV World Africa event photo "+(i+1),loading:"lazy"}));
    return b;
  }));
}
/* ---- Gallery lightbox with counter ---- */
const galDlg=document.querySelector("dialog.gal-dlg");
if(galDlg&&GAL.length){
  const dlgImg=galDlg.querySelector(".gal-box img"),cnt=$("#galCount");
  let gIdx=0;
  const showG=k=>{gIdx=(k+GAL.length)%GAL.length;dlgImg.src=GAL[gIdx];dlgImg.alt="EV World Africa event photo "+(gIdx+1);cnt.textContent=(gIdx+1)+" / "+GAL.length;};
  galGrid.addEventListener("click",e=>{const b=e.target.closest(".gal-item");if(!b)return;showG([...galGrid.children].indexOf(b));galDlg.showModal();});
  galDlg.querySelector(".gal-close").addEventListener("click",()=>galDlg.close());
  galDlg.querySelector(".gal-prev").addEventListener("click",()=>showG(gIdx-1));
  galDlg.querySelector(".gal-next").addEventListener("click",()=>showG(gIdx+1));
  galDlg.addEventListener("click",e=>{if(e.target===galDlg)galDlg.close();});
  document.addEventListener("keydown",e=>{if(!galDlg.open)return;if(e.key==="ArrowRight")showG(gIdx+1);if(e.key==="ArrowLeft")showG(gIdx-1);});
}

/* ---- About page: "What We Do" rendered from this list ---- */
const SVCS=[
  ["Fleet Electrification",["Transitioning diesel/petrol fleets to electric vehicles (EVs) through advisory service.","Customised electrification plans to meet operational needs","Full Evaluation of fleet."]],
  ["Charging Infrastructure Development:",["Planning and installing AC and DC fast-charging stations.","AMP – Charging stations, sales, EPC","Charging Infrastructure planning.","Supply and installation of Home/offices charging solutions."]],
  ["Technical Consultancy - 360 E-Mobility Consulting",["Feasibility studies and technical due diligence for EV projects.","Commercial viability assessments for EV ecosystem assets."]],
  ["Training and Capacity Building",["Equipping drivers, technicians, and fleet operators with the skills needed to manage and maintain EVs.","Driver training."]],
  ["Electric Vehicle Learning Centre",["Basic EV fundamental.","Advance EV diagnostic and Repairs.","EV designs.","EV system Engineering."]],
  ["EV 101 - Charging Minds",["Youth Mentoring programme.","Workshop for kids.","Summer camps and after school programme."]]
];
const svAb=$("#svcs-about");
if(svAb)SVCS.forEach(([t,list])=>{
  const d=document.createElement("div");d.className="svc";
  d.append(Object.assign(document.createElement("h3"),{textContent:t}));
  const ul=document.createElement("ul");
  list.forEach(x=>ul.append(Object.assign(document.createElement("li"),{textContent:x})));
  d.append(ul);svAb.append(d);
});

/* ---- Milestone Report viewer: paste the live PDF URL into REPORT_PDF to embed the
   native browser viewer (view + download). Left empty, it shows the page images below. ---- */
const REPORT_PDF="assets/EV-World-Africa-Milestone-Report-2025_.pdf";
const REPORT_PAGES=[
  "https://evworldafrica.com/wp-content/uploads/2025/04/EV-World-Africa-Milestone-Report-2025_compressed_page-0001-725x1024.jpg"
  /* add page-0002, page-0003... here if the test URL worked */
];
const rp=$("#repPages");
if(rp){
  if(REPORT_PDF){
    const f=document.createElement("iframe");
    f.src=REPORT_PDF;f.className="rep-pdf";f.title="EV World Africa Milestone Report 2025";
    rp.replaceChildren(f);
    const dl=$("#repDl");if(dl){dl.href=REPORT_PDF;dl.removeAttribute("download");}
  }else{
    rp.replaceChildren(...REPORT_PAGES.map((src,i)=>{
      const im=document.createElement("img");
      im.src=src;im.alt="Milestone Report 2025, page "+(i+1);
      im.loading=i?"lazy":"eager";
      im.addEventListener("error",()=>im.remove(),{once:true});
      return im;
    }));
  }
}

/* ---- Stagger footer animations so they rise one after another ---- */
$$(".ct-grid, .ft .wrap").forEach(container => {
  [...container.children].forEach((child, index) => {
    child.style.transitionDelay = (index * 0.25) + 's'; // 250ms delay between each item
  });
});

/* ---- Number the items inside every .fu section so they rise one after the other ---- */
$$(".fu").forEach(sec=>{
  $$(":is(h1,h2,h3,h4,p,li,.btn,.svc-img,.rd-card,.fitem,.qcard)",sec)
    .forEach((el,i)=>el.style.setProperty("--i",Math.min(i,13)));
});

/* Services page: auto-attach a card icon to each text block (matches live hover cards) */
const SVC_IC={
  fleet:'<path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>',
  charge:'<path d="M14.47 15.45l1.47-2.45h-2.42l.95-4.75-3.9 6.3h2.42l-.96 4.85 4.36-6.3h-2.42zM19 7h-2V3H7v4H5c-1.1 0-2 .9-2 2v13h9V11h6V9c0-1.1-.9-2-2-2zM9 5h6v2H9V5zm11 17h4v-9h-2v7h-2v2z"/>',
  consult:'<circle cx="8" cy="7" r="3"/><path d="M2.5 20a5.5 5.5 0 0 1 11 0"/><circle cx="16" cy="6.5" r="2.4"/><path d="M13.5 11.5a4.2 4.2 0 0 1 6 3.7V20"/><circle cx="19" cy="16.5" r="1.4"/>',
  train:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  academy:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
  ev101:'<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7z"/>',
  rnd:'<path d="M9 3h6M10 3v6L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9V3"/><path d="M7 15h10"/>'
};
const svcPick=t=>/Fleet/i.test(t)?"fleet":/Charging/i.test(t)?"charge":
  /360|Consult/i.test(t)?"consult":/Training|Workforce/i.test(t)?"train":
  /EV 101/i.test(t)?"ev101":/Learning|Academy/i.test(t)?"academy":"rnd";
$$(".svc-detail").forEach(sec=>{
  const txt=[...sec.children].find(c=>!c.classList.contains("svc-img"));
  if(!txt||txt.querySelector(".si"))return;
  const key=svcPick((txt.querySelector("h2,h3")||{}).textContent||"");
  const s=document.createElement("div");s.className="si";
  s.innerHTML='<svg width="46" height="46" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+(SVC_IC[key]||SVC_IC.rnd)+'</svg>';
  txt.prepend(s);
});

/* ---- Blog CMS: 8 real articles from evworldafrica.com/blog ---- */
const BLOG_SEED = [
  /* 1. Bus Story */
  { title: "Driving the Future Quietly: The Electric Bus Story at Abba's Heart Montessori School",
    category: "Fleet & Mobility", date: "March 10, 2026", cover: "assets/blog-bus.webp",
    excerpt: "How one Lagos school became the first in Nigeria to run a complete electric fleet of school buses — and what it taught everyone who watched.",
    content: `<p>Every morning at Abba's Heart Montessori School, something powerful happens long before the first lesson begins.</p>
<p>Parents pull up to the gate and hand over what matters most to them — their children. There is trust in that exchange. Trust in the teachers. Trust in the system. And importantly, trust in how those children arrive and how they return home.</p>
<p>Six months ago, that daily routine began to sound very different.</p>
<p>Or rather, much quieter.</p>
<p>Abba's Heart Montessori School made a bold and historic decision to fully implement electric buses across its transport system, becoming the first school in Nigeria to run a complete electric fleet of school buses. In a country where conversations around electric vehicles in Nigeria and sustainable transport are still developing, the school took a decisive step toward the future of e-mobility.</p>
<p>It wasn't a decision driven by trend or spectacle. It was rooted in something deeper — responsibility.</p>
<p>The leadership of the school began asking thoughtful questions about the kind of future they were preparing their students for. If the classroom encourages innovation, environmental awareness, and forward thinking, shouldn't the school's operations reflect those same values? Transportation, after all, is one of the most visible extensions of a school's culture.</p>
<p>That question opened the door to fleet electrification.</p>
<p>The journey began with careful consultation alongside EV World Africa, whose advisory team worked closely with the school to understand its routes, daily mileage, operational flow, and long-term vision. This wasn't about swapping diesel for batteries overnight. It was about clarity — ensuring that the transition to electric vehicles would be sustainable, reliable, and practical within the realities of electric mobility in Lagos.</p>
<p>After thoughtful evaluation, the e-buses were acquired through Electric Mobility Centre. But the school understood something important: e-mobility is not just about vehicles. It is about the ecosystem that supports them.</p>
<p>A strong charging infrastructure was essential.</p>
<p>To support daily operations, EV charging infrastructure was deployed by AMP Charging Station. Dedicated charging stations were installed to ensure the buses could charge efficiently between routes and remain ready for the next school day. Reliable EV charging meant drivers no longer needed to think about fuel stops; instead, the buses followed a predictable charging routine that fit naturally into the school's schedule.</p>
<p>Energy was another key piece of the puzzle.</p>
<p>To reinforce its sustainability goals, the school integrated solar energy into its power strategy through Renewable Lifestyle Engineering. With support from solar systems and an off-grid energy approach, the charging ecosystem is partially supported by renewable power. The concept goes beyond simply running electric vehicles — it reflects the broader potential of solar farms and distributed solar energy to support EV charging infrastructure across Nigeria.</p>
<p>The pieces connected.</p>
<p>The electric vehicles, the charging stations, the solar-powered energy source, and the broader operational planning aligned to form a working electric mobility ecosystem inside a school environment.</p>
<p>Then came the first day the buses rolled into the school compound.</p>
<p>Students gathered around with wide-eyed curiosity. Parents watched closely. Drivers adjusted to a new experience behind the wheel.</p>
<p>And then there was the silence.</p>
<p>No heavy ignition. No rumbling engine. No exhaust fumes in the morning air. Just smooth movement as the electric buses in Lagos quietly glided forward.</p>
<p>What might seem like a small difference quickly revealed itself to be meaningful.</p>
<p>Inside the bus, conversations became clearer. The ride felt calmer. The environment felt intentional. For many students, this was their first direct encounter with an electric vehicle, turning their daily commute into a living example of innovation.</p>
<p>Over the past six months of consistent operation, the electric bus fleet has become part of daily life at Abba's Heart.</p>
<p>Drivers speak about the smooth acceleration and the simplicity of driving electric vehicles. Administrators talk about the reliability that comes with structured EV charging rather than unpredictable fuel logistics. Parents see something tangible — proof that the school is preparing students for a world increasingly shaped by clean energy, solar power, and electric mobility.</p>
<p>What makes this story remarkable is not simply that electric buses were introduced.</p>
<p>It is that they were fully implemented, supported by charging infrastructure, strengthened with solar energy, and sustained through thoughtful planning.</p>
<p>They committed to the vehicles. They committed to the charging stations. They committed to the energy system.</p>
<p>And in doing so, they quietly demonstrated what fleet electrification in Nigeria can look like when vision meets execution.</p>
<p>In a country where the transition to electric vehicles in Nigeria is still in its early stages, one school chose to lead by example. Not loudly. Not dramatically. But consistently.</p>
<p>Three electric buses now move through Lagos roads carrying students who represent the next generation. They move without fumes. They move without noise. They move with purpose.</p>
<p>And perhaps that is the most powerful lesson of all.</p>
<p>Abba's Heart Montessori School is not just teaching children about the future of electric mobility and sustainable transportation.</p>
<p><b>It is showing them what it looks like to build it.</b></p>` },

  /* 2. Customs / Importation */
  { title: "Navigating the Green Frontier: Challenges Faced by Stakeholders in Electric Vehicle (2, 3, and 4-Wheeler) Importation via Nigeria Customs Service",
    category: "Policy & Regulation", date: "July 10, 2025", cover: "assets/blog-customs.webp",
    excerpt: "A meticulous examination of the policy ambiguities, valuation disputes and port bottlenecks slowing EV importation into Nigeria — and what must change.",
    content: `<p><b>Executive Summary</b></p>
<p>Nigeria stands at a pivotal juncture in its pursuit of sustainable transportation, driven by ambitious commitments to transition towards electric mobility. Despite a clear national vision for zero-emission vehicles (ZEVs) and a burgeoning local manufacturing presence, the importation of electric vehicles (EVs), encompassing 2, 3, and 4-wheelers, faces significant impediments within the operational framework of the Nigeria Customs Service (NCS).</p>
<p>The analysis reveals a critical disconnect between the government's declared intent to foster EV adoption and the practical realities of import procedures. While Electric Vehicles and their components benefit from Value Added Tax (VAT) exemptions and exclusion from certain "Green Taxes," the absence of clearly defined import duty rates and a transparent application process for existing incentives creates substantial financial uncertainty for importers.</p>
<p>Furthermore, the Vehicle Identification Number (VIN) valuation system, intended to streamline assessments, is widely perceived as arbitrary and inflationary, leading to disproportionately high duties, particularly for more affordable used EVs. Compounding these issues are the systemic inefficiencies and infrastructural deficits at Nigerian ports, which exacerbate delays and increase operational costs, despite ongoing modernization efforts.</p>
<p>These challenges collectively undermine the accessibility and affordability of EVs in Nigeria, hindering the nation's progress toward its ambitious 2040 and 2060 ZEV targets. To unlock Nigeria's potential as a leader in Africa's EV revolution, this report concludes with actionable recommendations including the urgent need for comprehensive, gazetted guidelines for EV import procedures and incentives, a transparent and equitable VIN valuation system, targeted investments in port infrastructure and specialized EV handling capabilities, and enhanced inter-agency collaboration to ensure policy coherence and predictable trade facilitation.</p>
<h3>Introduction: Nigeria's Electric Mobility Vision and Import Landscape</h3>
<p>The global automotive industry is undergoing a profound transformation, with electric vehicles rapidly gaining traction as a cornerstone of sustainable development efforts. This shift is not merely an environmental imperative but also a significant economic opportunity, particularly for emerging markets. Nigeria, as Africa's most populous nation and largest economy, is increasingly positioning itself within this global transition, recognizing the multifaceted benefits of electric mobility. However, the path to widespread EV adoption is fraught with challenges, particularly concerning the critical role of imports and the intricate regulatory environment governed by the Nigeria Customs Service.</p>
<h3>Global and Regional Context of EV Adoption</h3>
<p>The global landscape of electric vehicle adoption demonstrates a clear upward trajectory. In 2024, worldwide electric car sales surpassed 17 million units, accounting for over 20% of all new cars sold. Significantly, emerging and developing economies, including those across Asia, Latin America, and Africa, have experienced a robust surge in EV sales. In 2024, these markets collectively witnessed a year-on-year increase of over 60% in electric car sales, with their market share nearly doubling from 2.5% to 4%.</p>
<p>Within Africa, electric car sales more than doubled to approximately 11,000 units in 2024, signaling a nascent yet promising market.</p>
<h3>Nigeria's Commitment to Zero-Emission Vehicles</h3>
<p>Nigeria formally pledged to achieve 100% zero-emission sales for all new cars and vans by 2040, a commitment underscored by its participation in the Zero Emission Vehicles (ZEV) Declaration at the 2024 International Transport Forum. The country's strategic intent was further outlined in its initial 2050 Auto Policy Agenda, which set ambitious targets for EV penetration: 7.5% by 2025, progressively increasing to 40% by 2050.</p>
<p>Complementing this, the National Action Plan for the Development of Electric Vehicles (EVDP) emphasises local production, with a target of at least 30% domestically produced EVs by 2032. Furthermore, Nigeria's broader Energy Transition Plan (ETP), launched in 2022, sets an overarching goal of achieving net-zero emissions by 2060. Within this plan, EVs are projected to constitute 60% of the total vehicle market (both new and used) by 2050, reaching 100% by 2060.</p>
<p>Despite these ambitious long-term commitments, a noticeable policy redirection under the current administration has prioritized Compressed Natural Gas (CNG)-powered vehicles. This shift has demonstrably slowed EV growth and hindered market development, creating a significant policy inconsistency that erodes investor confidence.</p>
<h3>Current State of EV Adoption in Nigeria</h3>
<p>As of early 2025, Nigeria's electric vehicle fleet remains relatively modest, with approximately 15,000 to 20,000 EVs on its roads. This represents a mere 0.5% to 1% of the total vehicle population, despite being a marked increase from 5,000 EVs five years prior.</p>
<p>Local manufacturers are actively contributing to the nascent EV ecosystem. Companies such as Electric Motor Vehicle Company (EMVC) have introduced electric cars and tricycles, while Innoson Vehicle Manufacturing Company launched its first electric car models in 2024. JET Motor Company has focused on producing electric buses, and Spiro is noted for manufacturing EV bikes.</p>
<h3>The Critical Role of Imports in Meeting Nigeria's EV Demand</h3>
<p>Nigeria faces a significant domestic vehicle production deficit, with an annual demand of 720,000 units far exceeding its local production capacity of only 14,000 units per year. This substantial gap necessitates a heavy reliance on imports, primarily of used vehicles, to satisfy local transportation needs. Consequently, electric vehicles currently in Nigeria are predominantly imported, a factor that contributes significantly to their high market prices.</p>
<h3>Regulatory Framework for Electric Vehicle Importation in Nigeria</h3>
<p>The importation of goods into Nigeria, including electric vehicles, is governed by a complex and evolving regulatory framework overseen primarily by the Nigeria Customs Service (NCS). Key documentation required for customs clearance includes a Bill of Lading, a Commercial Invoice, a Customs Declaration Form (CDF), an Import Permit (where required), a duly completed Form 'M' entry declaration, a packing list, and a Single Goods Declaration. A significant component is the Pre-Arrival Assessment Report (PAAR), a mandatory electronic document that details the imported goods and their value prior to arrival.</p>
<h3>Fiscal Policies and Incentives for EVs</h3>
<p>Nigeria has introduced several fiscal policies aimed at incentivising the adoption of electric vehicles:</p>
<ul>
<li><b>Value Added Tax (VAT) Exemption:</b> Electric Vehicles and parts for their assembly are explicitly exempted from VAT, formalised under the VAT Modification Order 2024 and effective September 1, 2024.</li>
<li><b>Exclusion from Green Tax Surcharge:</b> Electric vehicles are specifically excluded from the Green Tax Surcharge (Import Adjustment Tax) introduced in the Fiscal Policy Measures 2023.</li>
<li><b>Import Duty Rates for EVs:</b> While the EVDP emphasises "reduced import duties," the Nigeria Customs Tariff Book for Cars (2025) does not explicitly list specific import duties for electric vehicles under HS Code 8703.80. This absence creates significant regulatory ambiguity.</li>
<li><b>Comprehensive Import Supervision Scheme (CISS) / FOB Levy:</b> The NCSA 2023 introduced a 4% charge on the Free-on-Board (FOB) value of imports. This charge was temporarily suspended for stakeholder consultations.</li>
<li><b>Other Applicable Taxes:</b> 0.5% ECOWAS Trade Liberalisation Scheme (ETLS) and 7.0% Surcharge (SUR).</li>
</ul>
<h3>Vehicle Age Limit Policy</h3>
<p>As of May 2025, the Nigeria Customs Service rigorously enforces a 10-year age limit on imported vehicles. This policy dictates that only vehicles manufactured in 2015 or newer may be imported without incurring punitive duties. While these motivations are laudable, the policy creates a significant economic barrier for the majority of Nigerian consumers who traditionally rely on more affordable foreign-used vehicles. Given the inherently higher upfront cost of electric vehicles, this age limit policy disproportionately impacts the availability of more affordable used EVs.</p>
<h3>Core Challenges Faced by Stakeholders</h3>
<p><b>1. Policy Ambiguity and Inconsistency</b></p>
<p>A primary challenge stems from the lack of clear and consistently applied policies. While the VAT Modification Order 2024 unequivocally exempts electric vehicles and their parts from VAT, the practical procedure for claiming this exemption remains largely undefined. Neither the Order itself nor its accompanying commentaries provide specific forms or step-by-step guidelines for importers to follow.</p>
<p><b>2. Valuation System Challenges (VIN Valuation)</b></p>
<p>The Vehicle Identification Number (VIN) Valuation system, introduced by the NCS in February 2022, aimed to standardise import duties and eliminate undervaluation. However, this system has been met with fierce opposition from importers and clearing agents, who contend that it has arbitrarily inflated import duties by as much as 300%. Stakeholders accuse Customs of utilising a "fraudulent database" and distorting values, potentially to meet revenue targets.</p>
<p><b>3. Operational Bottlenecks and Delays at Ports</b></p>
<p>Nigeria's maritime sector is characterised by systemic inefficiencies that significantly impede trade facilitation. For electric vehicles, these general port inefficiencies are compounded by specific handling requirements and safety considerations. EVs, particularly those equipped with lithium-ion batteries, demand specialised handling procedures due to the inherent risks associated with these power sources, including thermal runaway, toxic gas emissions, and challenges in fire extinguishing.</p>
<h3>Conclusions and Recommendations</h3>
<p>To align the practical realities of EV importation with Nigeria's ambitious electric mobility goals, the following recommendations are crucial:</p>
<ul>
<li><b>Enhance Policy Clarity and Accessibility:</b> The Federal Ministry of Finance and the NCS must urgently collaborate to issue comprehensive, gazetted guidelines outlining the precise procedures and documentation required for claiming VAT exemptions and any other fiscal incentives for all categories of imported EVs (2, 3, and 4-wheelers).</li>
<li><b>Reform the Vehicle Valuation System:</b> The VIN valuation system must be reviewed and reformed to ensure its transparency, fairness, and alignment with international best practices (e.g. WTO Customs Valuation Agreement).</li>
<li><b>Upgrade Port Infrastructure and Enhance Safety Protocols:</b> The NPA and port concessionaires should prioritise investment in dedicated infrastructure for handling electric vehicles, including specialised charging points, secure storage areas, and appropriate fire suppression systems for lithium-ion batteries.</li>
<li><b>Foster Inter-agency Coordination and Stakeholder Engagement:</b> Create a dedicated inter-agency committee comprising representatives from the NCS, Federal Ministry of Finance, NADDC, NPA, FIRS, and relevant private sector associations.</li>
</ul>
<p>By proactively addressing these challenges through comprehensive policy adjustments, infrastructural investments, and enhanced collaboration, Nigeria can significantly de-risk EV importation, reduce costs, and accelerate the adoption of electric 2, 3, and 4-wheelers.</p>` },

  /* 3. Women in E-Mobility */
  { title: "Policy Brief: Accelerating Women's Participation in E-Mobility in Nigeria: A Policy, Finance, Innovation and Technology Perspective",
    category: "Advocacy", date: "July 9, 2025", cover: "assets/blog-women.webp",
    excerpt: "Based on the EV World Africa International Women's Day Webinar — a data-driven analysis of the barriers women face and the policies that can unlock their participation.",
    content: `<p><b>Abstract</b></p>
<p>The transition to electric mobility (e-mobility) presents significant economic, environmental, and social opportunities for Nigeria. As the country seeks to reduce its dependence on fossil fuels and cut greenhouse gas emissions, e-mobility emerges as a key solution for sustainable transportation. However, despite its potential, women remain significantly underrepresented in this sector due to a combination of financial constraints, policy barriers, and a lack of technical expertise.</p>
<p>This policy brief is based on insights from the EV World Africa International Women's Day Webinar, which convened policymakers, industry leaders, financial experts, and entrepreneurs to explore strategies for increasing women's participation in e-mobility.</p>
<p>Statistical data underscores the urgency of this issue: women constitute only 20% of Nigeria's transport workforce, and less than 10% of African e-mobility businesses are women-led. Furthermore, only 1% of venture capital funding is directed toward women in transport, exacerbating the financial disparity.</p>
<h3>Key Data and Statistics</h3>
<ul>
<li>Women make up only 20% of Nigeria's transport workforce (National Bureau of Statistics, 2024).</li>
<li>Less than 10% of e-mobility businesses in Africa are women-led (Africa E-Mobility Report, 2023).</li>
<li>Only 1% of venture capital funding goes to women in the transport sector (Nigerian Investment Authority, 2024).</li>
<li>95.7% of Nigeria's 11.7 million registered vehicles still rely on fossil fuels (Federal Road Safety Corps, 2024).</li>
<li>By 2030, the e-mobility sector is projected to generate $21 billion in revenue (Nigeria Energy Transition Plan, 2022).</li>
</ul>
<h3>1. Finance & Investment: Addressing Funding Gaps</h3>
<p><b>Key Barriers:</b> Women entrepreneurs in Nigeria face significant challenges in accessing capital. Traditional financial institutions often perceive women-led businesses as higher risk, resulting in limited access to credit, and the absence of tailored financing schemes for women restrict their ability to invest in electric vehicle ownership or fleet operations.</p>
<p><b>Policy Recommendations:</b></p>
<ul>
<li>Introduce Incentives for Women in E-Mobility: Establish tax breaks, grants, and subsidies specifically for women entrepreneurs and drivers entering the e-mobility sector.</li>
<li>Expand Charging and Battery-Swapping Infrastructure: Strengthen public-private partnerships to increase the availability of fast-charging stations and battery-swapping hubs, particularly in underserved areas where women operate.</li>
<li>Develop Training Programs and Skills Certification: Implement nationwide training initiatives that provide women with the necessary skills in EV driving, maintenance, and fleet management.</li>
<li>Promote Women-Friendly Financing Schemes: Encourage microfinance institutions and development banks to provide low-interest loans and flexible payment plans for women purchasing electric vehicles.</li>
<li>Ensure Safe Work Environments for Women: Introduce women-friendly policies in the ride-hailing and transport sectors, including secure parking and charging zones, emergency response systems, and gender-inclusive transport regulations.</li>
<li>Raise Awareness and Break Cultural Stereotypes: Launch advocacy campaigns promoting women's participation in the e-mobility workforce, demonstrating the economic and environmental advantages of inclusive transport systems.</li>
</ul>
<h3>2. 2-, 3-, and 4-Wheelers: Enhancing Women's Access</h3>
<p>Electric 2- and 3-wheelers (bikes and tricycles) represent a more accessible entry point for women into e-mobility, given their lower cost and suitability for urban and peri-urban transport. However, women face unique challenges in accessing and operating these vehicles, including cultural biases and limited financing options tailored to smaller vehicle purchases.</p>
<h3>3. Opportunities for Women: Skills, Entrepreneurship, and Career Growth</h3>
<p><b>Key Barriers:</b> Women constitute only 22% of engineering graduates in Nigeria (Ministry of Education, 2023), limiting their access to technical roles in the e-mobility sector. Women in Nigeria's transport sector often lack mentorship opportunities, making it difficult to transition into leadership roles or establish successful e-mobility enterprises.</p>
<p><b>Policy Recommendations:</b></p>
<ul>
<li>Launch Vocational Training and Certification Programs in collaboration with academic institutions, industry leaders, and government agencies.</li>
<li>Establish Mentorship and Networking Platforms that connect women with experienced professionals, investors, and policymakers.</li>
<li>Encourage Women-Led Startups through Incubation Initiatives providing grants, seed funding, and business development support.</li>
<li>Develop a National E-Mobility Skills Development Program with a 50% Women Quota.</li>
<li>Provide Scholarships and Apprenticeships targeted at women pursuing STEM education and careers in the transport sector.</li>
<li>Mandate Corporate Apprenticeships in E-Mobility Companies for female graduates.</li>
</ul>
<h3>4. Policy & Regulation: Addressing Gender-Inclusive Gaps</h3>
<p>Nigeria's current transport and energy policies lack a gender-responsive framework that supports and encourages women's participation in the e-mobility sector. Without deliberate policy interventions, women continue to face systemic barriers in accessing opportunities, securing funding, and operating within the industry.</p>
<p><b>Policy Recommendations:</b> Introduce Gender-Specific E-Mobility Subsidies and Financing Programs; Enforce Workplace Policies that Ensure Equal Employment Opportunities; Establish a National Framework for Gender-Responsive Transport Policies; Incorporate Gender-Responsive Transport Policies in the National Energy Transition Plan; Create Tax Exemptions and Subsidies for Women-Led E-Mobility Businesses; Mandate Increased Female Workforce Quotas in the Transport Sector.</p>
<h3>5. Industry Association Role: EMPAN's Contributions</h3>
<p>The Electric-Mobility Promoters Association of Nigeria (EMPAN) plays a pivotal role in driving the development of the e-mobility sector in Nigeria. EMPAN has taken proactive steps including advocacy for gender-inclusive policies, capacity-building programs for women, networking and industry engagement, and public awareness campaigns.</p>
<h3>6. Technology: Driving the Adoption of E-Mobility for Women</h3>
<p><b>Key Barriers:</b> Lack of adequate charging infrastructure; high import costs for EV components; range anxiety and battery limitations; limited digital tools for fleet management.</p>
<p><b>Policy Recommendations:</b> Expand Charging and Battery-Swapping Infrastructure; Introduce Incentives for Local Production of EV Batteries and Components; Develop Digital Platforms for Battery and Charging Station Monitoring; Support Women-Led Tech Startups in E-Mobility; Incorporate E-Mobility Technology Training in STEM Education; Encourage Smart Grid Integration and Renewable Energy Solutions.</p>
<h3>Conclusion</h3>
<p>The EV World Africa IWD Webinar provided critical insights into the barriers and opportunities for women in Nigeria's e-mobility sector. While challenges persist in areas such as finance, policy, technology adoption, infrastructure, and workforce participation, the discussions highlighted strategic interventions that can drive greater inclusion and equity.</p>
<p>A multi-stakeholder approach is necessary to create an enabling environment where women can thrive as entrepreneurs, operators, and policymakers in the green mobility transition. Governments, private sector players, financial institutions, industry associations, and civil society organisations must work collaboratively to implement concrete solutions that remove structural barriers and create a gender-equitable e-mobility ecosystem.</p>
<h3>Call to Action</h3>
<p>To close the gender gap in e-mobility, a multi-stakeholder approach is essential. Key actions for stakeholders:</p>
<ul>
<li><b>Government:</b> Implement gender-responsive transport and energy policies.</li>
<li><b>Policymakers:</b> Design and enforce gender-sensitive transport regulations.</li>
<li><b>Financial Institutions:</b> Expand funding access for women in e-mobility.</li>
<li><b>Industry Stakeholders:</b> Provide training, mentorship, and career advancement programs for women.</li>
<li><b>Private Sector:</b> Invest in women-led e-mobility startups and drive inclusive hiring practices.</li>
<li><b>Academia & NGOs:</b> Develop educational curricula focused on women in sustainable transport.</li>
</ul>
<p>By taking these bold and strategic steps, Nigeria can build a sustainable, inclusive, and economically viable e-mobility industry that empowers women, fosters innovation, and accelerates national development.</p>` },

  /* 4. Tailpipe Emissions */
  { title: "Beyond Tailpipe Emissions: The Hidden Carbon Footprint of Electric Vehicles and the Future of Transport",
    category: "Sustainability", date: "July 9, 2025", cover: "assets/blog-tailpipe.webp",
    excerpt: "A comprehensive, data-driven comparison of electric and ICE vehicles — from raw material extraction and battery manufacturing to end-of-life recycling.",
    content: `<p><b>Introduction</b></p>
<p>The global transition to electric mobility represents one of the most significant technological and environmental shifts of the 21st century. With transportation accounting for 24% of global CO₂ emissions (IEA, 2023), electrification is widely regarded as a critical strategy for decarbonization. However, the assertion that electric mobility is entirely "emission-free" requires careful examination.</p>
<p>While EVs eliminate tailpipe emissions — a clear advantage over conventional Internal Combustion Engine (ICE) vehicles — their full environmental impact extends beyond the road. From raw material extraction and battery manufacturing to energy sourcing and end-of-life recycling, each phase of an EV's lifecycle carries its own carbon footprint.</p>
<h3>Key Considerations</h3>
<ul>
<li><b>Battery Production Emissions:</b> Manufacturing a single 75 kWh lithium-ion battery emits 5–7 metric tons of CO₂ (IVL Swedish Environmental Institute, 2022), meaning EVs start with a higher initial carbon debt than ICE vehicles (~2.5–3.5 tons CO₂ for production).</li>
<li><b>Critical Mineral Demand:</b> EV batteries require six times more minerals than conventional cars (IEA, 2023), driving concerns over lithium, cobalt, and nickel supply chains. 70% of cobalt comes from the Democratic Republic of Congo, where mining raises human rights and environmental concerns.</li>
<li><b>Grid Dependency:</b> An EV's emissions are only as clean as its electricity source. In coal-heavy regions (e.g., China, Poland), EVs may reduce emissions by just 30% compared to ICEs, whereas in renewable-rich grids (e.g., Norway, Iceland), the reduction exceeds 80%.</li>
</ul>
<h3>1. Lifecycle Emissions: A Comprehensive Analysis</h3>
<p>Evaluating the true environmental impact of electric and internal combustion engine (ICE) vehicles requires a full lifecycle assessment (LCA), encompassing raw material extraction, manufacturing, operation, and end-of-life disposal. Studies consistently show that while EVs have higher production-phase emissions — primarily due to battery manufacturing — their operational efficiency and lower tailpipe emissions often result in a net emissions advantage over their lifecycle (ICCT, 2021).</p>
<p><b>EV Production: The Battery Challenge</b></p>
<ul>
<li>Producing a 60 kWh lithium-ion battery generates 8–12 metric tons of CO₂, compared to 5–7 metric tons for an equivalent ICE vehicle.</li>
<li>Battery production emissions vary by region. In countries with cleaner energy grids (e.g., Norway, Sweden), EV battery emissions can be 30–50% lower than in coal-dependent regions like China or Poland.</li>
<li>Solid-state batteries (projected for commercialization by 2025–2030) could reduce production emissions by 24–39%.</li>
<li>Sodium-ion batteries (e.g., BYD, CATL) eliminate cobalt dependency and may cut costs by 30–40%.</li>
</ul>
<h3>2. Operational Emissions: A Detailed Comparison</h3>
<p><b>EVs: Zero Tailpipe Emissions, But Grid-Intensity Varies</b></p>
<ul>
<li>EVs eliminate 100% of tailpipe pollutants (NOx, PM2.5, CO), a major improvement over ICE vehicles.</li>
<li>Coal-Dominated Grids (e.g., China, Poland): EVs emit 120–150 g CO₂/km (vs. 170–200 g CO₂/km for ICE vehicles) — only 30–40% cleaner.</li>
<li>Renewable-Rich Grids (e.g., Norway, Sweden): EVs emit &lt;20 g CO₂/km — 80–90% cleaner than ICE equivalents.</li>
<li>Global Average: EVs currently reduce emissions by 50–70% over their lifetime (IEA, 2024).</li>
</ul>
<p><b>ICE Vehicles: Persistent Efficiency and Emissions Challenges</b></p>
<ul>
<li>Only 20–30% of gasoline energy powers the wheels; 70–80% is wasted as heat.</li>
<li>Catalytic converters reduce CO by 90%, NOx by 70%, Hydrocarbons by 85% — but they do NOT reduce CO₂.</li>
<li>After 100,000 miles, catalytic efficiency drops 20–30%, increasing smog-forming emissions.</li>
</ul>
<h3>3. End-of-Life Management: Recycling and Waste Challenges</h3>
<p><b>EV Battery Recycling: Progress and Obstacles</b></p>
<ul>
<li>95% Metal Recovery: Modern hydrometallurgical processes can extract 95% cobalt & nickel, 80–90% lithium.</li>
<li>Closed-Loop Systems: Redwood Materials reclaims enough materials from recycled batteries to produce 1M+ EV battery packs annually by 2025.</li>
<li>EU Battery Regulation (2023) mandates 70% material recovery by 2030.</li>
</ul>
<p><b>ICE Vehicle Disposal: Persistent Waste Streams</b></p>
<ul>
<li>75–90% of steel/aluminum from ICE vehicles is recycled.</li>
<li>40M+ gallons of used motor oil improperly disposed of annually in U.S.</li>
<li>300M+ tires scrapped yearly in U.S.; 10–15% end up in landfills.</li>
</ul>
<h3>4. Lifecycle Emissions: A Head-to-Head Comparison</h3>
<p><b>Internal Combustion Engine (ICE) Vehicles</b></p>
<ul>
<li>Total Emissions (15-year lifespan): 54 metric tons CO₂e (Statista, 2023).</li>
<li>Fuel Combustion (70%): ~38 tons CO₂e.</li>
<li>Manufacturing (20%): ~11 tons CO₂e.</li>
<li>Fuel Production/Transport (10%): ~5 tons CO₂e.</li>
</ul>
<p><b>Electric Vehicles (EVs)</b></p>
<ul>
<li>Total Emissions (15-year lifespan): 25 metric tons CO₂e (Statista, 2023).</li>
<li>Battery Production (40%): ~10 tons CO₂e.</li>
<li>Electricity Generation (30%): ~7.5 tons CO₂e.</li>
<li>Vehicle Manufacturing (30%): ~7.5 tons CO₂e.</li>
</ul>
<p><b>When Do EVs Become Cleaner?</b></p>
<ul>
<li>EU/Renewable Grid: 1–2 years of driving.</li>
<li>U.S. Average Grid: 2–3 years.</li>
<li>Coal-Dependent Grid: 4–5 years (MIT, 2023).</li>
<li>By 2030, EVs in most markets will be 60–80% cleaner than ICE equivalents.</li>
</ul>
<h3>5. The Road Ahead: Navigating the Transition to Sustainable Mobility</h3>
<p><b>Battery Technology Breakthroughs</b></p>
<ul>
<li>Solid-State Batteries (2025–2030): 40% higher energy density, 50% faster charging, 30% lower production emissions.</li>
<li>Sodium-Ion Batteries: No lithium/cobalt, 30% cheaper but currently 20% less range.</li>
</ul>
<p><b>Grid Decarbonization Accelerates EV Benefits</b></p>
<ul>
<li>U.S. Renewable Forecast: 40% renewables by 2035.</li>
<li>Global Impact: Every 10% increase in renewable energy reduces EV lifetime emissions by 8–12%.</li>
</ul>
<h3>Conclusion: The Electric Future — Balanced but Unstoppable</h3>
<p>The evidence is clear: while no vehicle is truly "zero-emission," EVs already deliver 50–70% lower lifecycle emissions than ICE vehicles — a gap that will widen to 70–90% by 2035 as technology and energy grids improve. This transition isn't just about cleaner cars; it's a systemic shift toward sustainable mobility ecosystems.</p>
<p><b>Three Pillars for Maximizing EV Benefits:</b></p>
<ol>
<li><b>Grid Decarbonization:</b> Accelerate renewable energy deployment to achieve 80% clean electricity by 2040.</li>
<li><b>Battery Revolution:</b> Solid-state and sodium-ion batteries will cut production emissions by 40% while improving ethics.</li>
<li><b>Ethical Material Sourcing:</b> Enforce blockchain tracing and DRC mining reforms; scale sodium-ion and LFP batteries.</li>
</ol>
<p><b>Final Thought:</b> The road to zero-emission transport requires honesty about today's compromises — but also urgency in deploying solutions. EVs are the only technology currently capable of achieving Paris Agreement targets for transport. With concerted effort on grids, batteries, and ethics, the 2030s will see electric mobility evolve from "better than ICE" to genuinely sustainable.</p>` },

  /* 5. Youth Employability */
  { title: "Powering Nigeria's Future: Youth Employability in Electric Mobility",
    category: "Training & Skills", date: "July 9, 2025", cover: "assets/blog-youth.webp",
    excerpt: "How Nigeria's EV transition can address youth unemployment — from manufacturing and assembly to charging infrastructure, software, and entrepreneurship.",
    content: `<p><b>Executive Summary</b></p>
<p>Nigeria is on the cusp of a transformative shift towards electric mobility, a transition driven by a forward-looking government, proactive private sector investment, and the economic imperative stemming from recent fuel subsidy removals. This strategic reorientation is not merely an environmental imperative to reduce greenhouse gas emissions and reliance on fossil fuels, but it also presents a timely and profound opportunity to address Nigeria's persistent and complex challenge of youth unemployment and underemployment.</p>
<p>The opportunities within the EV sector are broad, encompassing job creation across manufacturing, assembly, maintenance, the development and management of charging infrastructure, software innovation, logistics, and entrepreneurial ventures. To fully harness the transformative potential of electric mobility for youth employment, Nigeria must prioritize a multi-faceted approach including integrated policy frameworks, scaled-up charging infrastructure, targeted vocational training, robust public-private partnerships, and innovative financing models.</p>
<h3>Introduction: Nigeria's Dual Imperative — Green Growth and Youth Empowerment</h3>
<p>Nigeria's demographic profile is characterized by a significant youth bulge, with 58% of its population under 30 years old and a median age of 18.1 years. While this youthful population is often viewed as a potential demographic dividend for economic growth, it currently presents a formidable challenge due to widespread unemployment and underemployment. Although the National Bureau of Statistics reported a youth unemployment rate of 6.5% for 15-24 year olds in Q2 2024, this figure is subject to scrutiny due to a controversial change in methodology. Previous official statistics from 2020, showing 53.4% unemployment for 15-24 year olds, are considered by experts to be more aligned with the on-ground reality.</p>
<p>The transition to electric mobility offers a unique opportunity to simultaneously address Nigeria's environmental goals and its socio-economic imperative of job creation. Beyond the ecological benefits of reduced greenhouse gas emissions and improved urban air quality, the burgeoning EV sector holds immense potential for generating new jobs and fostering capacity building across its diverse value chain.</p>
<h3>The Evolving Electric Mobility Landscape in Nigeria</h3>
<p><b>Current State of EV Adoption</b></p>
<p>Over the past 18 months, EV registrations have seen a remarkable 143% surge. As of early 2025, the country has an estimated 15,000 to 20,000 electric vehicles on its roads. The Nigerian EV market, valued at $58 million in 2024, is projected to experience rapid expansion, reaching $230 million by 2030.</p>
<p>Several key players are driving this transformation. EV Automobiles is constructing an entire EV ecosystem with solar-integrated charging stations. Nio has entered with its battery-swapping solution. Xpeng specializes in tech-savvy midrange cars. NEV Electric has reported $14 million in revenue and plans to install 300 charging stations in Abuja and Lagos by August 2025. Spiro has shipped 22,000 EV bikes. Domestically, Innoson Vehicle Manufacturing plans to introduce an electric vehicle by mid-2026 with an annual production capacity of 10,000 units.</p>
<p><b>Policy and Regulatory Environment</b></p>
<p>In January 2024, the Nigeria Customs Service announced duty exemptions on electric vehicles and steel imports. These incentives include VAT exemptions and up to 10 years of tax relief for local EV manufacturers. The NADDC has set a target of 30% of all vehicles sold in Nigeria by 2033 to be locally manufactured EVs. Despite these commendable efforts, a recent policy redirection prioritizing CNG-powered vehicles has slowed EV growth, indicating potential inconsistencies in the national energy transition strategy.</p>
<h3>Opportunities for Youth Employability in the EV Value Chain</h3>
<p>The electric vehicle value chain is inherently diverse, offering a wide array of employment opportunities. The growth of this sector is projected to create over 100,000 new jobs in Nigeria.</p>
<p><b>Emerging Job Roles:</b></p>
<ul>
<li><b>Manufacturing and Assembly:</b> Vehicle assembly, component manufacturing (especially batteries), quality control.</li>
<li><b>Maintenance and Repair:</b> Technicians proficient in auto-electricity/electronics, battery maintenance, OBD II scan tools.</li>
<li><b>Charging Infrastructure Development:</b> Installation, operation, and maintenance of charging points; managing solar-integrated charging hubs.</li>
<li><b>Software Development and IT:</b> Embedded systems, AI/ML, battery management systems, full stack development for EV platforms.</li>
<li><b>Logistics and Supply Chain:</b> EV Supply Chain Manager, Logistics Coordinator, Procurement Specialist.</li>
<li><b>Sales and Marketing:</b> EV Sales Consultant, Marketing Specialist.</li>
<li><b>Research and Development:</b> Battery Engineer, EV Design Engineer, Materials Scientist.</li>
<li><b>Entrepreneurship:</b> EV Fleet Operator, Battery Swapping Station Owner, Retrofitting Specialist.</li>
</ul>
<p><b>Integrating the Informal Sector</b></p>
<p>A significant and impactful opportunity lies in retraining Nigeria's extensive informal automotive sector. This includes upskilling vulcanizers and roadside mechanics to work on electric drivetrains. If strategically retrained and upskilled, this same informal sector represents a massive, readily available labour pool that can be quickly integrated into the EV ecosystem for maintenance, diagnostics, battery swapping, and charging point management.</p>
<h3>Strategic Initiatives for Youth Skill Development</h3>
<p><b>Government-Led Programs:</b> LEEP (Labour Employment and Empowerment Programme) targeting 5 million jobs; NADDC Mechatronics Training in partnership with Simba Group; Federal Ministry of Labour TVET portal; NYSC SAED Program.</p>
<p><b>Private Sector and NGO Contributions:</b> Innoson Kiara Academy (trained over 5,000 youths); NEV Electric transformative training programs; CIG Motors Skills to Wealth (S2W) program for 10,000 youths; Spiro Academy; TSWINI/RideVolt Electric Mobility Programme training 30 underserved women; Cybervilla digital skills program; NobleProg EV training; Phoenix Renewables; Revive Earth; NAPTIN; Covenant University EV partnership; Qoray; EV World Africa.</p>
<h3>Recommendations for Accelerating Youth Employability</h3>
<p><b>Policy Cohesion and Implementation:</b> Bridge the policy-implementation gap; develop a comprehensive national EV policy; strengthen governance and financing; explore innovative funding such as a modest carbon levy on fuel importers to create an "EV Transition Fund" estimated at over ₦10 billion annually.</p>
<p><b>Investment in Infrastructure and Local Content:</b> Accelerate charging infrastructure; leverage public-private partnerships; intensify local manufacturing leveraging Nigeria's lithium, cobalt, and copper reserves; boost research and development.</p>
<p><b>Tailored Skill Development Programs:</b> Demand-driven curriculum development; focus on practical, hands-on training; prioritize upskilling the informal automotive workforce; integrate digital skills and AI literacy; promote entrepreneurship; encourage gender inclusivity.</p>
<p><b>Foster Collaboration and Awareness:</b> Strengthen multi-stakeholder partnerships; launch nationwide public awareness campaigns; establish robust monitoring and evaluation frameworks.</p>
<h3>Conclusion</h3>
<p>Nigeria stands at a pivotal juncture, poised to leverage the global shift towards electric mobility as a powerful engine for national development and youth empowerment. The analysis reveals a critical, mutually reinforcing relationship: the acceleration of EV adoption in Nigeria hinges on the availability of a competent workforce, and conversely, the burgeoning EV sector offers a transformative solution to Nigeria's persistent youth unemployment challenges.</p>
<p>To fully realize this potential, a strategic and coordinated effort is paramount. This includes establishing unwavering policy consistency, making substantial investments in reliable charging infrastructure, and re-engineering skill development programs to be highly practical, industry-aligned, and context-specific. By embracing these recommendations, Nigeria can not only position itself as a leader in Africa's EV revolution but also unlock the immense human capital of its youth, transforming a demographic challenge into a powerful dividend for sustainable economic growth.</p>` },

  /* 6. Navigating EV Charging (short intro on live site) */
  { title: "Navigating the World of EV Charging",
    category: "Comprehensive Charging Solutions", date: "July 2, 2024", cover: "assets/blog-charging-options1.webp",
    excerpt: "A comprehensive guide to help you navigate the world of EV charging — from the basics of charger types to finding public stations and minimizing costs.",
    content: `<p>Navigating the world of EV charging can be overwhelming, especially for new EV owners. With a multitude of charging options, varying charging speeds, and different payment models, it's essential to have a clear understanding of how to effectively charge your electric vehicle.</p>
<p>In this guide, we explain the basics of EV charging, including the different types of chargers and their respective charging speeds. We offer practical tips on finding and using public charging stations, including the use of mobile apps and navigation systems to locate chargers. Additionally, we cover the cost of EV charging, comparing the expenses of home charging versus public charging, and providing strategies to minimize costs.</p>
<p>Finally, we address common challenges faced by EV owners, such as charging station availability and maintenance, and offer solutions to overcome these hurdles. By the end of this guide, you'll be well-equipped to confidently navigate the EV charging landscape and make the most of your electric vehicle experience.</p>
<p><i>For a deeper dive into specific charging topics, explore our related articles on the evolution of charging infrastructure and discovering the best charging options for your vehicle.</i></p>` },

  /* 7. Evolution of Charging Infrastructure (short intro on live site) */
  { title: "Evolution of EV Charging Infrastructure",
    category: "Public Charging Infrastructure", date: "July 2, 2024", cover: "assets/blog-charging-evolution.webp",
    excerpt: "A journey through the evolution of EV charging infrastructure — from the early days of limited public stations to today's expanding networks and tomorrow's wireless charging.",
    content: `<p>The evolution of EV charging infrastructure has been instrumental in the widespread adoption of electric vehicles. In the early days, EV charging was limited to a few public stations, making long-distance travel a challenge for EV owners. However, over the past decade, significant advancements have been made to improve the accessibility and efficiency of EV charging networks.</p>
<p>This article takes you on a journey through the evolution of EV charging infrastructure, highlighting key milestones and innovations that have shaped the industry. We explore the development of charging standards, the expansion of charging networks, and the role of government policies in promoting EV adoption.</p>
<p>Furthermore, we discuss the future of EV charging, including the integration of renewable energy sources, wireless charging technologies, and the potential impact of autonomous vehicles on the charging landscape. By understanding the history and future trends of EV charging infrastructure, you can gain a deeper appreciation for the progress made and the exciting possibilities ahead.</p>
<p><i>For practical guidance on choosing the right charger for your needs, see our companion article on discovering the best EV charging options.</i></p>` },

  /* 8. Discovering the Best EV Charging Options (short intro on live site) */
  { title: "Discovering the Best EV Charging Options",
    category: "Fast and Efficient Charging", date: "July 2, 2024", cover: "assets/blog-charging-options.webp",
    excerpt: "From home chargers to public stations — a guide to Level 1, Level 2, and DC fast chargers, and how to choose the best solution for your needs.",
    content: `<p>The rapid adoption of electric vehicles (EVs) has brought about a significant increase in the demand for efficient and reliable charging options. As an EV owner, understanding the various charging solutions available can help you make informed decisions to enhance your driving experience.</p>
<p>In this guide, we explore the different types of EV charging options, from home chargers to public charging stations. We delve into the benefits of Level 1, Level 2, and DC fast chargers, helping you identify the best solution for your needs.</p>
<p>Additionally, we discuss the factors to consider when choosing an EV charger, such as charging speed, cost, and compatibility with your vehicle. Whether you're a new EV owner or looking to upgrade your charging setup, this guide will provide you with the insights needed to discover the best EV charging options available.</p>
<p><i>For context on how charging networks have grown over the past decade, see our companion article on the evolution of EV charging infrastructure.</i></p>` }
];

const blogGrid = document.getElementById('blog-grid');
const blogList = document.getElementById('blogList');
const blogHero = document.getElementById('blogHero');
const articleView = document.getElementById('articleView');
const backBtn = document.getElementById('backBtn');
const EV_MARK = '<svg viewBox="0 0 66 40" fill="currentColor" aria-hidden="true"><path d="M22 4H8L2 36h14l2-8H10l2-8h8l2-8h-8l1-4h9z"/><path d="M30 4h9l-4 20 10-20h9L40 36h-9z"/></svg>';

/* ---- Shared blog-card renderer (Supabase-first, seed fallback) ---- */
function normalizePost(p) {
  return {
    title: p.title || '',
    category: p.category || 'News',
    date: p.date || (p.created_at ? new Date(p.created_at).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' }) : ''),
    cover: p.cover || p.cover_url || '',
    excerpt: p.excerpt || '',
    content: p.content || '',
    author: p.author || 'EV World Africa',
    published: p.published !== false
  };
}

async function fetchLivePosts(limit) {
  if (!EV_CONFIG.supabaseUrl) return null;
  try {
    const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
      headers: { apikey: EV_CONFIG.supabaseKey }
    });
    const d = await r.json();
    return Array.isArray(d) && d.length ? d.map(normalizePost) : null;
  } catch { return null; }
}

function blogCardHTML(p, idx) {
  const safeTitle = p.title.replace(/"/g, '&quot;');
  const link = 'blog.html?post=' + encodeURIComponent(p.title);
  return `
    <article class="lb-card rv" style="transition-delay:${idx * 100}ms">
      <a class="lb-cover" href="${link}" aria-label="Read: ${safeTitle}">
        <img src="${p.cover}" alt="${safeTitle}" loading="lazy" onerror="this.style.display='none'">
      </a>
      <div class="lb-body">
        <div class="lb-meta">
          <span>👤 ${esc(p.author)}</span>
          <span>💬 0 Comments</span>
        </div>
        <h3><a href="${link}">${esc(p.title)}</a></h3>
        <a class="lb-read" href="${link}">Read More →</a>
      </div>
    </article>`;
}

async function renderLatestPosts(container, count) {
  if (!container) return;
  const live = await fetchLivePosts(count);
  const posts = live || BLOG_SEED.slice(0, count).map(normalizePost);
  container.innerHTML = posts.length
    ? posts.map((p, i) => blogCardHTML(p, i)).join('')
    : '<p class="adm-empty">No posts yet.</p>';
  if (window._io) $$('.lb-card.rv', container).forEach(el => window._io.observe(el));
  else $$('.lb-card.rv', container).forEach(el => el.classList.add('in'));
}

/* blog.html: full list (Supabase-first, seed fallback) */
if (blogGrid) {
  (async () => {
    const live = await fetchLivePosts(50);
    const posts = live || BLOG_SEED.map(normalizePost);
    blogGrid.innerHTML = posts.length
      ? posts.map((p, i) => blogCardHTML(p, i)).join('')
      : '<p class="adm-empty">No posts yet.</p>';
    if (window._io) $$('.lb-card.rv', blogGrid).forEach(el => window._io.observe(el));
    else $$('.lb-card.rv', blogGrid).forEach(el => el.classList.add('in'));
  })();
}

/* Services + Home: latest 3 */
document.addEventListener('DOMContentLoaded', () => {
  renderLatestPosts(document.getElementById('svc-blog-grid'), 3);
  renderLatestPosts(document.getElementById('home-blog-grid'), 3);
});

/* Open article in-page (header + footer stay visible) */
window.openBlogPost = function (postOrIndex) {
  // Accept either a post object or an index number
  let post;
  if (typeof postOrIndex === 'number') {
    post = BLOG_SEED[postOrIndex];
  } else if (typeof postOrIndex === 'object' && postOrIndex !== null) {
    post = postOrIndex;
  } else {
    return;
  }
  
  if (!post) return;
  
  const cover = document.getElementById('dlgCover');
  cover.src = post.cover || post.cover_url || '';
  cover.alt = post.title;
  document.getElementById('dlgCat').textContent = post.category || '';
  document.getElementById('dlgDate').textContent = post.date || new Date(post.created_at).toLocaleDateString();
  document.getElementById('dlgTitle').textContent = post.title || '';
  document.getElementById('dlgBody').innerHTML = post.content || '';
  
  if (blogHero) blogHero.hidden = true;
  if (blogList) blogList.hidden = true;
  if (articleView) articleView.hidden = false;
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  loadComments(post.title);
};

function closeArticle() {
  if (!articleView || articleView.hidden) return;
  articleView.hidden = true;
  if (blogHero) blogHero.hidden = false;
  if (blogList) blogList.hidden = false;
  if (blogList) blogList.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
}
if (backBtn) backBtn.addEventListener('click', closeArticle);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeArticle(); });

/* ---- Secure Blog Comments System ---- */
function loadComments(postId) {
  const list = document.getElementById('commentsList');
  list.innerHTML = '<p>Loading comments...</p>';

  // Update WhatsApp button with current article title
  const waBtn = document.getElementById('waDiscussBtn');
  waBtn.href = `https://wa.me/2348125156465?text=${encodeURIComponent("Hello EV World Africa, I just read '" + postId + "' and wanted to discuss it.")}`;

  if (!EV_CONFIG.supabaseUrl) {
    list.innerHTML = '<p>Comments are currently disabled.</p>';
    return;
  }

  // Fetch only APPROVED comments
  fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments?post_id=eq.${encodeURIComponent(postId)}&approved=eq.true&order=created_at.desc`, {
    headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}` }
  })
  .then(r => r.json())
  .then(comments => {
    list.innerHTML = '';
    if (comments.length === 0) {
      list.innerHTML = '<p>No comments yet. Be the first to share your thoughts!</p>';
      return;
    }
    comments.forEach(c => {
      const item = document.createElement('div');
      item.className = 'comment-item';

      const meta = document.createElement('div');
      meta.className = 'comment-meta';

      const author = document.createElement('span');
      author.className = 'comment-author';
      author.textContent = c.name; // XSS SAFE: textContent prevents script injection

      const date = document.createElement('span');
      date.className = 'comment-date';
      date.textContent = new Date(c.created_at).toLocaleDateString();

      meta.appendChild(author);
      meta.appendChild(date);

      const text = document.createElement('p');
      text.className = 'comment-text';
      text.textContent = c.comment; // XSS SAFE

      item.appendChild(meta);
      item.appendChild(text);
      list.appendChild(item);
    });
  })
  .catch(() => {
    list.innerHTML = '<p>Could not load comments.</p>';
  });
}

// Handle Comment Submission
const commentForm = document.getElementById('commentForm');
if (commentForm) {
  commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('commentStatus');
    status.textContent = '';
    status.className = 'comment-status';

    // 1. Honeypot check (bots fill this, humans don't)
    if (commentForm.website.value) return;

    // 2. Rate limit check (30 seconds)
    const lastComment = localStorage.getItem('lastCommentTime');
    if (lastComment && Date.now() - parseInt(lastComment) < 30000) {
      status.textContent = 'Please wait 30 seconds before posting another comment.';
      status.className = 'comment-status error';
      return;
    }

    const name = commentForm.name.value.trim();
    const comment = commentForm.comment.value.trim();

    if (name.length < 2 || comment.length < 5) {
      status.textContent = 'Name must be at least 2 characters and comment at least 5 characters.';
      status.className = 'comment-status error';
      return;
    }

    if (!EV_CONFIG.supabaseUrl) {
      status.textContent = 'Supabase is not configured.';
      status.className = 'comment-status error';
      return;
    }

    status.textContent = 'Posting...';

    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments`, {
        method: 'POST',
        headers: {
          apikey: EV_CONFIG.supabaseKey,
          Authorization: `Bearer ${EV_CONFIG.supabaseKey}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal'
        },
        body: JSON.stringify({
          post_id: document.getElementById('dlgTitle').textContent,
          name: name,
          comment: comment
        })
      });

      if (res.ok) {
        status.textContent = 'Comment submitted! It will appear once approved by our team.';
        status.className = 'comment-status success';
        commentForm.reset();
        localStorage.setItem('lastCommentTime', Date.now());
      } else {
        throw new Error('Failed to post');
      }
    } catch (err) {
      status.textContent = 'Failed to post comment. Please try again.';
      status.className = 'comment-status error';
    }
  });
}

/* Re-number the stagger after dynamic content (gallery, service cards) is injected,
   so About-page items also rise one after another. Idempotent — safe to run again. */
$$(".fu").forEach(sec => {
  $$(":is(h1,h2,h3,h4,p,li,.btn,.svc-img,.rd-card,.fitem,.qcard,.svc,.mem,.ptr,.gal-item,.ab-logo)", sec)
    .forEach((el, i) => el.style.setProperty("--i", Math.min(i, 13)));
});

/* ---- Job application form (in-page, header + footer stay visible) ---- */
const appView = document.getElementById('appView');
const appForm = document.getElementById('appForm');
const appBackBtn = document.getElementById('appBackBtn');
const jobListings = document.getElementById('open-roles');

if (appView && appForm) {
  const roleEl = document.getElementById('appRole');
  const status = document.getElementById('appStatus');
  
  document.querySelectorAll('.apply-btn').forEach(b => b.addEventListener('click', () => {
    roleEl.textContent = b.dataset.role;
    status.textContent = '';
    status.className = 'app-status';
    appForm.reset();
    
    if (jobListings) jobListings.hidden = true;
    appView.hidden = false;
    window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  }));
  
  appBackBtn.addEventListener('click', () => {
    appView.hidden = true;
    if (jobListings) jobListings.hidden = false;
    if (jobListings) jobListings.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
  });
  
  appForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (appForm.website.value) return;
    const last = localStorage.getItem('lastAppTime');
    if (last && Date.now() - parseInt(last) < 30000) {
      status.textContent = 'Please wait a moment before submitting again.';
      status.className = 'app-status err';
      return;
    }
    const name = appForm.name.value.trim();
    const email = appForm.email.value.trim();
    if (name.length < 2) { status.textContent = 'Please enter your full name.'; status.className = 'app-status err'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = 'Please enter a valid email.'; status.className = 'app-status err'; return; }
    if (!EV_CONFIG.supabaseUrl) { status.textContent = 'Submissions are not configured yet.'; status.className = 'app-status err'; return; }
    
    const btn = document.getElementById('appSubmit');
    btn.disabled = true;
    btn.textContent = 'Submitting...';
    
    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/job_applications`, {
        method: 'POST',
        headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ role: roleEl.textContent, name, email, phone: appForm.phone.value.trim() || null, cv_link: appForm.cv_link.value.trim() || null, message: appForm.message.value.trim() || null })
      });
      if (res.ok) {
        status.textContent = 'Application received — thank you! We will be in touch.';
        status.className = 'app-status ok';
        appForm.reset();
        localStorage.setItem('lastAppTime', Date.now());
      } else { throw new Error('bad response'); }
    } catch (err) {
      status.textContent = 'Could not submit. Please try again or email us.';
      status.className = 'app-status err';
    } finally {
      btn.disabled = false;
      btn.textContent = 'Submit application';
    }
  });
}

/* ---- Public site: load testimonials + gallery from Supabase if configured ---- */
(async () => {
  if (!EV_CONFIG.supabaseUrl) return;
  try {
    const [ts, gal] = await Promise.all([
      fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/testimonials?select=*&active=eq.true&order=created_at.desc`, { headers: { apikey: EV_CONFIG.supabaseKey } }).then(r => r.json()),
      fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/gallery?select=*&active=eq.true&order=created_at.desc`, { headers: { apikey: EV_CONFIG.supabaseKey } }).then(r => r.json())
    ]);
    
    // Update testimonials array and re-render sliders WITHOUT reloading
    if (Array.isArray(ts) && ts.length) {
      TESTIMONIALS.length = 0;
      ts.forEach(t => TESTIMONIALS.push([t.quote, t.name, t.role || "", t.logo_url || "", t.rating]));
      
      // Re-run the testimonial slider builder for each section
      $$(".ts-sec").forEach(sec => {
        sec.hidden = false; // Ensure visible for anchor scrolling
        const host = $(".ts-grid", sec);
        if (!host || !TESTIMONIALS.length) return;
        
        // Clear existing content
        host.innerHTML = '';
        
        // Rebuild header
        const head = document.createElement("div");
        head.className = "ts-head";
        head.append(Object.assign(document.createElement("h2"), { textContent: "Testimonials" }));
        
        // Rebuild track
        const track = document.createElement("div");
        track.className = "ts-track";
        TESTIMONIALS.forEach(([q, n, r, lg, rt]) => {
          const s = document.createElement("div");
          s.className = "ts-slide";
          const c = document.createElement("div");
          c.className = "ts-card";
          const stars = document.createElement("div");
          stars.className = "ts-stars";
          const rating = Math.max(1, Math.min(5, Math.round(rt || 5)));
          stars.setAttribute("role", "img");
          stars.setAttribute("aria-label", "Rated " + rating + " out of 5");
          stars.innerHTML = STAR.repeat(rating);
          c.append(stars, Object.assign(document.createElement("p"), { textContent: q }));
          const who = document.createElement("div");
          who.className = "ts-who";
          const logo = document.createElement("div");
          logo.className = "ts-logo";
          const med = () => logo.append(Object.assign(document.createElement("div"), { className: "lg-in", textContent: initialsOf(n) }));
          if (lg) {
            const im = document.createElement("img");
            im.src = lg;
            im.alt = n + " logo";
            im.loading = "lazy";
            im.addEventListener("error", () => { im.remove(); med(); }, { once: true });
            logo.append(im);
          } else med();
          const nm = document.createElement("div");
          nm.append(Object.assign(document.createElement("b"), { textContent: n }));
          if (r) nm.append(Object.assign(document.createElement("span"), { textContent: r }));
          who.append(logo, nm);
          c.append(who);
          s.append(c);
          track.append(s);
        });
        
        const win = document.createElement("div");
        win.className = "ts-win";
        win.append(track);
        const ctrl = document.createElement("div");
        ctrl.className = "ts-ctrl";
        const mk = d => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "ts-btn";
          b.setAttribute("aria-label", d < 0 ? "Previous testimonials" : "Next testimonials");
          b.innerHTML = d < 0 
            ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>'
            : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
          return b;
        };
        const prev = mk(-1), next = mk(1);
        ctrl.append(prev, next);
        const car = document.createElement("div");
        car.className = "ts-car";
        car.append(win, ctrl);
        host.replaceChildren(head, car);
        
        // Re-initialize carousel logic
        let i = 0, tm;
        const stepPx = () => {
          const s = track.children[0];
          if (!s) return 0;
          const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24;
          return s.getBoundingClientRect().width + gap;
        };
        const maxI = () => Math.max(0, TESTIMONIALS.length - Math.max(1, Math.floor(win.clientWidth / stepPx())));
        const go = k => {
          const m = maxI();
          i = k < 0 ? m : (k > m ? 0 : k);
          track.style.transform = "translateX(-" + (i * stepPx()) + "px)";
        };
        const auto = () => {
          clearInterval(tm);
          if (!calm && TESTIMONIALS.length > 1) tm = setInterval(() => go(i + 1), 5000);
        };
        prev.addEventListener("click", () => { go(i - 1); auto(); });
        next.addEventListener("click", () => { go(i + 1); auto(); });
        car.addEventListener("mouseenter", () => clearInterval(tm));
        car.addEventListener("mouseleave", auto);
        addEventListener("resize", () => go(i));
        document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(tm) : auto());
        go(0);
        auto();
      });
    }
    
    // Update gallery
    if (Array.isArray(gal) && gal.length) {
      GAL.length = 0;
      gal.forEach(g => {
        let url = g.image_url || "";
        if (url && !url.startsWith("http") && !url.startsWith("/")) {
          url = "/" + url;
        }
        GAL.push(url);
      });
      
      // Re-render gallery grid if it exists
      const galGrid = document.querySelector("#gallery .gal-grid");
      if (galGrid) {
        galGrid.replaceChildren(...GAL.map((src, i) => {
          const b = document.createElement("button");
          b.type = "button";
          b.className = "gal-item";
          b.setAttribute("aria-label", "Open photo " + (i + 1));
          b.append(Object.assign(document.createElement("img"), { src, alt: "EV World Africa event photo " + (i + 1), loading: "lazy" }));
          return b;
        }));
      }
    }
  } catch (e) { console.warn("Supabase content load skipped:", e.message); }
})();

/* ---- Secure Contact Form ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('contactStatus');
    status.textContent = ''; status.className = 'contact-status';

    // 1. Honeypot check
    if (contactForm.website.value) return;

    // 2. Rate limit (30s)
    const last = localStorage.getItem('lastContactTime');
    if (last && Date.now() - parseInt(last) < 30000) {
      status.textContent = 'Please wait a moment before sending another message.';
      status.className = 'contact-status err'; return;
    }

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (name.length < 2 || message.length < 10) {
      status.textContent = 'Please enter a valid name and a message (min 10 chars).';
      status.className = 'contact-status err'; return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'contact-status err'; return;
    }
    if (!EV_CONFIG.supabaseUrl) {
      status.textContent = 'Contact system is not configured.';
      status.className = 'contact-status err'; return;
    }

    const btn = document.getElementById('contactSubmit');
    btn.disabled = true; btn.textContent = 'Sending...';

    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/contact_messages`, {
        method: 'POST',
        headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({
          name, email,
          subject: contactForm.subject.value.trim() || 'General Enquiry',
          message
        })
      });
      if (res.ok) {
        status.textContent = 'Message sent successfully! We will get back to you soon.';
        status.className = 'contact-status ok';
        contactForm.reset();
        localStorage.setItem('lastContactTime', Date.now());
      } else { throw new Error('Failed'); }
    } catch (err) {
      status.textContent = 'Failed to send. Please try again or email us directly.';
      status.className = 'contact-status err';
    } finally {
      btn.disabled = false; btn.textContent = 'Send Message';
    }
  });
}

/* ---- 2025 Impact count-up (guarded, idempotent) ---- */
(function () {
  const nums = $$(".st-n[data-count]");
  if (!nums.length) return;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const run = el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const suffix = el.dataset.suffix || "";
    const dur = 1800;
    let start = null;
    const tick = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.floor(ease(p) * target) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (calm || !("IntersectionObserver" in window)) {
    nums.forEach(el => { el.textContent = (el.dataset.count || "0") + (el.dataset.suffix || ""); });
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { run(e.target); io.unobserve(e.target); }
    });
  }, { threshold: 0.4 });
  nums.forEach(el => io.observe(el));
})();
/* Footer year */
$("#yr").textContent=new Date().getFullYear();

/* ============================================================
   BLOG DEEP-LINK  —  homepage "Read More" → exact article
   ============================================================ */

/* 1) ANY PAGE: upgrade post-card "blog.html" links to carry the post title.
      Markup-agnostic: finds the card heading regardless of wrapper classes. */
function isBlogLink(a){
  if (!a || a.tagName !== "A") return false;
  const href = a.getAttribute("href") || "";
  if (/^https?:/i.test(href)) {
    try { return /\/blog\.html$/.test(new URL(href).pathname); } catch { return false; }
  }
  return /^(?:\.?\/)?blog\.html(?:[#?].*)?$/.test(href);
}
const HEAD_SEL = 'h1,h2,h3,h4,h5,h6,.blog-title';

/* Four-strategy title finder — works with ANY card markup */
function titleForLink(a){
  /* 1) explicit data-post attribute (future-proof) */
  const dp = a.closest('[data-post]');
  if (dp) return dp.getAttribute('data-post');

  /* 2) ancestor containing exactly ONE heading = the card */
  let el = a.parentElement;
  for (let d = 0; d < 6 && el; d++, el = el.parentElement){
    const hs = el.querySelectorAll(HEAD_SEL);
    if (hs.length === 1) return hs[0].textContent.trim();
    if (hs.length > 1) break;
  }

  /* 3) nearest preceding heading sibling (flat card markup) */
  let p = a, guard = 0;
  while (p && guard++ < 5){
    let sib = p.previousElementSibling, n = 0;
    while (sib && n++ < 4){
      if (sib.matches && sib.matches(HEAD_SEL)) return sib.textContent.trim();
      if (sib.querySelector){
        const inner = sib.querySelector(HEAD_SEL);
        if (inner && sib.querySelectorAll(HEAD_SEL).length === 1) return inner.textContent.trim();
      }
      sib = sib.previousElementSibling;
    }
    p = p.parentElement;
  }

  /* 4) geometry: nearest heading directly above the link, same column */
  const ar = a.getBoundingClientRect();
  let best = null, bestGap = Infinity;
  document.querySelectorAll(HEAD_SEL).forEach(h => {
    if (h.contains(a) || a.contains(h)) return;
    const hr = h.getBoundingClientRect();
    const overlap = Math.min(ar.right, hr.right) - Math.max(ar.left, hr.left);
    if (overlap < Math.min(ar.width, hr.width) * 0.5) return;
    const gap = ar.top - hr.bottom;
    if (gap < -20 || gap > 260) return;
    if (gap < bestGap){ bestGap = gap; best = h; }
  });
  return best ? best.textContent.trim() : null;
}

(function upgradeHomeBlogLinks(){
  const apply = () => {
    $$("a").forEach(a => {
      if (!isBlogLink(a)) return;
      if ((a.search || "").includes("post=")) return;
      const title = titleForLink(a);
      if (title) a.href = 'blog.html?post=' + encodeURIComponent(title);
    });
  };
  apply();
  setTimeout(apply, 800);
  setTimeout(apply, 2000);
})();

/* 2) BLOG PAGE: if URL has ?post=…, open that article on load.
   Uses the in-scope BLOG_SEED array directly (const is NOT on window). */
(function deepLinkBlog(){
  if (typeof window.openBlogPost !== 'function') return;       // not the blog page
  const raw = new URLSearchParams(location.search).get('post');
  if (!raw) return;

  const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ')
    .replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014]/g, '-');
  const dec  = decodeURIComponent(raw);

  // local array lives in this same script's scope
  const LOCAL = (typeof BLOG_SEED !== 'undefined' && Array.isArray(BLOG_SEED)) ? BLOG_SEED : [];

  const findLocal = () =>
    LOCAL.find(p => p.slug === raw || norm(p.title) === norm(dec) || norm(p.title) === norm(raw)) || null;

  const findRemote = async () => {
    if (typeof EV_CONFIG === 'undefined' || !EV_CONFIG.supabaseUrl) return null;
    const q = `select=*&or=(slug.eq.${encodeURIComponent(raw)},title.eq.${encodeURIComponent(dec)})&limit=1`;
    try {
      const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?${q}`, {
        headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}` }
      });
      const d = await r.json();
      return Array.isArray(d) && d.length ? d[0] : null;
    } catch { return null; }
  };

  const open = (post) => { if (post) { window.openBlogPost(post); history.replaceState(null,'',location.pathname); } };

  let tries = 0;
  const iv = setInterval(async () => {
    const local = findLocal();
    if (local) { open(local); clearInterval(iv); return; }
    if (++tries >= 12) {                       // ~1.8s of waiting
      clearInterval(iv);
      const remote = await findRemote();
      if (remote) open(remote);
    }
  }, 150);
})();

/* 1b) ANY PAGE (except blog.html): click a post link → exact article. */
document.addEventListener('click', function (e) {
  if (document.getElementById('articleView')) return;          // blog.html handles itself
  const a = e.target.closest('a');
  if (!a || !isBlogLink(a)) return;
  if ((a.search || '').includes('post=')) return;              // already deep-linked
  const title = titleForLink(a);
  if (!title) return;                                          // nav "Blog" link → normal nav
  e.preventDefault();
  const url = 'blog.html?post=' + encodeURIComponent(title);
  if (a.target === '_blank') window.open(url, '_blank');
  else location.href = url;
});