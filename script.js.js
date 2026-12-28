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

/* ---- Blog CMS: Empty seed (All content now comes from Admin/Supabase) ---- */
const BLOG_SEED = [];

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
    published: p.published !== false,
    commentCount: p.commentCount !== undefined ? p.commentCount : 0
  };
}

async function fetchLivePosts(limit) {
  if (!EV_CONFIG.supabaseUrl) return null;
  try {
    // 1. Fetch posts
    const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
      headers: { apikey: EV_CONFIG.supabaseKey }
    });
    const posts = await r.json();
    if (!Array.isArray(posts) || !posts.length) return null;

    // 2. Fetch comment counts for each post in parallel
    const postsWithCounts = await Promise.all(posts.map(async (p) => {
      try {
        // Count approved comments for this specific post title
        const cRes = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments?post_id=eq.${encodeURIComponent(p.title)}&approved=eq.true&select=id`, {
          headers: { apikey: EV_CONFIG.supabaseKey, Prefer: 'count=exact' }
        });
        // Get count from Content-Range header or just parse length if small
        const contentRange = cRes.headers.get('content-range');
        let count = 0;
        if (contentRange) {
          count = parseInt(contentRange.split('/')[1]) || 0;
        } else {
          const comments = await cRes.json();
          count = Array.isArray(comments) ? comments.length : 0;
        }
        
        return { ...p, commentCount: count };
      } catch (e) {
        return { ...p, commentCount: 0 };
      }
    }));

    return postsWithCounts.map(normalizePost);
  } catch { return null; }
}

function blogCardHTML(p, idx) {
  const safeTitle = p.title.replace(/"/g, '&quot;');
  const link = 'javascript:void(0)'; 
  const dataTitle = encodeURIComponent(p.title);
  const count = p.commentCount || 0;
  const commentText = count === 1 ? '1 Comment' : `${count} Comments`;
  
  return `
    <article class="lb-card rv" style="transition-delay:${idx * 100}ms">
      <a class="lb-cover" href="${link}" data-post-title="${dataTitle}" aria-label="Read: ${safeTitle}">
        <img src="${p.cover}" alt="${safeTitle}" loading="lazy" onerror="this.style.display='none'">
      </a>
      <div class="lb-body">
        <div class="lb-meta">
          <span>👤 ${esc(p.author)}</span>
          <span>💬 ${commentText}</span>
        </div>
        <h3><a href="${link}" data-post-title="${dataTitle}">${esc(p.title)}</a></h3>
        <a class="lb-read" href="${link}" data-post-title="${dataTitle}">Read More →</a>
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
  
  // --- NEW: Calculate Reading Time ---
  const textContent = post.content ? post.content.replace(/<[^>]*>/g, '') : '';
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200); // 200 words per minute
  const readTimeEl = document.getElementById('dlgReadTime');
  if (readTimeEl) readTimeEl.textContent = `• ${readingTime} min read`;

  // --- NEW: Inject Share Buttons ---
  const shareBar = document.getElementById('blogShareBar');
  if (shareBar) {
    const currentUrl = window.location.href;
    const encodedTitle = encodeURIComponent(post.title);
    const encodedUrl = encodeURIComponent(currentUrl);
    
    shareBar.innerHTML = `
      <span style="font-size: 0.85rem; color: #888; font-weight: 600; margin-right: 5px;">Share:</span>
      <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}" target="_blank" class="blog-share-btn linkedin" aria-label="Share on LinkedIn">
        <svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
      </a>
      <a href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" class="blog-share-btn twitter" aria-label="Share on X">
        <svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
      </a>
      <a href="https://wa.me/?text=${encodedTitle}%20${encodedUrl}" target="_blank" class="blog-share-btn whatsapp" aria-label="Share on WhatsApp">
        <svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
      </a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" class="blog-share-btn facebook" aria-label="Share on Facebook">
        <svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
      </a>
      <button onclick="navigator.clipboard.writeText('${currentUrl}').then(() => { const t = document.createElement('div'); t.id = 'copyToast'; t.textContent = 'Link copied!'; document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2000); })" class="blog-share-btn copy" aria-label="Copy Link">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
      </button>
    `;
  }

  if (blogHero) blogHero.hidden = true;
  if (blogList) blogList.hidden = true;
  if (articleView) articleView.hidden = false;
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  loadComments(post.title);
};

/* ---- NEW: Load Related Posts & Category Pills ---- */
async function loadRelatedContent(currentPost) {
  const container = document.getElementById('relatedPostsContainer');
  const grid = document.getElementById('relatedPostsGrid');
  const catContainer = document.getElementById('categoryNavContainer');
  const catPills = document.getElementById('categoryPills');
  
  if (!container || !grid) return;

  // Reset
  grid.innerHTML = '<p style="color:#888; font-size:0.9rem;">Loading related articles...</p>';
  container.style.display = 'block';
  
  // 1. Fetch Related Posts (Same Category, excluding current)
  let relatedPosts = [];
  if (EV_CONFIG.supabaseUrl) {
    try {
      // Fetch 4 posts from same category
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&category=eq.${encodeURIComponent(currentPost.category)}&published=eq.true&order=created_at.desc&limit=4`, {
        headers: { apikey: EV_CONFIG.supabaseKey }
      });
      const data = await res.json();
      
      // Filter out the current post
      relatedPosts = (Array.isArray(data) ? data : []).filter(p => p.title !== currentPost.title);
      
      // If we have less than 3, fetch more from "Latest" to fill the gap
      if (relatedPosts.length < 3) {
        const limit = 4 - relatedPosts.length;
        const res2 = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
           headers: { apikey: EV_CONFIG.supabaseKey }
        });
        const data2 = await res2.json();
        const extras = (Array.isArray(data2) ? data2 : []).filter(p => p.title !== currentPost.title && !relatedPosts.find(rp => rp.title === p.title));
        relatedPosts = [...relatedPosts, ...extras];
      }
    } catch (e) {
      console.warn("Failed to fetch related posts", e);
    }
  }
  
  // Fallback to Seed if Supabase fails or returns nothing
  if (relatedPosts.length === 0 && typeof BLOG_SEED !== 'undefined' && BLOG_SEED.length > 0) {
     relatedPosts = BLOG_SEED.filter(p => p.title !== currentPost.title).slice(0, 3);
  }

  // Render Related Cards
  if (relatedPosts.length > 0) {
    grid.innerHTML = relatedPosts.slice(0, 3).map(p => `
      <div class="related-card" onclick="window.openBlogPost(${JSON.stringify(p).replace(/"/g, '&quot;')})">
        <img src="${p.cover || p.cover_url || ''}" alt="${p.title}" onerror="this.style.display='none'">
        <div class="related-card-body">
          <span>${p.category || 'News'}</span>
          <h4>${p.title}</h4>
        </div>
      </div>
    `).join('');
  } else {
    container.style.display = 'none';
  }

  // 2. Render Category Pills
  if (catContainer && catPills) {
    const categories = ['Policy & Regulation', 'Fleet & Mobility', 'Sustainability', 'Training & Skills', 'Advocacy'];
    // Ensure current category is included if not in list
    if (currentPost.category && !categories.includes(currentPost.category)) {
      categories.unshift(currentPost.category);
    }
    
    catPills.innerHTML = categories.map(cat => {
      // Link back to blog.html (which will show all posts, ideally filtered later)
      // For now, we just link to the main blog page. 
      // Advanced: We could pass ?category=xyz but the current blog.html doesn't filter by URL param yet.
      return `<a href="blog.html" class="cat-pill">${cat}</a>`;
    }).join('');
    
    catContainer.style.display = 'block';
  }
}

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

/* ---- Active Navigation Link Highlighter ---- */
(function highlightActiveNav() {
  // Get current filename (e.g., "about.html", "services.html", or "" for index)
  let path = window.location.pathname.split('/').pop();
  if (!path || path === '') path = 'ev-index.html'; // Default to home

  const navLinks = document.querySelectorAll('.nav a, .dd a');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (!href) return;

    // Check for exact match (e.g., about.html)
    // Or match with hash (e.g., services.html#solutions matches services.html)
    const linkPath = href.split('#')[0];
    
    if (linkPath === path) {
      link.classList.add('active');
      
      // If this is a dropdown child, also highlight the parent button
      const parentLi = link.closest('.li-dd');
      if (parentLi) {
        parentLi.classList.add('active');
        // Optional: Auto-open the dropdown on mobile/desktop if active
        // parentLi.classList.add('open'); 
      }
    }
  });
})();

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
    try {
      // Fetch all published posts (lightweight query)
      const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc`, {
        headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}` }
      });
      const posts = await r.json();
      
      if (!Array.isArray(posts)) return null;
      
      // Find the matching post in JavaScript (handles special characters perfectly)
      return posts.find(p => {
        const pTitle = String(p.title || '').trim().toLowerCase().replace(/\s+/g, ' ');
        const searchTitle = dec.trim().toLowerCase().replace(/\s+/g, ' ');
        const searchSlug = raw.trim().toLowerCase();
        
        return p.slug === searchSlug || pTitle === searchTitle || pTitle === norm(raw);
      }) || null;
      
    } catch (e) {
      console.warn("Supabase fetch error:", e);
      return null;
    }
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
    published: p.published !== false,
    commentCount: p.commentCount !== undefined ? p.commentCount : 0 // Preserve count
  };
}

async function fetchLivePosts(limit) {
  if (!EV_CONFIG.supabaseUrl) return null;
  try {
    // 1. Fetch posts
    const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
      headers: { apikey: EV_CONFIG.supabaseKey }
    });
    const posts = await r.json();
    if (!Array.isArray(posts) || !posts.length) return null;

    // 2. Fetch comment counts for each post in parallel
    const postsWithCounts = await Promise.all(posts.map(async (p) => {
      try {
        // We use the 'Prefer: count=exact' header to get the count without downloading all comments
        const cRes = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments?post_id=eq.${encodeURIComponent(p.title)}&approved=eq.true&select=id`, {
          headers: { 
            apikey: EV_CONFIG.supabaseKey, 
            Prefer: 'count=exact' 
          }
        });
        
        // Extract count from Content-Range header (e.g., "0-5/10")
        const contentRange = cRes.headers.get('content-range');
        let count = 0;
        if (contentRange) {
          const parts = contentRange.split('/');
          if (parts[1]) count = parseInt(parts[1]) || 0;
        } else {
          // Fallback if header missing (shouldn't happen with Prefer: count=exact)
          const comments = await cRes.json();
          count = Array.isArray(comments) ? comments.length : 0;
        }
        
        return { ...p, commentCount: count };
      } catch (e) {
        return { ...p, commentCount: 0 };
      }
    }));

    return postsWithCounts.map(normalizePost);
  } catch { return null; }
}

function blogCardHTML(p, idx) {
  const safeTitle = p.title.replace(/"/g, '&quot;');
  const dataTitle = encodeURIComponent(p.title);
  const count = p.commentCount || 0;
  const commentText = count === 1 ? '1 Comment' : `${count} Comments`;

  return `
    <article class="lb-card rv" style="transition-delay:${idx * 100}ms">
      <a class="lb-cover" href="javascript:void(0)" data-post-title="${dataTitle}" aria-label="Read: ${safeTitle}">
        <img src="${p.cover}" alt="${safeTitle}" loading="lazy" onerror="this.style.display='none'">
      </a>
      <div class="lb-body">
        <div class="lb-meta">
          <span>👤 ${esc(p.author)}</span>
          <span>💬 ${commentText}</span>
        </div>
        <h3><a href="javascript:void(0)" data-post-title="${dataTitle}">${esc(p.title)}</a></h3>
        <a class="lb-read" href="javascript:void(0)" data-post-title="${dataTitle}">Read More →</a>
      </div>
    </article>`;
}

async function renderLatestPosts(container, count) {
  if (!container) return;
  const live = await fetchLivePosts(count);
  // Fallback to BLOG_SEED only if Supabase fails AND seed has data
  const posts = live || (typeof BLOG_SEED !== 'undefined' && BLOG_SEED.length ? BLOG_SEED.slice(0, count).map(normalizePost) : []);
  
  if (!posts.length) {
    container.innerHTML = '<p class="adm-empty">No posts yet.</p>';
    return;
  }

  container.innerHTML = posts.map((p, i) => blogCardHTML(p, i)).join('');
  
  if (window._io) $$('.lb-card.rv', container).forEach(el => window._io.observe(el));
  else $$('.lb-card.rv', container).forEach(el => el.classList.add('in'));
}

/* blog.html: full list (Supabase-first, seed fallback) */
if (typeof blogGrid !== 'undefined' && blogGrid) {
  (async () => {
    const live = await fetchLivePosts(50);
    const posts = live || (typeof BLOG_SEED !== 'undefined' && BLOG_SEED.length ? BLOG_SEED.map(normalizePost) : []);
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

/* Unified click handler: Opens posts in-page on ALL pages (no redirects) */
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[data-post-title]');
  if (!link) return;
  
  e.preventDefault(); // Stop ALL navigation
  
  const encodedTitle = link.getAttribute('data-post-title');
  const title = decodeURIComponent(encodedTitle);
  
  // Open the post in-page on ANY page (Home, Services, Blog)
  const findAndOpen = async () => {
    // Try local seed first (instant)
    let post = (typeof BLOG_SEED !== 'undefined' ? BLOG_SEED : []).find(p => p.title === title);
    
    // If not in seed, fetch from Supabase
    if (!post && EV_CONFIG.supabaseUrl) {
      try {
        const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&title=eq.${encodeURIComponent(title)}&limit=1`, {
          headers: { apikey: EV_CONFIG.supabaseKey }
        });
        const data = await res.json();
        if (data && data[0]) post = normalizePost(data[0]);
      } catch(err) { console.warn("Supabase fetch failed", err); }
    }
    
    if (post) {
      // Check if articleView exists on this page
      if (document.getElementById('articleView')) {
        window.openBlogPost(post);
        history.pushState(null, '', '?post=' + encodeURIComponent(title));
      } else {
        // If no articleView (Home/Services), create a minimal reader overlay
        openBlogOverlay(post);
      }
    }
  };
  
  findAndOpen();
});

/* Blog Overlay Reader for pages without #articleView (Home, Services) */
function openBlogOverlay(post) {
  // Remove existing overlay if any
  const existing = document.getElementById('blog-overlay');
  if (existing) existing.remove();
  
  // Calculate Reading Time
  const textContent = post.content ? post.content.replace(/<[^>]*>/g, '') : '';
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);

  // Create overlay
  const overlay = document.createElement('div');
  overlay.id = 'blog-overlay';
  overlay.style.cssText = `
    position: fixed; 
    inset: 0; 
    background: #fff; 
    z-index: 9999; 
    overflow-y: auto; 
    display: flex;
    flex-direction: column;
  `;
  
  // Prepare Share URLs
  const currentUrl = window.location.href; // Note: In overlay, URL might not have updated yet, so we construct it
  const postUrl = `${window.location.origin}${window.location.pathname}?post=${encodeURIComponent(post.title)}`;
  const encodedTitle = encodeURIComponent(post.title);
  const encodedUrl = encodeURIComponent(postUrl);

  overlay.innerHTML = `
    <div style="max-width: 800px; margin: 0 auto; padding: 80px 20px 40px; width: 100%; box-sizing: border-box;">
      <button id="close-blog-overlay" style="
        position: fixed;
        top: 20px;
        left: 20px;
        background: var(--red);
        color: #fff;
        border: none;
        padding: 12px 24px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 700;
        z-index: 10000;
      ">← Back</button>
      
      <img src="${post.cover || post.cover_url || ''}" alt="${post.title}" style="
        width: 100%;
        height: auto;
        max-height: 500px;
        object-fit: cover;
        border-radius: 10px;
        margin-bottom: 24px;
      " onerror="this.style.display='none'">
      
      <div style="display: flex; gap: 15px; align-items: center; margin-bottom: 8px; flex-wrap: wrap;">
        <span style="color: var(--red); font-weight: 700; text-transform: uppercase; font-size: 0.85rem;">
          ${post.category || 'News'}
        </span>
        <span style="color: #888; font-size: 0.85rem;">
          ${post.date || new Date(post.created_at).toLocaleDateString()}
        </span>
        <span style="color: #888; font-size: 0.85rem;">
          • ${readingTime} min read
        </span>
      </div>

      <h1 style="font-size: 2rem; margin-bottom: 16px; line-height: 1.2;">${post.title}</h1>
      
      <!-- Share Buttons for Overlay -->
      <div style="display: flex; gap: 10px; margin-bottom: 24px; align-items: center;">
        <span style="font-size: 0.85rem; color: #888; font-weight: 600;">Share:</span>
        <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}" target="_blank" class="blog-share-btn linkedin" aria-label="Share on LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
        <a href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" class="blog-share-btn twitter" aria-label="Share on X"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <a href="https://wa.me/?text=${encodedTitle}%20${encodedUrl}" target="_blank" class="blog-share-btn whatsapp" aria-label="Share on WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
        <button onclick="navigator.clipboard.writeText('${postUrl}').then(() => { const t = document.createElement('div'); t.id = 'copyToast'; t.textContent = 'Link copied!'; document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2000); })" class="blog-share-btn copy" aria-label="Copy Link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
      </div>
      
      <div style="font-size: 1.1rem; line-height: 1.8; color: #333;">
        ${post.content || ''}
      </div>
    </div>
  `;
  
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden'; // Prevent background scroll
  
  // Close button
  document.getElementById('close-blog-overlay').addEventListener('click', () => {
    overlay.remove();
    document.body.style.overflow = '';
    history.back(); // Go back in history
  });
  
  // Update URL
  history.pushState({ blogOverlay: true }, '', '?post=' + encodeURIComponent(post.title));
}

  // 1. Article Content (Centered)
  const articleContent = `
    <div style="max-width: 800px; margin: 0 auto; padding: 80px 20px 40px; width: 100%; box-sizing: border-box;">
      <button id="close-blog-overlay" style="
        position: fixed;
        top: 20px;
        left: 20px;
        background: var(--red);
        color: #fff;
        border: none;
        padding: 12px 24px;
        border-radius: 6px;
        cursor: pointer;
        font-weight: 700;
        z-index: 10000;
      ">← Back</button>
      
      <img src="${post.cover || post.cover_url || ''}" alt="${post.title}" style="
        width: 100%;
        height: auto;
        max-height: 500px;
        object-fit: cover;
        border-radius: 10px;
        margin-bottom: 24px;
      " onerror="this.style.display='none'">
      
      <div style="color: var(--red); font-weight: 700; text-transform: uppercase; margin-bottom: 8px;">
        ${post.category || 'News'}
      </div>
      <div style="color: #888; margin-bottom: 16px;">
        ${post.date || new Date(post.created_at).toLocaleDateString()}
      </div>
      
      <h1 style="font-size: 2rem; margin-bottom: 24px; line-height: 1.2;">${post.title}</h1>
      
      <div style="font-size: 1.1rem; line-height: 1.8; color: #333;">
        ${post.content || ''}
      </div>
    </div>
  `;

  // 2. Contact & Footer (Full Width) - Copied from your HTML
  const siteFooter = `
    <section class="ct" style="margin-top: auto;">
      <div class="wrap ct-grid">
        <h2 class="fly-up" style="opacity:1; transform:none;">Contact</h2>
        <p class="fly-up" style="opacity:1; transform:none;">
          Block 8, Plot 5A, Wumego Crescent, off Christ Avenue, Lekki Phase 1,
          Lagos, Nigeria.
        </p>
        <div class="fly-up" style="opacity:1; transform:none;">
          <a class="mail" href="mailto:hello@evworldafrica.com">hello@evworldafrica.com</a>
          <p>+234 (812) 515-6465<br />+234 (708) 774-2154</p>
        </div>
        <div class="fly-up" style="opacity:1; transform:none;">
          <p class="soc-t">Socials</p>
          <div class="socs">
            <a href="https://www.linkedin.com/company/evworldafrica" target="_blank" rel="noopener" aria-label="LinkedIn"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2zM8.2 8h4.4v2h.06c.61-1.16 2.1-2.38 4.33-2.38 4.63 0 5.48 3.05 5.48 7.02v8.16h-4.6v-7.24c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81v7.37H8.2z"/></svg></a>
            <a href="https://www.instagram.com/evworldafrica/" target="_blank" rel="noopener" aria-label="Instagram"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg></a>
            <a href="https://x.com/evworldafrica" target="_blank" rel="noopener" aria-label="X"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
            <a href="https://www.youtube.com/@evworldafrica" target="_blank" rel="noopener" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"/></svg></a>
            <a href="https://www.facebook.com/evworldafrica" target="_blank" rel="noopener" aria-label="Facebook"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.7v8z"/></svg></a>
          </div>
        </div>
      </div>
    </section>

    <footer class="ft">
      <div class="wrap">
        <p class="fly-up" style="opacity:1; transform:none;">
          &copy; <span id="yr">${new Date().getFullYear()}</span> EV World Africa. All rights reserved.
        </p>
        <p class="fly-up" style="opacity:1; transform:none;">
          <a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp;
          <a href="terms.html">Terms</a> &nbsp;·&nbsp;
          <a href="sitemap.html">Site Map</a>
        </p>
      </div>
    </footer>
  `;

  overlay.innerHTML = articleContent + siteFooter;
  
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden'; // Prevent background scroll

  // Close button
  document.getElementById('close-blog-overlay').addEventListener('click', () => {
    overlay.remove();
    document.body.style.overflow = '';
    history.back(); // Go back in history
  });

  // Update URL
  history.pushState({ blogOverlay: true }, '', '?post=' + encodeURIComponent(post.title));
}

// Handle browser back button for overlay
window.addEventListener('popstate', (e) => {
  const overlay = document.getElementById('blog-overlay');
  if (overlay && !e.state?.blogOverlay) {
    overlay.remove();
    document.body.style.overflow = '';
  }
});


/* ---- Dynamic Blog Renderer for Services/Home (Smooth Navigation) ---- */
async function renderServiceBlogPosts() {
  const container = document.getElementById('svc-blog-grid');
  if (!container) return;

  // Fetch latest 3 published posts from Supabase
  const { data: posts, error } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
    .limit(3);

  if (error || !posts || posts.length === 0) {
    // Fallback to BLOG_SEED if Supabase fails or is empty
    const seedPosts = typeof BLOG_SEED !== 'undefined' ? BLOG_SEED.slice(0, 3) : [];
    if (seedPosts.length === 0) {
      container.innerHTML = '<p>No posts available.</p>';
      return;
    }
    posts = seedPosts;
  }

  // Generate Cards with data-post-title for JS handling
  container.innerHTML = posts.map(post => `
    <article class="svc rv" data-post-title="${encodeURIComponent(post.title)}">
      <h3>${post.title}</h3>
      <p>Read More →</p>
    </article>
  `).join('');

  // Re-observe for animations
  if (window._io) $$('.svc.rv', container).forEach(el => window._io.observe(el));
}

// Unified Click Handler for ALL Blog Cards (Prevents Reload/Flash)
document.addEventListener('click', function(e) {
  // Check if clicked element is a dynamic blog card
  const card = e.target.closest('.svc[data-post-title]');
  if (!card) return;

  e.preventDefault(); // STOP THE RELOAD
  
  const title = decodeURIComponent(card.getAttribute('data-post-title'));
  
  // Navigate to blog page with post param (Deep Link Logic will handle opening)
  // This is smoother than trying to inject content cross-page without a framework
  window.location.href = `blog.html?post=${encodeURIComponent(title)}`;
});

// Initialize on DOM Ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderServiceBlogPosts);
} else {
  renderServiceBlogPosts();
} 