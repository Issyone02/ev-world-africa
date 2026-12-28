ev-style.css
/* ==== EV WORLD AFRICA — replica design system v2 ==== */
:root {
  --red: #c50000;
  --red-br: #e10000;
  --red-dk: #8a0000;
  --dark: #170404;
  --dark2: #220808;
  --grey: #f4f4f4;
  --panel: #f7f7f7;
  --tx: #141414;
  --mut: #5c5c5c;
  --wht: #fff;
  --line: #e2e2e2;
  --font: "Roboto", "Helvetica Neue", Arial, sans-serif;
  --nav-h: 76px;
}
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
html {
  scroll-behavior: smooth;
}
body {
  font-family: var(--font);
  background: var(--grey);
  color: var(--tx);
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
}
img,
video {
  display: block;
  max-width: 100%;
}
a {
  text-decoration: none;
  color: inherit;
}
ul {
  list-style: none;
}
button {
  font: inherit;
  border: 0;
  background: none;
  cursor: pointer;
  color: inherit;
}
.wrap {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 max(20px, 4vw);
}
h1,
h2,
h3 {
  line-height: 1.15;
  font-weight: 700;
}
:focus-visible {
  outline: 3px solid var(--red-br);
  outline-offset: 3px;
}

/* ---- Red header with dropdowns ---- */
.hd {
  position: fixed;
  inset: 0 0 auto;
  z-index: 60;
  background: linear-gradient(
    180deg,
    var(--red-br) 0%,
    var(--red) 55%,
    var(--red-dk) 135%
  );
  box-shadow: 0 2px 16px #0007;
}
.hd-in {
  height: var(--nav-h);
  display: flex;
  align-items: center;
  gap: 24px;
}
.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  color: #fff;
}
.logo svg {
  height: 36px;
  width: auto;
}
.logo b {
  font-size: 15px;
  letter-spacing: 0.16em;
  font-weight: 700;
  line-height: 1.3;
  display: block;
}
.nav {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
}
.nav > li {
  position: relative;
}
.nav a,
.nav .dbtn {
  display: flex;
  align-items: center;
  gap: 7px;
  color: #fff;
  font-weight: 500;
  font-size: 15.5px;
  padding: 10px 15px;
  border-radius: 2px;
  transition: background 0.2s;
}
.nav a:hover,
.nav .dbtn:hover {
  background: #00000026;
}

/* ---- Active Page Indicator ---- */
/* Main Nav Links (Home, Blog, Career, Contact) */
.nav > li > a.active {
  background: rgba(255, 255, 255, 0.15);
  border-bottom: 2px solid #fff;
  border-radius: 2px 2px 0 0;
}

/* Dropdown Parent Buttons (About Us, Services) */
.nav > li.li-dd.active > .dbtn {
  background: rgba(255, 255, 255, 0.15);
  border-bottom: 2px solid #fff;
  border-radius: 2px 2px 0 0;
}

/* Dropdown Child Links (e.g., About the Company, EV World Solutions) */
.dd a.active {
  background: #fdeaea !important; /* Light red background */
  color: var(--red-dk) !important;
  font-weight: 700;
  border-left: 3px solid var(--red);
  padding-left: 21px; /* Adjust padding to account for border */
}
.car {
  transition: transform 0.25s;
}
.li-dd:hover .car,
.dbtn[aria-expanded="true"] .car {
  transform: rotate(180deg);
}
.dd {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 260px;
  background: var(--panel);
  box-shadow: 0 14px 34px #00000040;
  padding: 6px 0;
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: 0.25s;
}
.li-dd:hover .dd,
.li-dd.open .dd {
  opacity: 1;
  visibility: visible;
  transform: none;
}
.dd a {
  display: block;
  color: var(--red);
  padding: 13px 24px;
  font-size: 15px;
  border-radius: 0;
}
.dd a:hover {
  background: #ebebeb;
}
#mb {
  display: none;
  margin-left: auto;
  width: 44px;
  height: 44px;
  color: #fff;
  place-items: center;
}
@media (max-width: 980px) {
  #mb {
    display: grid;
  }

  /* Mobile Nav Container */
  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--red-dk);
    flex-direction: column;
    align-items: stretch;
    padding: 0;
    display: none;
    max-height: 85vh;
    overflow-y: auto;
  }

  .hd.m-open .nav {
    display: flex;
  }

  /* Reset Link Styles for Mobile */
  .nav > li > a,
  .nav > li > .dbtn {
    padding: 16px 24px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    font-size: 16px;
    justify-content: space-between;
  }

  /* Dropdown Menu - Hidden by default */
  .dd {
    display: none;
    position: static;
    opacity: 1;
    visibility: visible;
    transform: none;
    box-shadow: none;
    background: rgba(0, 0, 0, 0.2);
    padding: 0;
    max-height: none;
  }

  /* Dropdown Menu - Visible when parent has .open */
  .li-dd.open .dd {
    display: block;
    animation: slideDown 0.3s ease forwards;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .dd a {
    color: #ffd9d9;
    padding: 14px 24px 14px 36px; /* Indented */
    font-size: 15px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .dd a:hover {
    background: rgba(255, 255, 255, 0.1);
  }

  /* Rotate arrow when open */
  .li-dd.open .car {
    transform: rotate(180deg);
  }
}

/* ---- Video hero ---- */
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: var(--dark);
}
.hero-vid {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ov {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    #0b0b0da6 0%,
    #0b0b0d59 45%,
    #0b0b0d8c 100%
  );
}
.hero.no-vid::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(90% 75% at 72% 60%, #4a1010 0%, #170404 72%);
  animation: kb 16s ease-in-out infinite alternate;
}
@keyframes kb {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.09);
  }
}
.hero-in {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: calc(var(--nav-h) + 70px) max(20px, 4vw) 110px;
}
/* Desktop: indent the hero text so the social rail never touches it,
   exactly like evworldafrica.com (rail in the margin, text ~50px clear) */
@media (min-width: 701px) {
  .rail {
    left: clamp(20px, 6vw, 84px);
  }
  .hero-in {
    padding-left: calc(
      clamp(20px, 6vw, 84px) + 90px
    ); /* rail position + rail width + gap */
  }
}
.tag {
  display: flex;
  align-items: center;
  gap: 14px;
  color: #f1f1f1;
  font-size: 15px;
}
.tag::before {
  content: "";
  width: 36px;
  height: 2px;
  background: var(--red-br);
  flex: none;
}
.hero h1 {
  color: #fff;
  font-size: clamp(2.7rem, 6.4vw, 4.9rem);
  line-height: 1.08;
  margin: 20px 0 38px;
  max-width: 620px;
}
.btns {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.btn {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: var(--red);
  color: #fff;
  font-weight: 500;
  font-size: 15.5px;
  padding: 15px 28px;
  border-radius: 3px;
  transition:
    background 0.25s,
    transform 0.25s;
}
.btn svg {
  transition: transform 0.25s;
}
.btn:hover {
  background: var(--red-br);
  transform: translateY(-2px);
}
.btn:hover svg {
  transform: translateX(5px);
}
.rail {
  position: absolute;
  left: max(18px, 3.5vw);
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  display: grid;
  gap: 12px;
}
.rail a {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #141414e6;
  color: #fff;
  display: grid;
  place-items: center;
  transition: 0.25s;
}
.rail a:hover {
  background: var(--red);
  transform: translateY(-3px);
}
@media (max-width: 700px) {
  .rail {
    display: none;
  }
}

/* ---- Bands ---- */
.band-d {
  background: var(--dark)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Crect x='14' y='14' width='112' height='112' fill='none' stroke='%232a0a0a' stroke-width='2'/%3E%3C/svg%3E");
  color: #fff;
  padding: 96px 0;
}
.band-l {
  background: var(--grey);
  padding: 96px 0;
}
.lab {
  color: var(--red-br);
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  font-size: 13px;
}
.band-d .lab {
  color: #ff5a5a;
}
.sh {
  margin: 10px 0 48px;
}
.sh h2 {
  font-size: clamp(1.9rem, 3.6vw, 2.7rem);
}
.band-d .sh p {
  color: #d9c9c9;
  max-width: 64ch;
}
.band-l .sh p {
  color: var(--mut);
  max-width: 64ch;
}

/* ---- Cards ---- */
.grid {
  display: grid;
  gap: 22px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
.card-d {
  background: var(--dark2);
  border: 1px solid #3a1111;
  border-radius: 6px;
  padding: 30px;
  transition: 0.3s;
}
.card-d:hover {
  transform: translateY(-6px);
  border-color: var(--red);
  box-shadow: 0 16px 40px #0009;
}
.card-d h3 {
  color: #fff;
  margin-bottom: 12px;
  font-size: 1.2rem;
}
.card-d li {
  color: #d9c9c9;
  font-size: 0.95rem;
  margin: 8px 0;
  padding-left: 16px;
  position: relative;
}
.card-d li::before {
  content: "•";
  color: var(--red-br);
  position: absolute;
  left: 0;
}
.more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--red-br);
  font-weight: 700;
  margin-top: 16px;
  font-size: 0.95rem;
}
.more svg {
  transition: transform 0.25s;
}
.card-d:hover .more svg {
  transform: translateX(5px);
}
.card-l {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 6px;
  padding: 30px;
  transition: 0.3s;
}
.card-l:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px #00000014;
  border-color: var(--red);
}
.card-l h3 {
  margin-bottom: 10px;
}
.card-l p {
  color: var(--mut);
  font-size: 0.95rem;
}
.num {
  font-size: 2.2rem;
  font-weight: 900;
  color: var(--red);
  line-height: 1;
}

/* ---- FAQ ---- */
.faq-item {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 6px;
  margin-bottom: 12px;
  overflow: hidden;
}
.faq-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  text-align: left;
  font-weight: 700;
  padding: 20px 24px;
}
.faq-q .pm {
  color: var(--red);
  font-size: 1.5rem;
  line-height: 1;
  transition: transform 0.3s;
}
.faq-a {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s ease;
}
.faq-a p {
  padding: 0 24px 22px;
  color: var(--mut);
}
.faq-item.open .pm {
  transform: rotate(45deg);
}
.faq-item.open .faq-a {
  max-height: 300px;
}

/* ---- Contact band (grey, like live site) ---- */
.ct {
  background: var(--grey);
  padding: 90px 0;
}
.ct-grid {
  display: grid;
  gap: 44px;
  grid-template-columns: 1fr 1.3fr 1.2fr 1fr;
  align-items: start;
}
@media (max-width: 900px) {
  .ct-grid {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 560px) {
  .ct-grid {
    grid-template-columns: 1fr;
  }
}
.ct h2 {
  font-size: clamp(2rem, 4vw, 2.8rem);
  color: #0d0d0d;
}
.ct p {
  color: var(--mut);
}
.ct .mail {
  font-weight: 700;
  color: #111;
  display: block;
  margin-bottom: 14px;
}
.soc-t {
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  color: #0d0d0d;
  margin-bottom: 18px;
}
.socs {
  display: flex;
  gap: 12px;
}
.socs a {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  transition: 0.25s;
}
.socs a:hover {
  background: var(--red-dk);
  transform: translateY(-3px);
}

/* ---- Footer ---- */
.ft {
  background: var(--dark);
  color: #c9b9b9;
  padding: 26px 0;
  font-size: 0.9rem;
}
.ft .wrap {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  flex-wrap: wrap;
}
.ft a:hover {
  color: #fff;
}

/* ---- WhatsApp widget (red, with tooltip + panel) ---- */
.wa {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 70;
  display: flex;
  align-items: center;
  gap: 12px;
}
.wa-tip {
  background: #fff;
  border-radius: 6px;
  box-shadow: 0 8px 26px #00000026;
  padding: 9px 16px;
  font-size: 13px;
  color: #555;
}
.wa-tip b {
  display: block;
  color: #111;
  font-size: 14px;
}
.wa-btn {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  box-shadow: 0 10px 28px #00000052;
  transition: 0.25s;
  flex: none;
}
.wa-btn:hover {
  transform: scale(1.08);
  background: var(--red-br);
}
.wa-panel {
  position: fixed;
  right: 22px;
  bottom: 96px;
  width: 300px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 20px 60px #00000059;
  overflow: hidden;
  opacity: 0;
  visibility: hidden;
  transform: translateY(14px);
  transition: 0.3s;
  z-index: 70;
}
.wa-panel.open {
  opacity: 1;
  visibility: visible;
  transform: none;
}
.wa-panel header {
  background: var(--red);
  color: #fff;
  padding: 14px 18px;
  font-weight: 700;
}
.wa-panel p {
  padding: 14px 18px;
  font-size: 13.5px;
  color: #555;
}
.wa-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  border-top: 1px solid #eee;
  color: #111;
  font-weight: 500;
}
.wa-row:hover {
  background: #f6f6f6;
}
.wa-row .av {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: var(--grey);
  display: grid;
  place-items: center;
  color: var(--red);
  font-weight: 900;
}
@media (max-width: 480px) {
  .wa-tip {
    display: none;
  }
}

/* ---- Motion ---- */
.rv {
  opacity: 0;
  transform: translateY(22px);
  transition:
    opacity 0.4s cubic-bezier(0.45, 0, 0.2, 1),
    transform 0.4s cubic-bezier(0.45, 0, 0.2, 1);
}
.rv.in {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
  html {
    scroll-behavior: smooth;
  }
  .rv {
    opacity: 1;
    transform: none;
  }
}

/* ---- Split: picture slider left, text right ---- */
.split {
  display: grid;
  grid-template-columns: 1fr 1.1fr;
  gap: clamp(30px, 5vw, 80px);
  align-items: center;
  padding: 96px 0;
  position: relative;
  background: #fff;
}
@media (max-width: 900px) {
  .split {
    grid-template-columns: 1fr;
  }
}
.pslider {
  position: relative;
  aspect-ratio: 4/5;
  overflow: hidden;
  border-radius: 4px;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
}
@media (max-width: 900px) {
  .pslider {
    aspect-ratio: 16/10;
  }
}
.pslider .ph {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  color: #ff9090;
  font-weight: 700;
  padding: 20px;
  text-align: center;
}
.pslider img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 1.1s ease;
}
.pslider img.on {
  opacity: 1;
}
.pdots {
  position: absolute;
  left: 16px;
  bottom: 14px;
  display: flex;
  gap: 8px;
  z-index: 2;
}
.pdots button {
  width: 26px;
  height: 4px;
  border-radius: 2px;
  background: #ffffff66;
  padding: 0;
  cursor: pointer;
  transition: background 0.3s;
}
.pdots button[aria-current="true"] {
  background: var(--red-br);
}
.lab-d {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--mut);
  font-size: 15px;
}
.lab-d::before {
  content: "";
  width: 34px;
  height: 2px;
  background: var(--red-br);
  flex: none;
}
.split h2 {
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
  color: #111;
  margin: 14px 0 22px;
}
.split p {
  color: var(--mut);
}
.cv-h {
  color: var(--red);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 700;
  margin: 26px 0 18px;
}
.cv-item {
  background: #f5f5f5;
  border-radius: 4px;
  margin-bottom: 14px;
  overflow: hidden;
}
.cv-q {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 18px 22px;
  font-weight: 700;
  color: #111;
  text-align: left;
}
.cv-q svg {
  transition: transform 0.3s;
  color: #333;
  flex: none;
}
.cv-item.open .cv-q svg {
  transform: rotate(180deg);
}
.cv-a {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s;
}
.cv-a p {
  padding: 0 22px 18px;
  margin: 0;
}
.cv-item.open .cv-a {
  max-height: 220px;
}
.seal {
  position: absolute;
  right: -70px;
  top: 38%;
  width: 360px;
  height: 360px;
  opacity: 0.07;
  pointer-events: none;
  color: var(--red);
}
@media (max-width: 900px) {
  .seal {
    display: none;
  }
}

/* ---- What We Do cards ---- */
.band-g {
  background: #f4f4f4;
  padding: 96px 0;
}
.lab-c {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 14px;
  color: var(--mut);
  font-size: 15px;
}
.lab-c::before,
.lab-c::after {
  content: "";
  width: 34px;
  height: 2px;
  background: var(--red-br);
}
.sh-c {
  text-align: center;
  margin: 12px 0 56px;
}
.sh-c h2 {
  font-size: clamp(1.9rem, 3.8vw, 2.8rem);
  color: #111;
}
.svc-grid {
  display: grid;
  gap: 26px;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}
.svc {
  background: #fff;
  border-radius: 8px;
  padding: 34px 30px;
  box-shadow: 0 6px 22px #0000000d;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.svc:hover {
  transform: translateY(-8px);
  box-shadow: 0 18px 44px #0000001a;
}
.svc .si {
  color: var(--red);
  margin-bottom: 18px;
}
.svc h3 {
  color: #111;
  font-size: 1.25rem;
  margin-bottom: 14px;
}
.svc li {
  color: #777;
  font-size: 0.95rem;
  margin: 9px 0;
  padding-left: 14px;
  position: relative;
}
.svc li::before {
  content: "•";
  position: absolute;
  left: 0;
}
.svc .more {
  color: var(--red);
  font-weight: 500;
  margin-top: 18px;
  display: inline-flex;
  gap: 8px;
  align-items: center;
}
.svc .more svg {
  transition: transform 0.25s;
}
.svc:hover .more svg {
  transform: translateX(5px);
}

/* ---- Our Focus ---- */
.focus-grid {
  display: grid;
  grid-template-columns: 1fr 1.4fr 1fr;
  gap: 48px;
  align-items: center;
}
@media (max-width: 900px) {
  .focus-grid {
    grid-template-columns: 1fr 1fr;
  }
  .fimg {
    grid-column: 1/-1;
    order: -1;
  }
}
@media (max-width: 560px) {
  .focus-grid {
    grid-template-columns: 1fr;
  }
}
.fcol {
  display: grid;
  gap: 56px;
}
.fitem {
  text-align: center;
}
.fitem .fi {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  margin: 0 auto 16px;
  transition: transform 0.3s;
}
.fitem:hover .fi {
  transform: scale(1.1);
}
.fitem h3 {
  color: #111;
  margin-bottom: 8px;
}
.fitem p {
  color: #888;
  font-size: 0.95rem;
  max-width: 26ch;
  margin: 0 auto;
}
.fimg {
  position: relative;
  display: grid;
  place-items: center;
  min-height: 320px;
}
.fimg img {
  width: 100%;
  max-width: 600px;
  height: auto;
  object-fit: contain;
  margin: 0 auto;
}

/* ---- Why Choose Us split ---- */
.why {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 640px;
}
@media (max-width: 900px) {
  .why {
    grid-template-columns: 1fr;
  }
}
.wimg {
  position: relative;
  min-height: 340px;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
}
.wimg img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.wtxt {
  background: #0a0a0a
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='none' stroke='%231d1d1d'/%3E%3C/svg%3E");
  color: #fff;
  padding: clamp(40px, 6vw, 90px);
}
.wtxt .lab-d {
  color: #ff6b6b;
}
.wtxt h2 {
  color: #fff;
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
  margin: 14px 0 30px;
}
.wtxt h3 {
  color: #fff;
  font-size: 1.35rem;
  margin: 26px 0 10px;
}
.wtxt li {
  color: #c9c9c9;
  font-size: 0.95rem;
  margin: 8px 0;
  padding-left: 16px;
  position: relative;
}
.wtxt li::before {
  content: "•";
  color: #ff6b6b;
  position: absolute;
  left: 0;
}

/* ---- Focus section: force a big chassis image (overrides earlier rules) ---- */
.focus-grid {
  grid-template-columns: 1fr 1.7fr 1fr;
  gap: 28px;
}
.fimg {
  min-height: 460px;
}
.fimg img {
  width: 100%;
  min-width: min(
    100%,
    480px
  ); /* never smaller than 480px, even if the column computes narrow */
  max-width: 680px; /* ceiling on very wide screens */
  height: auto;
  object-fit: contain;
  margin: 0 auto;
}
@media (max-width: 900px) {
  .focus-grid {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  .fimg {
    min-height: 0;
  }
  .fimg img {
    min-width: 0;
    max-width: 560px;
  }
}

/* ---- Stop the sideways scrollbar (seal watermark was poking out) ---- */
.split {
  overflow: hidden;
}

/* ---- Stats band (animated counters) ---- */
.stats {
  background: var(--dark)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Crect x='14' y='14' width='112' height='112' fill='none' stroke='%232a0a0a' stroke-width='2'/%3E%3C/svg%3E");
  color: #fff;
  padding: 70px 0;
}
.st-grid {
  display: grid;
  gap: 32px;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  text-align: center;
}
.st-n {
  font-size: clamp(2.4rem, 5vw, 3.6rem);
  font-weight: 900;
  color: var(--red-br);
  line-height: 1;
}
.st-l {
  color: #d9c9c9;
  margin-top: 8px;
  font-size: 0.98rem;
}

/* ---- Testimonials ---- */
.ts-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
.ts {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 30px;
  position: relative;
  box-shadow: 0 6px 22px #0000000d;
}
.ts::before {
  content: "\201C";
  position: absolute;
  top: 12px;
  left: 18px;
  font-size: 4rem;
  color: var(--red);
  opacity: 0.15;
  font-family: Georgia, serif;
  line-height: 1;
}
.ts p {
  color: var(--mut);
  font-size: 0.97rem;
}
.ts b {
  color: #111;
  display: block;
  margin-top: 14px;
}
.ts span {
  color: #888;
  font-size: 0.85rem;
}

/* ---- Closing CTA band ---- */
.cta {
  background: linear-gradient(
    120deg,
    var(--red-dk),
    var(--red) 55%,
    var(--red-br)
  );
  color: #fff;
  padding: 80px 0;
  text-align: center;
}
.cta h2 {
  color: #fff;
  font-size: clamp(1.9rem, 3.6vw, 2.7rem);
  margin-bottom: 14px;
}
.cta p {
  color: #ffd9d9;
  max-width: 60ch;
  margin: 0 auto 30px;
}
.cta .btns {
  justify-content: center;
}
.cta .btn {
  background: #fff;
  color: var(--red);
}
.cta .btn:hover {
  background: #f2f2f2;
}
.cta .btn.ghost {
  background: transparent;
  color: #fff;
  border: 1px solid #ffffff80;
}
.cta .btn.ghost:hover {
  background: #ffffff1a;
}

/* ---- Inner Page Hero ---- */
.ph {
  background: linear-gradient(135deg, var(--dark), var(--red-dk));
  color: #fff;
  padding: calc(var(--nav-h) + 60px) 0 80px;
  text-align: center;
  position: relative;
  overflow: hidden;
}
.ph::before {
  content: "";
  position: absolute;
  inset: 0;
  background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Crect x='14' y='14' width='112' height='112' fill='none' stroke='%232a0a0a' stroke-width='2'/%3E%3C/svg%3E");
  opacity: 0.4;
}
.ph-in {
  position: relative;
  z-index: 1;
}
.ph h1 {
  color: #fff;
  font-size: clamp(2.2rem, 5vw, 3.4rem);
  margin-bottom: 12px;
}
.ph p {
  color: #ffd9d9;
  font-size: 1.1rem;
  max-width: 60ch;
  margin: 0 auto;
}
.crumb {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  font-size: 0.9rem;
  color: #ff9090;
  margin-bottom: 16px;
}
.crumb a {
  color: #ff9090;
  text-decoration: underline;
}
.crumb a:hover {
  color: #fff;
}

/* ---- Advisory Board (Team Grid) ---- */
.team-grid {
  display: grid;
  gap: 28px;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
}
.mem {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
  text-align: center;
}
.mem:hover {
  transform: translateY(-6px);
  box-shadow: 0 16px 40px #00000014;
}
.mem-img {
  aspect-ratio: 1;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
  display: grid;
  place-items: center;
  color: #ff9090;
  font-size: 3rem;
  font-weight: 900;
  position: relative;
  overflow: hidden;
}
.mem-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.mem-info {
  padding: 22px;
}
.mem h3 {
  color: #111;
  margin-bottom: 4px;
  font-size: 1.15rem;
}
.mem .role {
  color: var(--red);
  font-weight: 700;
  font-size: 0.9rem;
  margin-bottom: 12px;
  display: block;
}
.mem p {
  color: var(--mut);
  font-size: 0.9rem;
  line-height: 1.5;
}

/* ---- Gallery Grid & Lightbox ---- */
.gal-grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
}
.gal-item {
  aspect-ratio: 1;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  background: #111;
}
.gal-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}
.gal-item:hover img {
  transform: scale(1.08);
}
.gal-item::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, transparent 60%, #0009);
  opacity: 0;
  transition: opacity 0.3s;
}
.gal-item:hover::after {
  opacity: 1;
}
.gal-cap {
  position: absolute;
  bottom: 12px;
  left: 14px;
  right: 14px;
  color: #fff;
  font-weight: 600;
  z-index: 1;
  opacity: 0;
  transform: translateY(8px);
  transition: 0.3s;
}
.gal-item:hover .gal-cap {
  opacity: 1;
  transform: none;
}

dialog.gal-dlg {
  border: 0;
  padding: 0;
  background: transparent;
  max-width: min(900px, 92vw);
  width: 100%;
  color: #fff;
}
dialog.gal-dlg::backdrop {
  background: #000e;
  backdrop-filter: blur(4px);
}
.gal-box {
  position: relative;
}
.gal-box img {
  width: 100%;
  max-height: 80vh;
  object-fit: contain;
  border-radius: 8px;
}
.gal-close {
  position: absolute;
  top: -40px;
  right: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #fff2;
  color: #fff;
  display: grid;
  place-items: center;
  font-size: 1.4rem;
  cursor: pointer;
  transition: background 0.2s;
  border: 0;
}
.gal-close:hover {
  background: #fff4;
}
.gal-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #fff2;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.2s;
  border: 0;
}
.gal-nav:hover {
  background: #fff4;
}
.gal-prev {
  left: -54px;
}
.gal-next {
  right: -54px;
}
@media (max-width: 700px) {
  .gal-prev {
    left: 10px;
  }
  .gal-next {
    right: 10px;
  }
  .gal-close {
    top: 10px;
    right: 10px;
    background: #0008;
  }
}

/* ---- About page v2: red banner, grey intro, vision/mission, 4-col gallery, lightbox counter ---- */
.ph {
  background-color: var(--red);
  background-image:
    linear-gradient(rgba(197, 0, 0, 0.86), rgba(197, 0, 0, 0.86)),
    var(--ph-img, none);
  background-size: cover;
  background-position: center;
  padding: calc(var(--nav-h) + 96px) 0 96px;
}
.ph::before {
  display: none;
}
.ph h1 {
  margin: 0;
}
.ab-intro {
  background: #d9d9d9;
  padding: 90px 0;
}
.ab-grid {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: clamp(30px, 5vw, 70px);
  align-items: center;
}
@media (max-width: 900px) {
  .ab-grid {
    grid-template-columns: 1fr;
  }
}
.ab-logo {
  color: var(--red);
  display: flex;
  align-items: center;
  gap: 18px;
  justify-content: center;
}
.ab-logo svg {
  width: min(210px, 42vw);
  height: auto;
  flex: none;
}
.ab-logo b {
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  letter-spacing: 0.1em;
  line-height: 1.25;
  font-weight: 700;
}
.ab-grid h2 {
  color: #111;
  font-size: clamp(1.8rem, 3.4vw, 2.5rem);
  margin-bottom: 18px;
}
.ab-grid p {
  color: #666;
}
.vm {
  background: #f8f8f8;
  padding: 90px 0;
}
.vm .wrap > h2 {
  color: var(--red);
  text-align: center;
  font-size: clamp(1.9rem, 3.6vw, 2.6rem);
  margin-bottom: 60px;
}
.vm-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(30px, 5vw, 80px);
}
@media (max-width: 900px) {
  .vm-grid {
    grid-template-columns: 1fr;
  }
}
.vm h3 {
  color: var(--red);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  margin-bottom: 16px;
}
.vm p {
  color: #777;
  text-align: justify;
  margin-bottom: 26px;
}
.gal-grid {
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}
@media (max-width: 900px) {
  .gal-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 520px) {
  .gal-grid {
    grid-template-columns: 1fr;
  }
}
.gal-item {
  aspect-ratio: 3/2;
  border-radius: 0;
}
.gal-cap {
  display: none;
}
dialog.gal-dlg {
  max-width: min(1000px, 94vw);
}
.gal-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  color: #fff;
}
.gal-count {
  font-size: 0.95rem;
  letter-spacing: 0.08em;
}
.gal-top .gal-close {
  position: static;
  top: auto;
  right: auto;
  width: 38px;
  height: 38px;
  border-radius: 6px;
  background: #ffffff22;
  font-size: 1.3rem;
}
.gal-top .gal-close:hover {
  background: #ffffff40;
}
.gal-box img {
  max-height: 76vh;
}

/* ---- Initials fallback, partners, why-band ---- */
.mem-img {
  position: relative;
}
.mem-img > span {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
}
.mem-img img {
  position: absolute;
  inset: 0;
}
.ptr-grid {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
}
.ptr {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  min-height: 96px;
  display: grid;
  place-items: center;
  gap: 6px;
  padding: 14px;
  color: #aaa;
  font-weight: 700;
  text-align: center;
  font-size: 0.9rem;
}
.ptr img {
  max-height: 60px;
  width: auto;
}
.whyband {
  background: #0a0a0a
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='none' stroke='%231d1d1d'/%3E%3C/svg%3E");
  color: #fff;
  padding: 90px 0;
}
.whyband h2 {
  color: #fff;
  font-size: clamp(1.9rem, 3.4vw, 2.6rem);
  margin: 14px 0 34px;
}
.whyband .lab-d {
  color: #ff6b6b;
}
.why-grid {
  display: grid;
  gap: 26px 60px;
  grid-template-columns: 1fr 1fr;
}
@media (max-width: 800px) {
  .why-grid {
    grid-template-columns: 1fr;
  }
}
.whyband h3 {
  color: #fff;
  font-size: 1.25rem;
  margin-bottom: 10px;
}
.whyband li {
  color: #c9c9c9;
  font-size: 0.95rem;
  margin: 8px 0;
  padding-left: 16px;
  position: relative;
}
.whyband li::before {
  content: "•";
  color: #ff6b6b;
  position: absolute;
  left: 0;
}

/* ---- Testimonials slider (auto right-to-left, arrows, dots, logos) ---- */
.ts-grid {
  position: relative;
}
.ts-view {
  position: relative;
  padding: 0 54px;
}
@media (max-width: 640px) {
  .ts-view {
    padding: 0 6px;
  }
}
.ts-win {
  overflow: hidden;
}
.ts-track {
  display: flex;
  transition: transform 0.65s cubic-bezier(0.45, 0, 0.2, 1);
}
.ts-slide {
  flex: 0 0 100%;
  padding: 6px;
}
.ts-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 38px 34px 28px;
  position: relative;
  box-shadow: 0 6px 22px #0000000d;
  text-align: center;
}
.ts-card::before {
  content: "\201C";
  position: absolute;
  top: 8px;
  left: 22px;
  font-size: 4rem;
  color: var(--red);
  opacity: 0.14;
  font-family: Georgia, serif;
  line-height: 1;
}
.ts-card p {
  color: var(--mut);
  font-size: 1.02rem;
  margin: 0 0 22px;
  text-align: left;
}
.ts-logo {
  height: 46px;
  display: grid;
  place-items: center;
  margin: 0 auto 12px;
}
.ts-logo img {
  max-height: 46px;
  max-width: 160px;
  object-fit: contain;
  filter: grayscale(1);
  opacity: 0.75;
  transition:
    filter 0.3s,
    opacity 0.3s;
}
.ts-card:hover .ts-logo img {
  filter: none;
  opacity: 1;
}
.ts-logo .lg-in {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--grey);
  color: var(--red);
  font-weight: 900;
  display: grid;
  place-items: center;
  font-size: 1.05rem;
}
.ts-card b {
  color: #111;
  display: block;
}
.ts-card span {
  color: #888;
  font-size: 0.88rem;
}
.ts-ar {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid var(--line);
  color: var(--red);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: 0.25s;
  z-index: 2;
  box-shadow: 0 4px 14px #00000012;
}
.ts-ar:hover {
  background: var(--red);
  color: #fff;
}
.ts-prev {
  left: 0;
}
.ts-next {
  right: 0;
}
@media (max-width: 640px) {
  .ts-ar {
    width: 38px;
    height: 38px;
  }
}
.ts-dots {
  display: flex;
  gap: 8px;
  justify-content: center;
  margin-top: 18px;
}
.ts-dots button {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 2px solid var(--red);
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: 0.3s;
}
.ts-dots button[aria-current="true"] {
  background: var(--red);
  transform: scale(1.2);
}

/* ---- Testimonials v3: multi-card peek carousel, stars, logo+name row, red underline, black arrows ---- */
.ts-grid {
  display: grid;
  grid-template-columns: 0.7fr 2.3fr;
  gap: clamp(24px, 4vw, 60px);
  align-items: start;
}
@media (max-width: 900px) {
  .ts-grid {
    grid-template-columns: 1fr;
  }
}
.ts-head h2 {
  color: #111;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  margin: 0;
}
.ts-win {
  overflow: hidden;
}
.ts-track {
  display: flex;
  gap: 24px;
  transition: transform 0.6s cubic-bezier(0.45, 0, 0.2, 1);
}
.ts-slide {
  flex: 0 0 calc((100% - 24px) / 2.15);
} /* two cards + a peek of the third, like the live site */
@media (max-width: 700px) {
  .ts-slide {
    flex: 0 0 100%;
  }
}
.ts-card {
  background: #fcfcfc;
  border: 1px solid #ececec;
  border-bottom: 3px solid var(--red);
  border-radius: 4px;
  padding: 30px 28px 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  text-align: left;
  height: 100%;
}
.ts-card::before {
  content: none;
}
.ts-stars {
  color: #f7b500;
  display: flex;
  gap: 3px;
}
.ts-card p {
  color: #666;
  font-size: 0.98rem;
  margin: 0;
  flex: 1;
}
.ts-who {
  display: flex;
  gap: 12px;
  align-items: center;
}
.ts-logo {
  width: 46px;
  height: 46px;
  flex: none;
  border-radius: 50%;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--grey);
  margin: 0;
}
.ts-logo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  max-height: none;
  max-width: none;
  filter: none;
  opacity: 1;
}
.ts-logo .lg-in {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--grey);
  color: var(--red);
  font-weight: 900;
  display: grid;
  place-items: center;
  font-size: 1rem;
}
.ts-who b {
  color: #111;
  display: block;
  font-size: 1rem;
  line-height: 1.3;
}
.ts-who span {
  color: #888;
  font-size: 0.88rem;
  display: block;
}
.ts-ctrl {
  display: flex;
  gap: 12px;
  margin-top: 26px;
}
.ts-btn {
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: #151515;
  color: #fff;
  display: grid;
  place-items: center;
  border: 0;
  cursor: pointer;
  transition: 0.25s;
}
.ts-btn:hover {
  background: var(--red);
  transform: translateY(-2px);
}

/* ---- Milestone Report Banner & Fly-in Animations ---- */
.milestone {
  background: var(--dark)
    url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Crect x='14' y='14' width='112' height='112' fill='none' stroke='%232a0a0a' stroke-width='2'/%3E%3C/svg%3E");
  padding: 80px 0;
  overflow: hidden; /* Keeps the flying image contained */
}
.milestone-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}
@media (max-width: 800px) {
  .milestone-grid {
    grid-template-columns: 1fr;
    text-align: center;
  }
  .milestone-img {
    order: -1;
    margin-bottom: 30px;
  }
}

/* The Flying Animations */
.fly-left {
  opacity: 0;
  transform: translateX(-40px);
  transition:
    opacity 0.8s ease,
    transform 0.8s cubic-bezier(0.16, 0.84, 0.28, 1);
}
.fly-right {
  opacity: 0;
  transform: translateX(40px);
  transition:
    opacity 0.8s ease,
    transform 0.8s cubic-bezier(0.16, 0.84, 0.28, 1) 0.15s;
}
.fly-left.in,
.fly-right.in {
  opacity: 1;
  transform: translateX(0);
}

/* Report Cover Image Styling */
.milestone-img img {
  width: 100%;
  max-width: 380px;
  margin: 0 auto;
  display: block;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.6);
  border-radius: 4px;
  border: 1px solid #333;
}

/* ---- Report viewer page ---- */
.rep-body {
  background: #141414;
}
.rep {
  padding: calc(var(--nav-h) + 34px) 0 80px;
}
.rep h1 {
  color: #fff;
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  margin: 0 0 6px;
}
.rep .rep-bar > p {
  color: #bbb;
  margin: 0;
}
.rep-bar {
  display: flex;
  gap: 20px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 26px;
}
.rep-acts {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}
.btn.ghost {
  background: transparent;
  border: 1px solid #ffffff55;
  color: #fff;
}
.btn.ghost:hover {
  background: #ffffff1a;
}
.rep-view {
  max-width: 860px;
  margin: 0 auto;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 24px 70px #00000066;
  overflow: hidden;
}
.rep-view img {
  width: 100%;
  display: block;
}
.rep-view img + img {
  border-top: 1px solid #e8e8e8;
}
.rep-pdf {
  width: 100%;
  height: 82vh;
  border: 0;
  display: block;
}

/* ---- Footer fly-up animation ---- */
.fly-up {
  opacity: 0;
  transform: translateY(20px);
  transition:
    opacity 0.6s ease,
    transform 0.6s cubic-bezier(0.16, 0.84, 0.28, 1);
}
.fly-up.in {
  opacity: 1;
  transform: translateY(0);
}

/* ---- Services Page Zig-Zag Layout ---- */
.svc-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: clamp(30px, 5vw, 80px);
  align-items: center;
  padding: 80px 0;
}
.svc-detail:nth-child(even) {
  direction: rtl; /* Flips the order for even sections */
}
.svc-detail:nth-child(even) > * {
  direction: ltr; /* Resets text direction back to normal */
}
@media (max-width: 800px) {
  .svc-detail {
    grid-template-columns: 1fr;
  }
  .svc-detail:nth-child(even) {
    direction: ltr;
  }
}
.svc-img {
  aspect-ratio: 4/3;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}
.svc-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s ease;
}
.svc-img:hover img {
  transform: scale(1.05);
}
.svc-content .lab-d {
  margin-bottom: 10px;
}
.svc-content h2 {
  color: #111;
  font-size: clamp(1.8rem, 3.4vw, 2.5rem);
  margin-bottom: 20px;
}
.svc-content p {
  color: var(--mut);
  margin-bottom: 20px;
}
.svc-list {
  list-style: none;
  padding: 0;
  margin: 0 0 30px 0;
}
.svc-list li {
  position: relative;
  padding-left: 28px;
  margin-bottom: 12px;
  color: #444;
  font-weight: 500;
}
.svc-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  top: 0;
  color: var(--red);
  font-weight: 900;
}

/* ---- R&D Grid for the last section ---- */
.rd-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  margin-top: 40px;
}
.rd-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 30px;
  text-align: center;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.rd-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px #00000014;
  border-color: var(--red);
}
.rd-card .fi {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  margin: 0 auto 16px;
}
.rd-card h3 {
  color: #111;
  margin-bottom: 10px;
}
.rd-card p {
  color: var(--mut);
  font-size: 0.95rem;
}

/* ---- Staggered fly-up: faster, snappier entrance ---- */
.fu
  :is(
    h1,
    h2,
    h3,
    h4,
    p,
    li,
    .btn,
    .svc-img,
    .rd-card,
    .fitem,
    .qcard,
    .svc,
    .mem,
    .ptr,
    .gal-item,
    .ab-logo
  ) {
  opacity: 0;
  transform: translateY(30px);
  transition:
    opacity 0.6s cubic-bezier(0.16, 0.84, 0.28, 1),
    transform 0.6s cubic-bezier(0.16, 0.84, 0.28, 1);
  transition-delay: calc(var(--i, 0) * 80ms);
}
.fu.in
  :is(
    h1,
    h2,
    h3,
    h4,
    p,
    li,
    .btn,
    .svc-img,
    .rd-card,
    .fitem,
    .qcard,
    .svc,
    .mem,
    .ptr,
    .gal-item,
    .ab-logo
  ) {
  opacity: 1;
  transform: none;
}
@media (prefers-reduced-motion: reduce) {
  .fu
    :is(
      h1,
      h2,
      h3,
      h4,
      p,
      li,
      .btn,
      .svc-img,
      .rd-card,
      .fitem,
      .qcard,
      .svc,
      .mem,
      .ptr,
      .gal-item,
      .ab-logo
    ) {
    opacity: 1;
    transform: none;
  }
}
/* ---- Services quick-nav cards ---- */
.qnav {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
}
.qcard {
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--red);
  border-radius: 8px;
  padding: 22px;
  font-weight: 700;
  color: #111;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.qcard:hover {
  transform: translateY(-5px);
  box-shadow: 0 14px 34px #00000014;
}
.qcard small {
  display: block;
  color: var(--mut);
  font-weight: 400;
  margin-top: 6px;
  font-size: 0.85rem;
}

/* ==== Global card hover: snappy lift + soft shadow + icon greys out ==== */
.svc,
.rd-card,
.qcard,
.mem,
.card-l,
.card-d,
.ts-card,
.ptr,
.fitem,
.hov,
.svc-detail > div:not(.svc-img) {
  transition:
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s,
    background 0.3s,
    border-color 0.3s;
}
.si,
.fi {
  transition:
    color 0.3s,
    background 0.3s,
    transform 0.3s;
}
.svc:hover,
.rd-card:hover,
.qcard:hover,
.mem:hover,
.card-l:hover,
.card-d:hover,
.ts-card:hover,
.ptr:hover,
.hov:hover,
.svc-detail > div:not(.svc-img):hover {
  transform: translateY(-10px);
  box-shadow:
    0 26px 48px -14px #00000038,
    0 10px 18px -10px #0000001f;
}
/* line icons (red) fade to grey on hover */
.svc:hover .si,
.hov:hover .si,
.svc-detail > div:not(.svc-img):hover .si {
  color: #6f6f6f;
}
/* red circle icons turn grey on hover */
.rd-card:hover .fi,
.fitem:hover .fi,
.hov:hover .fi {
  background: #6f6f6f;
}
.fitem:hover .fi {
  transform: scale(1.1);
}
/* services text blocks become white cards, like the live site */
.svc-detail > div:not(.svc-img) {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 34px 32px;
  box-shadow: 0 8px 24px #0000000a;
}
.svc-detail > div:not(.svc-img) .si {
  margin-bottom: 16px;
}

/* ==== Universal Card Icons: Red default, Grey on hover ==== */

/* 1. Line icons and raw SVGs inside any card */
.svc .si,
.hov .si,
.svc-detail > div:not(.svc-img) .si,
.card svg,
.svc svg,
.rd-card svg,
.fitem svg,
.qcard svg,
.ptr svg,
.ts-card svg,
.hov svg,
.svc-detail > div:not(.svc-img) svg {
  color: var(--red);
  fill: var(--red);
  transition:
    color 0.35s ease,
    fill 0.35s ease,
    transform 0.3s ease;
}

/* 2. Circle icons (red background, white icon) */
.rd-card .fi,
.fitem .fi {
  background: var(--red);
  color: #fff;
  transition:
    background 0.35s ease,
    transform 0.3s ease;
}

/* ---- Hover state: turn grey ---- */

/* Line icons and raw SVGs fade to grey */
.svc:hover .si,
.hov:hover .si,
.svc-detail > div:not(.svc-img):hover .si,
.card:hover svg,
.svc:hover svg,
.rd-card:hover svg,
.fitem:hover svg,
.qcard:hover svg,
.ptr:hover svg,
.ts-card:hover svg,
.hov:hover svg,
.svc-detail > div:not(.svc-img):hover svg {
  color: #6f6f6f;
  fill: #6f6f6f;
}

/* Circle icons: background fades to grey, icon stays white */
.rd-card:hover .fi,
.fitem:hover .fi {
  background: #6f6f6f;
  color: #fff;
}

/* Force white icons inside red circle cards */
.rd-card .fi svg,
.fitem .fi svg {
  stroke: #fff !important;
  fill: none !important;
}
/* Keep icons white on hover too (grey background) */
.rd-card:hover .fi svg,
.fitem:hover .fi svg {
  stroke: #fff !important;
}

/* Force ALL circle icons to render as white line art, never filled */
.rd-card .fi svg,
.fitem .fi svg {
  fill: none !important;
  stroke: #fff !important;
  stroke-width: 2 !important;
  stroke-linecap: round !important;
  stroke-linejoin: round !important;
}
/* Override any inline fill attributes on the SVG itself */
.rd-card .fi svg *,
.fitem .fi svg * {
  fill: none !important;
  stroke: #fff !important;
}
/* Keep them white on hover too (grey circle background) */
.rd-card:hover .fi svg,
.fitem:hover .fi svg,
.rd-card:hover .fi svg *,
.fitem:hover .fi svg * {
  stroke: #fff !important;
}

/* ---- Blog Cards & Reader Dialog ---- */
.blog-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  text-align: left;
  font: inherit;
  color: inherit;
  transition:
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s;
}
.blog-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 26px 48px -14px #00000038;
}
.blog-cover {
  aspect-ratio: 16/9;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
  overflow: hidden;
}
.blog-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s;
}
.blog-card:hover .blog-cover img {
  transform: scale(1.05);
}
.blog-info {
  padding: 24px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.blog-cat {
  color: var(--red);
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: 8px;
  display: block;
}
.blog-card h3 {
  color: #111;
  font-size: 1.2rem;
  margin: 0 0 12px 0;
  line-height: 1.3;
}
.blog-excerpt {
  color: var(--mut);
  font-size: 0.95rem;
  margin: 0 0 16px 0;
  flex: 1;
}
.blog-date {
  color: #999;
  font-size: 0.85rem;
}

/* ---- Full-page blog reader dialog ---- */
dialog.blog-dlg {
  border: 0;
  padding: 0;
  background: #fff;
  max-width: 100vw;
  width: 100vw;
  height: 100vh;
  color: #111;
  position: fixed;
  top: 0;
  left: 0;
  margin: 0;
  overflow-y: auto;
  z-index: 200;
}
dialog.blog-dlg::backdrop {
  background: #fff;
  backdrop-filter: none;
}
.blog-dlg-in {
  max-width: 820px;
  margin: 0 auto;
  padding: 80px 24px 60px;
  position: relative;
}
@media (max-width: 600px) {
  .blog-dlg-in {
    padding: 72px 18px 40px;
  }
}

/* Close button pinned to top-right corner of the viewport */
.blog-close {
  position: fixed;
  top: 18px;
  right: 18px;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  border: 0;
  font-size: 1.5rem;
  cursor: pointer;
  display: grid;
  place-items: center;
  transition:
    background 0.3s,
    transform 0.3s;
  z-index: 210;
  box-shadow: 0 6px 18px #00000033;
}
.blog-close:hover {
  background: var(--red-dk);
  transform: scale(1.08);
}

.blog-cover-lg {
  width: 100%;
  aspect-ratio: 16/9;
  object-fit: cover;
  border-radius: 10px;
  margin-bottom: 24px;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
}
.blog-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 18px;
  font-size: 0.95rem;
  flex-wrap: wrap;
}
.blog-meta .blog-cat {
  color: var(--red);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}
.blog-meta .blog-date {
  color: #888;
  margin: 0;
}
.blog-dlg-in h2 {
  font-size: clamp(1.9rem, 4vw, 2.8rem);
  color: #111;
  margin: 0 0 28px 0;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
.blog-body {
  font-size: 1.08rem;
  line-height: 1.8;
  color: #333;
}
.blog-body p {
  margin-bottom: 1.3em;
}
.blog-body h3 {
  color: #111;
  margin: 2em 0 0.6em 0;
  font-size: 1.4rem;
}

/* ---- In-page article reader: header + footer remain visible ---- */
.article-view {
  background: #fff;
  padding-top: calc(var(--nav-h) + 60px) !important;
  padding-bottom: 80px;
}
.article-view .wrap {
  max-width: 820px;
}
.back-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--red);
  font-weight: 700;
  font-size: 1rem;
  background: none;
  border: 0;
  cursor: pointer;
  margin-bottom: 26px;
  transition:
    transform 0.65s cubic-bezier(0.2, 0.8, 0.2, 1),
    color 0.35s;
}
.back-btn:hover {
  transform: translateX(-5px);
  color: var(--red-dk);
}
.article-view h2 {
  font-size: clamp(1.9rem, 4vw, 2.8rem);
  color: #111;
  margin: 0 0 28px 0;
  line-height: 1.2;
  letter-spacing: -0.01em;
}
.article-view .blog-cover-lg {
  width: 100%;
  height: auto;
  max-height: 600px;             /* Reasonable max height for desktop */
  object-fit: cover;             /* Fill the width completely */
  object-position: center top;   /* Anchor to top so heads are never cut off */
  border-radius: 10px;
  margin-bottom: 24px;
  background: transparent;       /* Remove black background */
}

@media (max-width: 700px) {
  .article-view .blog-cover-lg {
    max-height: 400px;           /* Smaller max height for mobile */
  }
}
.article-view .blog-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 18px;
  font-size: 0.95rem;
  flex-wrap: wrap;
}
.article-view .blog-cat {
  color: var(--red);
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin: 0;
}
.article-view .blog-date {
  color: #888;
  margin: 0;
}
.article-view .blog-body {
  font-size: 1.08rem;
  line-height: 1.8;
  color: #333;
}
.article-view .blog-body p {
  margin-bottom: 1.3em;
}
.article-view .blog-body h3 {
  color: #111;
  margin: 2em 0 0.6em 0;
  font-size: 1.4rem;
}
@media (max-width: 600px) {
  .article-view {
    padding-top: calc(var(--nav-h) + 40px) !important;
  }
}

/* ---- Blog card anatomy to match live evworldafrica.com/blog ---- */
.blog-cover {
  position: relative;
  aspect-ratio: auto;
  background: none;
}
.blog-cover-img {
  overflow: hidden;
  aspect-ratio: 4/3;             /* Slightly taller ratio to show more of the image */
  border-radius: 6px 6px 0 0;
  background: #000;
}
.blog-cover-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;   /* Bias towards the top so heads are never cut off */
  transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.blog-card:hover .blog-cover-img img {
  transform: scale(1.06);
}
.blog-badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: var(--red);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 6px 12px;
  border-radius: 4px;
  z-index: 2;
}
.blog-avatar {
  position: absolute;
  left: 18px;
  bottom: -23px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--red);
  display: grid;
  place-items: center;
  box-shadow: 0 4px 12px #00000033;
  z-index: 2;
  color: #fff;
}
.blog-avatar svg {
  width: 26px;
  height: auto;
}
.blog-info {
  padding-top: 36px;
}
.blog-read {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--red);
  font-weight: 700;
  text-transform: uppercase;
  font-size: 0.92rem;
  letter-spacing: 0.03em;
  margin-top: 2px;
}
.blog-read svg {
  transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
}
.blog-card:hover .blog-read svg {
  transform: translateX(5px);
}
.blog-foot {
  border-top: 1px solid var(--line);
  margin-top: 16px;
  padding-top: 14px;
  display: flex;
  align-items: center;
  gap: 8px;
  color: #999;
  font-size: 0.85rem;
}

/* ---- Blog Comments & Discussion ---- */
.comments-section {
  margin-top: 60px;
  padding-top: 40px;
  border-top: 1px solid var(--line);
}
.comments-section h3 {
  font-size: 1.5rem;
  color: #111;
  margin-bottom: 24px;
}
.comments-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 40px;
}
.comment-item {
  background: #f9f9f9;
  padding: 20px;
  border-radius: 8px;
  border-left: 4px solid var(--red);
}
.comment-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.9rem;
}
.comment-author {
  font-weight: 700;
  color: #111;
}
.comment-date {
  color: #888;
}
.comment-text {
  color: #333;
  line-height: 1.6;
  margin: 0;
}
.comment-form {
  background: #fff;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 8px;
  margin-bottom: 30px;
}
.comment-form h4 {
  margin-top: 0;
  margin-bottom: 16px;
  color: #111;
  font-size: 1.2rem;
}
.comment-form label {
  display: block;
  font-weight: 600;
  margin-bottom: 6px;
  color: #333;
  font-size: 0.95rem;
}
.comment-form input,
.comment-form textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-family: inherit;
  font-size: 1rem;
  margin-bottom: 16px;
  box-sizing: border-box;
}
.comment-form input:focus,
.comment-form textarea:focus {
  outline: none;
  border-color: var(--red);
}
.hp {
  display: none !important;
} /* Honeypot: invisible to humans */
.comment-status {
  margin-top: 12px;
  font-weight: 600;
  font-size: 0.95rem;
}
.comment-status.success {
  color: #059669;
}
.comment-status.error {
  color: #dc2626;
}
.wa-discuss {
  text-align: center;
  margin-top: 20px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 8px;
}
.wa-discuss p {
  color: #666;
  margin-bottom: 12px;
}

/* ---- Unify floating WhatsApp to official green (matches the comment button) ---- */
.wa-btn {
  background: #25d366;
  box-shadow: 0 10px 28px #25d36655;
}
.wa-btn:hover {
  background: #1ebe57;
  box-shadow: 0 12px 32px #25d36670;
}
.wa-panel header {
  background: #25d366;
  color: #fff;
}
.wa-panel header::before {
  content: "";
  display: none;
}
.wa-row .av {
  background: #e8f8ef;
  color: #1ebe57;
}

/* Move the whole floating WhatsApp widget higher so it clears the footer links.
   Note: .wa is the fixed container — .wa-btn itself is static, so bottom on it does nothing. */
.wa {
  bottom: 90px;
}
.wa-panel {
  bottom: 164px;
}

/* ---- Small button variant (report page back link) ---- */
.btn-sm {
  padding: 10px 18px;
  font-size: 14px;
  gap: 8px;
}

/* ---- Careers Page ---- */
.career-intro {
  text-align: center;
  max-width: 700px;
  margin: 0 auto 40px;
}
.career-intro p {
  color: var(--mut);
  font-size: 1.1rem;
}

.job-grid {
  display: grid;
  gap: 24px;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
}
.job-card {
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--red);
  border-radius: 8px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition:
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s;
}
.job-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px -10px #00000025;
}
.job-title {
  color: #111;
  font-size: 1.4rem;
  margin: 0;
  line-height: 1.3;
}
.job-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  color: var(--mut);
  font-size: 0.95rem;
  font-weight: 500;
}
.job-meta span {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.job-desc {
  color: #555;
  line-height: 1.6;
  margin: 0;
}
.job-reqs {
  margin: 0;
  padding-left: 20px;
  color: #555;
}
.job-reqs li {
  margin-bottom: 8px;
}
.job-reqs li::marker {
  color: var(--red);
  font-weight: 900;
}
.job-footer {
  margin-top: auto;
  padding-top: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

/* ---- Application modal ---- */
.app-dlg {
  border: 0;
  padding: 0;
  background: transparent;
  max-width: 520px;
  width: 94vw;
  color: #111;
}
.app-dlg::backdrop {
  background: #000c;
  backdrop-filter: blur(4px);
}
.app-card {
  background: #fff;
  border-radius: 14px;
  padding: 34px 30px;
  position: relative;
  box-shadow: 0 30px 70px #00000066;
}
.app-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: #f2f2f2;
  border: 0;
  font-size: 1.4rem;
  cursor: pointer;
  color: #333;
  transition: background 0.25s;
}
.app-close:hover {
  background: var(--red);
  color: #fff;
}
.app-card h3 {
  margin: 0 0 6px;
  font-size: 1.35rem;
  color: #111;
}
.app-card h3 span {
  color: var(--red);
}
.app-sub {
  color: var(--mut);
  font-size: 0.92rem;
  margin: 0 0 22px;
}
.app-form {
  display: grid;
  gap: 14px;
}
.app-form label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #333;
  display: grid;
  gap: 6px;
}
.app-form input,
.app-form textarea {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font: inherit;
  font-size: 0.98rem;
  box-sizing: border-box;
}
.app-form input:focus,
.app-form textarea:focus {
  outline: none;
  border-color: var(--red);
}
.app-form .btn {
  justify-content: center;
  margin-top: 6px;
}
.app-status {
  font-weight: 700;
  font-size: 0.92rem;
  margin: 4px 0 0;
}
.app-status.ok {
  color: #059669;
}
.app-status.err {
  color: #dc2626;
}
.app-alt {
  font-size: 0.85rem;
  color: #888;
  margin: 6px 0 0;
}
.app-alt a {
  color: var(--red);
  font-weight: 600;
}

/* ---- In-page application form: header + footer remain visible ---- */
.app-view {
  background: #fff;
  padding: calc(var(--nav-h) + 44px) 0 80px;
}
.app-view .wrap {
  max-width: 640px;
}
.app-view .app-card {
  background: #fff;
  border-radius: 14px;
  padding: 34px 30px;
  box-shadow: 0 10px 40px #00000015;
}
.app-view .app-card h3 {
  margin: 0 0 6px;
  font-size: 1.35rem;
  color: #111;
}
.app-view .app-card h3 span {
  color: var(--red);
}
.app-view .app-sub {
  color: var(--mut);
  font-size: 0.92rem;
  margin: 0 0 22px;
}
.app-view .app-form {
  display: grid;
  gap: 14px;
}
.app-view .app-form label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #333;
  display: grid;
  gap: 6px;
}
.app-view .app-form input,
.app-view .app-form textarea {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font: inherit;
  font-size: 0.98rem;
  box-sizing: border-box;
}
.app-view .app-form input:focus,
.app-view .app-form textarea:focus {
  outline: none;
  border-color: var(--red);
}
.app-view .app-form .btn {
  justify-content: center;
  margin-top: 6px;
}
.app-view .app-status {
  font-weight: 700;
  font-size: 0.92rem;
  margin: 4px 0 0;
}
.app-view .app-status.ok {
  color: #059669;
}
.app-view .app-status.err {
  color: #dc2626;
}
.app-view .app-alt {
  font-size: 0.85rem;
  color: #888;
  margin: 6px 0 0;
}
.app-view .app-alt a {
  color: var(--red);
  font-weight: 600;
}
@media (max-width: 600px) {
  .app-view {
    padding-top: calc(var(--nav-h) + 28px);
  }
  .app-view .app-card {
    padding: 24px 20px;
  }
}

/* ============ ADMIN DASHBOARD ============ */
.adm-body {
  background: #f0f2f5;
}
.adm-login {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: 20px;
  background: linear-gradient(135deg, var(--dark), var(--red-dk));
}
.adm-login-card {
  background: #fff;
  border-radius: 16px;
  padding: 44px 38px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 30px 80px #00000066;
}
.adm-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--red);
  margin-bottom: 22px;
}
.adm-brand svg {
  width: 44px;
  height: auto;
}
.adm-brand b {
  font-size: 1.1rem;
  letter-spacing: 0.1em;
  line-height: 1.2;
}
.adm-login-card h1 {
  font-size: 1.6rem;
  color: #111;
  margin: 0 0 6px;
}
.adm-sub {
  color: var(--mut);
  margin: 0 0 26px;
  font-size: 0.95rem;
}
.adm-login-card label {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 14px;
}
.adm-login-card input {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font: inherit;
  margin-top: 6px;
  box-sizing: border-box;
}
.adm-login-card input:focus {
  outline: none;
  border-color: var(--red);
}
.adm-login-card .btn {
  width: 100%;
  justify-content: center;
  margin-top: 8px;
}
.adm-msg {
  margin: 14px 0 0;
  font-size: 0.9rem;
  font-weight: 600;
}
.adm-msg.err {
  color: #dc2626;
}

/* ---- Admin header: matches the main app's red gradient ---- */
.adm-top {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(
    180deg,
    var(--red-br) 0%,
    var(--red) 55%,
    var(--red-dk) 135%
  );
  box-shadow: 0 2px 16px #00000040;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 24px;
}
.adm-top .adm-brand {
  color: #fff;
  margin: 0;
}
.adm-top-right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.adm-user {
  font-size: 0.88rem;
  color: #ffd9d9;
}
.adm-logout {
  background: #ffffff22;
  color: #fff;
  border: 0;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.25s;
}
.adm-logout:hover {
  background: #00000026;
}
.adm-view {
  color: #ffd9d9;
  font-weight: 600;
  font-size: 0.9rem;
}
.adm-view:hover {
  color: #fff;
}

.adm-tabs {
  display: flex;
  gap: 4px;
  padding: 14px 24px 0;
  background: #fff;
  border-bottom: 1px solid var(--line);
  overflow-x: auto;
}
.adm-tab {
  padding: 12px 20px;
  border: 0;
  background: none;
  font-weight: 700;
  color: var(--mut);
  cursor: pointer;
  border-bottom: 3px solid transparent;
  transition: 0.25s;
  white-space: nowrap;
}
.adm-tab:hover {
  color: var(--red);
}
.adm-tab.active {
  color: var(--red);
  border-bottom-color: var(--red);
}

.adm-main {
  padding: 30px 24px 80px;
  max-width: 1100px;
  margin: 0 auto;
}
.adm-panel {
  display: none;
}
.adm-panel.active {
  display: block;
  animation: admFade 0.4s ease;
}
@keyframes admFade {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

.adm-stats {
  display: grid;
  gap: 18px;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  margin-bottom: 28px;
}
.adm-stat {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 26px 20px;
  text-align: center;
  box-shadow: 0 4px 16px #0000000a;
}
.adm-stat b {
  display: block;
  font-size: 2.2rem;
  color: var(--red);
  font-weight: 900;
  line-height: 1;
}
.adm-stat span {
  color: var(--mut);
  font-size: 0.9rem;
  margin-top: 6px;
  display: block;
}
.adm-note {
  background: #fff8e6;
  border: 1px solid #f0d98c;
  border-radius: 10px;
  padding: 16px 20px;
  color: #7a5c00;
  font-size: 0.92rem;
}

.adm-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.adm-head h2 {
  margin: 0;
  color: #111;
  font-size: 1.5rem;
}
.adm-hint {
  color: var(--mut);
  font-size: 0.9rem;
  margin: 4px 0 0;
}
.adm-add {
  padding: 12px 22px;
}

.adm-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.adm-row {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 18px 20px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  transition:
    box-shadow 0.3s,
    transform 0.3s;
}
.adm-row:hover {
  box-shadow: 0 8px 24px #00000012;
}
.adm-row.pending {
  border-left: 4px solid #f7b500;
  background: #fffdf5;
}
.adm-row-main {
  flex: 1;
  min-width: 0;
}
.adm-row-main b {
  color: #111;
  font-size: 1.05rem;
}
.adm-row-main small {
  color: var(--mut);
  display: block;
  margin-top: 3px;
  font-size: 0.85rem;
}
.adm-row-main p {
  color: #555;
  font-size: 0.92rem;
  margin: 8px 0 0;
}
.adm-row-acts {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
  flex-wrap: wrap;
}
.adm-btn {
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid var(--line);
  background: #fff;
  font-weight: 600;
  font-size: 0.88rem;
  cursor: pointer;
  transition: 0.25s;
  color: #333;
}
.adm-btn:hover {
  border-color: var(--red);
  color: var(--red);
}
.adm-btn.ok {
  background: #059669;
  color: #fff;
  border-color: #059669;
}
.adm-btn.ok:hover {
  background: #047857;
  color: #fff;
}
.adm-btn.warn {
  background: #f7b500;
  color: #111;
  border-color: #f7b500;
}
.adm-btn.warn:hover {
  background: #e0a400;
}
.adm-btn.del {
  color: #dc2626;
  border-color: #fca5a5;
}
.adm-btn.del:hover {
  background: #dc2626;
  color: #fff;
  border-color: #dc2626;
}
.adm-empty {
  color: var(--mut);
  text-align: center;
  padding: 40px;
  background: #fff;
  border: 1px dashed var(--line);
  border-radius: 12px;
}
.adm-cv {
  color: var(--red);
  font-weight: 700;
  font-size: 0.9rem;
  display: inline-block;
  margin-top: 6px;
}
.adm-msg-note {
  background: #f7f7f7;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 0.9rem;
}

.adm-grid {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
}
.adm-thumb {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
}
.adm-thumb img {
  width: 100%;
  aspect-ratio: 4/3;
  object-fit: cover;
  display: block;
}
.adm-thumb-acts {
  display: flex;
  gap: 6px;
  padding: 10px;
}
.adm-thumb-acts .adm-btn {
  flex: 1;
  text-align: center;
}

/* ---- Branded, centered admin edit modal ---- */
dialog.adm-edit {
  border: 0;
  padding: 0;
  background: transparent;
  max-width: 620px;
  width: 94vw;
  margin: auto; /* centers the dialog vertically + horizontally */
  border-top: 4px solid var(--red); /* brand accent matching the admin header */
  border-radius: 16px;
  overflow: hidden;
}
dialog.adm-edit::backdrop {
  background: #000c;
  backdrop-filter: blur(4px);
}

.adm-edit-card {
  background: #fff;
  padding: 34px 30px 30px;
  position: relative;
  max-height: 88vh;
  overflow-y: auto;
}

/* Red close button matching the admin header's red */
.adm-edit-close {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  border: 0;
  font-size: 1.4rem;
  cursor: pointer;
  transition:
    background 0.25s,
    transform 0.25s;
  display: grid;
  place-items: center;
  line-height: 1;
}
.adm-edit-close:hover {
  background: var(--red-dk);
  transform: scale(1.08);
}

/* Branded heading: red title with a thin underline */
.adm-edit-card h3 {
  margin: 0 0 8px;
  color: var(--red);
  font-size: 1.35rem;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--line);
  letter-spacing: -0.01em;
}

/* Consistent branded form inputs */
.adm-form label {
  font-weight: 700;
  font-size: 0.9rem;
  color: #111;
  display: grid;
  gap: 6px;
  margin-bottom: 14px;
}
.adm-form input,
.adm-form textarea,
.adm-form select {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font: inherit;
  font-size: 0.95rem;
  box-sizing: border-box;
  background: #fafafa;
  transition:
    border-color 0.25s,
    background 0.25s;
}
.adm-form input:focus,
.adm-form textarea:focus,
.adm-form select:focus {
  outline: none;
  border-color: var(--red);
  background: #fff;
}
.adm-form textarea {
  resize: vertical;
  min-height: 80px;
}

/* Branded action buttons */
.adm-form-acts {
  display: flex;
  gap: 12px;
  margin-top: 14px;
}
.adm-form-acts .btn {
  flex: 1;
  justify-content: center;
  background: var(--red);
  color: #fff;
  transition:
    background 0.25s,
    transform 0.25s;
}
.adm-form-acts .btn:hover {
  background: var(--red-dk);
  transform: translateY(-1px);
}
.adm-form-acts .adm-btn {
  flex: 0 0 auto;
  padding: 12px 22px;
  background: #f2f2f2;
  color: #333;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.25s;
}
.adm-form-acts .adm-btn:hover {
  background: #e6e6e6;
}

/* Scrollbar styling inside modal */
.adm-edit-card::-webkit-scrollbar {
  width: 8px;
}
.adm-edit-card::-webkit-scrollbar-track {
  background: #f5f5f5;
}
.adm-edit-card::-webkit-scrollbar-thumb {
  background: var(--red);
  border-radius: 4px;
}
.adm-form {
  display: grid;
  gap: 14px;
}
.adm-form label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #333;
  display: grid;
  gap: 6px;
}
.adm-form input,
.adm-form textarea,
.adm-form select {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font: inherit;
  font-size: 0.95rem;
  box-sizing: border-box;
  background: #fff;
}
.adm-form input:focus,
.adm-form textarea:focus,
.adm-form select:focus {
  outline: none;
  border-color: var(--red);
}
.adm-form textarea {
  resize: vertical;
  min-height: 80px;
}
.adm-form-acts {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
.adm-form-acts .btn {
  flex: 1;
  justify-content: center;
}
@media (max-width: 600px) {
  .adm-row {
    flex-direction: column;
  }
  .adm-row-acts {
    width: 100%;
  }
  .adm-row-acts .adm-btn {
    flex: 1;
  }
}

/* ---- Contact Page Layout ---- */
.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: start;
}
@media (max-width: 900px) {
  .contact-grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

/* Left Column: Info */
.contact-info h2 {
  color: #111;
  font-size: 2rem;
  margin-bottom: 10px;
}
.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}
.info-icon {
  font-size: 1.5rem;
  width: 40px;
  height: 40px;
  background: #f4f4f4;
  border-radius: 50%;
  display: grid;
  place-items: center;
  flex-shrink: 0;
}
.info-item h3 {
  margin: 0 0 4px;
  font-size: 1.1rem;
  color: #111;
}
.info-item p,
.info-item a {
  color: var(--mut);
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.5;
}
.info-item a:hover {
  color: var(--red);
}
.map-container {
  margin-top: 30px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 10px 30px #00000010;
}

/* Right Column: Form */
.contact-form-wrapper {
  background: #fff;
  padding: 34px 30px;
  border-radius: 14px;
  box-shadow: 0 10px 40px #00000015;
  border: 1px solid var(--line);
}
.contact-form h3 {
  margin: 0 0 20px;
  color: #111;
  font-size: 1.4rem;
}
.contact-form label {
  display: block;
  font-weight: 600;
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 14px;
}
.contact-form .req {
  color: var(--red);
}
.contact-form input,
.contact-form textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font: inherit;
  font-size: 0.95rem;
  margin-top: 6px;
  box-sizing: border-box;
  transition: border-color 0.25s;
}
.contact-form input:focus,
.contact-form textarea:focus {
  outline: none;
  border-color: var(--red);
}
.contact-form .btn {
  width: 100%;
  justify-content: center;
  margin-top: 10px;
  padding: 14px;
}
.contact-status {
  margin-top: 14px;
  font-weight: 700;
  font-size: 0.92rem;
  text-align: center;
}
.contact-status.ok {
  color: #059669;
}
.contact-status.err {
  color: #dc2626;
}

/* ---- Legal Pages (Privacy & Terms) ---- */
.legal-content {
  max-width: 820px;
  margin: 0 auto;
  padding: 60px 0 80px;
}
.legal-content h2 {
  color: #111;
  font-size: 1.5rem;
  margin: 40px 0 16px;
  border-left: 4px solid var(--red);
  padding-left: 16px;
}
.legal-content h2:first-of-type {
  margin-top: 0;
}
.legal-content p {
  color: #444;
  line-height: 1.8;
  margin-bottom: 18px;
  font-size: 1.05rem;
}
.legal-content ul {
  margin: 0 0 20px 20px;
  color: #444;
}
.legal-content li {
  margin-bottom: 10px;
  line-height: 1.7;
  font-size: 1.02rem;
}
.legal-content a {
  color: var(--red);
  text-decoration: underline;
  font-weight: 500;
}
.legal-content .last-updated {
  color: #888;
  font-size: 0.9rem;
  font-style: italic;
  margin-bottom: 40px;
  display: block;
}
@media (max-width: 600px) {
  .legal-content {
    padding: 40px 0 60px;
  }
}

/* ---- Mobile Layout Fixes ---- */
@media (max-width: 700px) {
  /* Force all sections to full width */
  .hero,
  .ph,
  .band-l,
  .band-d,
  .band-g,
  .split,
  .why,
  .ct,
  .ft {
    width: 100% !important;
    max-width: 100% !important;
  }

  /* Fix hero content */
  .hero-in,
  .ph-in {
    padding-left: max(20px, 4vw) !important;
    padding-right: max(20px, 4vw) !important;
    width: 100% !important;
  }

  /* Fix grid layouts */
  .grid,
  .svc-grid,
  .team-grid,
  .ts-grid,
  .focus-grid,
  .ab-grid,
  .vm-grid,
  .why-grid,
  .contact-grid,
  .ct-grid {
    grid-template-columns: 1fr !important;
  }

  /* Fix split sections */
  .split {
    grid-template-columns: 1fr !important;
  }

  /* Prevent horizontal scroll */
  body,
  html {
    overflow-x: hidden !important;
    max-width: 100vw !important;
  }

  /* Fix images and videos */
  img,
  video,
  iframe {
    max-width: 100% !important;
    height: auto !important;
  }

  /* Fix the wrap container */
  .wrap {
    padding-left: max(16px, 4vw) !important;
    padding-right: max(16px, 4vw) !important;
  }
}

/* ---- Mobile Hero Video Fix ---- */
@media (max-width: 700px) {
  /* Force hero to take full viewport height on mobile */
  .hero {
    min-height: 100vh !important;
    height: 100vh !important;
    max-height: 100vh !important;
  }

  /* Ensure video covers the entire area without black bars */
  .hero-vid {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
    object-position: center !important;
  }

  /* Center the content vertically and horizontally */
  .hero-in {
    display: flex !important;
    flex-direction: column !important;
    justify-content: center !important;
    align-items: flex-start !important;
    padding-top: 0 !important;
    padding-bottom: 0 !important;
    height: 100% !important;
  }

  /* Adjust typography for mobile readability over video */
  .hero h1 {
    font-size: clamp(2.2rem, 8vw, 3.5rem) !important;
    line-height: 1.1 !important;
    margin-bottom: 24px !important;
    max-width: 100% !important;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
  }

  .tag {
    font-size: 14px !important;
    margin-bottom: 16px !important;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
  }

  /* Make buttons stack nicely and fit screen width */
  .btns {
    flex-direction: column !important;
    width: 100% !important;
    gap: 12px !important;
  }

  .btn {
    width: 100% !important;
    justify-content: center !important;
    padding: 16px 24px !important;
    font-size: 16px !important;
  }
}

/* ---- Admin Mobile Fixes ---- */
.adm-mb {
  display: none;
  background: transparent;
  border: 0;
  color: #fff;
  cursor: pointer;
  padding: 8px;
}

/* ---- Admin Mobile Fixes ---- */
.adm-mb {
  display: none;
  background: transparent;
  border: 0;
  color: #fff;
  cursor: pointer;
  padding: 8px;
}

@media (max-width: 768px) {
  /* Show hamburger, hide right controls by default */
  .adm-mb {
    display: grid;
  }

  .adm-top-right {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--red-dk);
    flex-direction: column;
    padding: 20px;
    gap: 15px;
    display: none;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
    z-index: 100;
  }

  /* Show when active */
  .adm-top.m-open .adm-top-right {
    display: flex;
  }

  /* FIX: Robust Horizontal Scrolling for Tabs */
  .adm-tabs {
    display: flex !important;
    overflow-x: auto !important;
    white-space: nowrap !important;
    -webkit-overflow-scrolling: touch; /* Smooth iOS scrolling */
    scrollbar-width: none; /* Hide scrollbar Firefox */
    -ms-overflow-style: none; /* Hide scrollbar IE/Edge */
    padding: 0 10px; /* Prevent first/last tab from touching edge */
    gap: 0;
  }

  /* Hide scrollbar Chrome/Safari */
  .adm-tabs::-webkit-scrollbar {
    display: none;
  }

  .adm-tab {
    flex-shrink: 0 !important; /* Prevent tabs from squishing */
    padding: 14px 20px !important;
    font-size: 15px !important;
    border-bottom: 3px solid transparent;
  }

  /* Adjust stat cards for small screens */
  .adm-stats {
    grid-template-columns: repeat(2, 1fr) !important;
    gap: 12px;
  }
  .adm-stat b {
    font-size: 1.8rem;
  }

  /* Full width rows on mobile */
  .adm-row {
    flex-direction: column;
    gap: 12px;
  }
  .adm-row-acts {
    width: 100%;
    justify-content: flex-end;
  }
}

/* ---- Audit recent activity feed ---- */
.adm-recent-title {
  margin: 28px 0 14px;
  color: #111;
  font-size: 1.15rem;
}
.adm-recent-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 24px;
}
.adm-recent {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 12px;
}
.adm-recent b {
  color: var(--red);
  font-size: 0.95rem;
  display: block;
}
.adm-recent small {
  color: var(--mut);
  font-size: 0.82rem;
  display: block;
  margin-top: 2px;
}
.adm-recent-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--red);
  flex: none;
  box-shadow: 0 0 0 4px #c5000022;
}

/* ---- Human-readable audit log rows (compact 2-column grid) ---- */
#auditList {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.adm-audit {
  background: #fff;
  border: 1px solid var(--line);
  border-left: 4px solid var(--mut);
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  gap: 12px;
  align-items: flex-start;
  transition:
    box-shadow 0.3s,
    transform 0.3s;
}
.adm-audit:hover {
  box-shadow: 0 6px 18px #00000012;
  transform: translateY(-2px);
}
.adm-audit-icon {
  font-size: 1.2rem;
  line-height: 1;
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f2f2f2;
  display: grid;
  place-items: center;
}
.adm-audit-body {
  flex: 1;
  min-width: 0;
}
.adm-audit-sentence {
  color: #111;
  font-weight: 600;
  font-size: 0.95rem;
  line-height: 1.35;
}
.adm-audit-ctx {
  color: var(--red);
  font-weight: 700;
}
.adm-audit-meta {
  color: var(--mut);
  font-size: 0.82rem;
  margin-top: 3px;
}
.adm-audit-meta b {
  color: #333;
  font-weight: 600;
}
.adm-audit-details {
  margin-top: 6px;
}
.adm-audit-details summary {
  cursor: pointer;
  color: #888;
  font-size: 0.75rem;
  user-select: none;
}
.adm-audit-details summary:hover {
  color: var(--red);
}
.adm-audit-content {
  overflow: hidden;
}
.adm-audit-details pre {
  background: #f4f4f4;
  padding: 8px;
  border-radius: 6px;
  font-size: 0.72rem;
  overflow-x: auto;
  margin-top: 6px;
  white-space: pre-wrap;
  word-break: break-word;
  transition: opacity 0.2s ease;
}

/* Tone accents */
.adm-audit.t-create {
  border-left-color: #059669;
}
.adm-audit.t-create .adm-audit-icon {
  background: #e6f7ef;
}
.adm-audit.t-update {
  border-left-color: #d97706;
}
.adm-audit.t-update .adm-audit-icon {
  background: #fef3e2;
}
.adm-audit.t-delete {
  border-left-color: #dc2626;
}
.adm-audit.t-delete .adm-audit-icon {
  background: #fdeaea;
}
.adm-audit.t-auth {
  border-left-color: #2563eb;
}
.adm-audit.t-auth .adm-audit-icon {
  background: #e8f0fe;
}
.adm-audit.t-mod {
  border-left-color: #7c3aed;
}
.adm-audit.t-mod .adm-audit-icon {
  background: #f1eafe;
}
.adm-recent.t-create .adm-recent-dot {
  background: #059669;
}
.adm-recent.t-update .adm-recent-dot {
  background: #d97706;
}
.adm-recent.t-delete .adm-recent-dot {
  background: #dc2626;
}
.adm-recent.t-auth .adm-recent-dot {
  background: #2563eb;
}
.adm-recent.t-mod .adm-recent-dot {
  background: #7c3aed;
}

/* Responsive: single column on mobile */
@media (max-width: 900px) {
  #auditList {
    grid-template-columns: 1fr;
  }
  .adm-audit {
    padding: 12px;
    gap: 10px;
  }
  .adm-audit-icon {
    width: 32px;
    height: 32px;
    font-size: 1.1rem;
  }
}

/* ---- 2025 Impact stats (homepage) ---- */
.st-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.st-n {
  font-variant-numeric: tabular-nums;
}
/* ---- Highlight cards: red icon circle, grey on hover (matches brand) ---- */
.card-l .si {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  transition: background 0.65s;
}
.card-l:hover .si {
  background: #6f6f6f;
}
.card-l .si svg {
  stroke: #fff !important;
  fill: none !important;
}
.card-l:hover .si svg {
  stroke: #fff !important;
}
.card-l h3 {
  color: #111;
  margin-bottom: 10px;
}
.card-l b {
  color: var(--red);
} /* ---- 2025 Impact stats (homepage) ---- */
.st-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.st-n {
  font-variant-numeric: tabular-nums;
}
/* ---- Highlight cards: red icon circle, grey on hover (matches brand) ---- */
.card-l .si {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--red);
  color: #fff;
  display: grid;
  place-items: center;
  margin-bottom: 18px;
  transition: background 0.65s;
}
.card-l:hover .si {
  background: #6f6f6f;
}
.card-l .si svg {
  stroke: #fff !important;
  fill: none !important;
}
.card-l:hover .si svg {
  stroke: #fff !important;
}
.card-l h3 {
  color: #111;
  margin-bottom: 10px;
}
.card-l b {
  color: var(--red);
}

/* Fix testimonials mobile overflow */
@media (max-width: 700px) {
  /* Fix testimonials carousel on mobile */
  .ts-win {
    overflow: hidden !important;
    max-width: 100vw !important;
  }

  .ts-track {
    flex-wrap: nowrap !important;
  }

  .ts-slide {
    flex: 0 0 100% !important;
    max-width: 100% !important;
    padding: 0 16px !important;
    box-sizing: border-box !important;
  }

  .ts-card {
    width: 100% !important;
    max-width: 100% !important;
    box-sizing: border-box !important;
    padding: 24px 20px !important;
    overflow: hidden !important;
  }

  .ts-card p {
    word-wrap: break-word !important;
    overflow-wrap: break-word !important;
    hyphens: auto !important;
    line-height: 1.6 !important;
  }

  .ts-who {
    flex-wrap: wrap !important;
    gap: 12px !important;
  }

  .ts-logo {
    flex-shrink: 0 !important;
  }

  .ts-who b,
  .ts-who span {
    word-break: break-word !important;
  }
}

/* ---- Sitemap Page ---- */
.sitemap-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}
.sitemap-section {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 28px 24px;
  transition:
    transform 0.3s,
    box-shadow 0.3s;
}
.sitemap-section:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px #00000015;
}
.sitemap-section h2 {
  color: var(--red);
  font-size: 1.2rem;
  margin-bottom: 16px;
  padding-bottom: 12px;
  border-bottom: 2px solid var(--line);
}
.sitemap-section h2 a {
  color: var(--red);
  text-decoration: none;
}
.sitemap-section h2 a:hover {
  text-decoration: underline;
}
.sitemap-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
.sitemap-section li {
  margin-bottom: 10px;
}
.sitemap-section a {
  color: #555;
  text-decoration: none;
  font-size: 0.95rem;
  transition: color 0.2s;
}
.sitemap-section a:hover {
  color: var(--red);
  text-decoration: underline;
}
@media (max-width: 700px) {
  .sitemap-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .sitemap-section {
    padding: 20px 18px;
  }
}

/* ---- Benefits Cards: Deep Red Brand Tone ---- */
.card-d {
  background: linear-gradient(
    145deg,
    #8a0000 0%,
    #5c0000 100%
  ) !important; /* Deep red gradient */
  color: #ffffff !important;
  padding: 32px 24px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1); /* Subtle border for definition */
  transition:
    transform 0.3s,
    box-shadow 0.3s,
    background 0.3s;
}

.card-d:hover {
  transform: translateY(-6px);
  box-shadow: 0 12px 32px rgba(138, 0, 0, 0.3); /* Red-tinted shadow */
  background: linear-gradient(
    145deg,
    #9e0000 0%,
    #6b0000 100%
  ) !important; /* Slightly lighter on hover */
}

.card-d h3 {
  color: #ffffff !important;
  margin-bottom: 12px;
  font-size: 1.2rem;
}

.card-d p {
  color: #ffd6d6 !important; /* Soft pink-white for description text */
  line-height: 1.6;
  font-size: 0.95rem;
  margin: 0;
}

/* ---- Fix anchor scrolling for fixed header ---- */
html {
  scroll-behavior: smooth;
}

/* Offset anchored sections so they don't hide behind the fixed header */
section[id] {
  scroll-margin-top: 100px; /* Adjust if your header is taller/shorter */
}

/* ---- Fix "Why Choose Us" image on mobile: full-width, heads + bikes visible ---- */
@media (max-width: 900px) {
  .why {
    grid-template-columns: 1fr !important;
  }

  .wimg {
    height: 720px !important; /* Taller to show more of the image */
    overflow: hidden !important;
  }

  .wimg img {
    object-fit: cover !important;
    object-position: center 15% !important; /* Slightly higher bias to keep heads + show more bottom */
    width: 100% !important;
    height: 100% !important;
  }
}

/* ---- Slider tap zones, arrows & lightbox ---- */
#pslider {
  position: relative;
  cursor: pointer;
  touch-action: pan-y;
}
#pslider img {
  -webkit-user-drag: none;
  user-select: none;
}
.ps-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 0;
  background: #00000066;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  opacity: 0.85;
  transition:
    background 0.25s,
    opacity 0.25s;
}
.ps-arrow:hover {
  background: #000000aa;
  opacity: 1;
}
.ps-prev {
  left: 12px;
}
.ps-next {
  right: 12px;
}
/* ---- Full-screen slider lightbox with visible prev/next ---- */
dialog.ps-lb {
  position: fixed;
  inset: 0;
  margin: 0;
  width: 100vw;
  max-width: 100vw;
  height: 100vh;
  max-height: 100vh;
  border: 0;
  padding: 0;
  background: #000000f5;
  overflow: hidden;
}
dialog.ps-lb[open] {
  display: flex;
  flex-direction: column;
}
dialog.ps-lb::backdrop {
  background: #000c;
}

dialog.ps-lb .gal-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 18px;
  color: #fff;
  flex: none;
}
dialog.ps-lb .gal-count {
  color: #fff;
  font-weight: 700;
  letter-spacing: 0.5px;
}
dialog.ps-lb .gal-close {
  background: #ffffff26;
  color: #fff;
  border: 0;
  width: 42px;
  height: 42px;
  border-radius: 10px;
  font-size: 24px;
  line-height: 1;
  cursor: pointer;
}
dialog.ps-lb .gal-close:hover {
  background: #ffffff40;
}

/* The box that holds the image — position:relative anchors the arrows */
dialog.ps-lb .gal-box {
  position: relative;
  flex: 1;
  min-height: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 64px;
  overflow: hidden;
}
/* Constrain the image so it NEVER overflows */
dialog.ps-lb .gal-box img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 6px;
}

/* Prev / Next arrows, pinned inside the box */
dialog.ps-lb .gal-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 6;
  width: 46px;
  height: 46px;
  border-radius: 50%;
  border: 0;
  background: #ffffff26;
  color: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.25s;
}
dialog.ps-lb .gal-nav:hover {
  background: #ffffff45;
}
dialog.ps-lb .gal-prev {
  left: 12px;
}
dialog.ps-lb .gal-next {
  right: 12px;
}

@media (max-width: 700px) {
  dialog.ps-lb .gal-box {
    padding: 0 48px;
  }
  dialog.ps-lb .gal-nav {
    width: 38px;
    height: 38px;
  }
  dialog.ps-lb .gal-prev {
    left: 6px;
  }
  dialog.ps-lb .gal-next {
    right: 6px;
  }
}
@media (max-width: 700px) {
  .ps-arrow {
    width: 36px;
    height: 36px;
  }
  .ps-prev {
    left: 8px;
  }
  .ps-next {
    right: 8px;
  }
}

/* ---- Overview redesign: colorful brand stat cards ---- */
.adm-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.adm-stat2 {
  border: 0;
  border-radius: 12px;
  padding: 18px 16px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  align-items: flex-start;
  text-align: left;
  cursor: pointer;
  font: inherit;
  transition:
    transform 0.25s,
    box-shadow 0.25s;
}
.adm-stat2:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px #00000018;
}
.adm-stat2:active {
  transform: translateY(-1px);
}
.adm-stat2-l {
  font-size: 0.8rem;
  font-weight: 600;
  opacity: 0.85;
}
.adm-stat2-n {
  font-size: 1.9rem;
  font-weight: 900;
  line-height: 1;
}
.adm-stat2.t-red {
  background: #fdeaea;
  color: #a00000;
}
.adm-stat2.t-amber {
  background: #fef3e2;
  color: #b45309;
}
.adm-stat2.t-purple {
  background: #f1eafe;
  color: #6d28d9;
}
.adm-stat2.t-pink {
  background: #fdf2f8;
  color: #be185d;
}
.adm-stat2.t-blue {
  background: #e8f0fe;
  color: #1d4ed8;
}
.adm-stat2.t-green {
  background: #e6f7ef;
  color: #047857;
}
.adm-stat2.t-orange {
  background: #fff1e6;
  color: #c2410c;
}
.adm-stat2.t-slate {
  background: #eef2f7;
  color: #334155;
}

/* Two-column overview grid */
.adm-ov-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 16px;
  margin-top: 16px;
}
@media (max-width: 900px) {
  .adm-ov-grid {
    grid-template-columns: 1fr;
  }
}
.adm-ov-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 18px;
}
.adm-ov-card h3 {
  margin: 0 0 14px;
  font-size: 1.05rem;
  color: #111;
}

/* Activity feed */
.adm-act {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 4px;
  border-bottom: 1px solid #f0f0f0;
}
.adm-act:last-of-type {
  border-bottom: 0;
}
.adm-act-ic {
  width: 30px;
  height: 30px;
  flex: none;
  border-radius: 50%;
  background: #f4f4f4;
  display: grid;
  place-items: center;
  font-size: 14px;
}
.adm-act-body {
  flex: 1;
  min-width: 0;
}
.adm-act-body b {
  display: block;
  font-size: 0.88rem;
  color: #222;
  font-weight: 600;
}
.adm-act-body small {
  color: #999;
  font-size: 0.75rem;
}
.adm-act-time {
  color: #aaa;
  font-size: 0.75rem;
  flex: none;
}
.adm-link {
  background: none;
  border: 0;
  color: var(--red);
  font-weight: 700;
  cursor: pointer;
  padding: 10px 4px 0;
  font-size: 0.85rem;
}
.adm-link:hover {
  text-decoration: underline;
}
.adm-filter-note {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fdeaea;
  color: #a00000;
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 0.8rem;
  margin-bottom: 8px;
}
.adm-filter-note button {
  background: none;
  border: 0;
  color: #a00000;
  font-weight: 700;
  cursor: pointer;
  text-decoration: underline;
}

/* Activity calendar */
.adm-cal-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.adm-cal-head b {
  font-size: 0.95rem;
}
.adm-cal-nav {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  border: 1px solid var(--line);
  background: #fff;
  cursor: pointer;
  color: #555;
}
.adm-cal-nav:hover {
  border-color: var(--red);
  color: var(--red);
}
.adm-cal {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}
.adm-cal-dow {
  text-align: center;
  font-size: 0.68rem;
  color: #999;
  font-weight: 700;
  padding: 4px 0;
}
.adm-cal-cell {
  position: relative;
  border: 0;
  background: transparent;
  border-radius: 8px;
  padding: 8px 0;
  font-size: 0.8rem;
  color: #444;
}
.adm-cal-cell:not(.empty):not([disabled]) {
  cursor: pointer;
  background: #f7f7f7;
}
.adm-cal-cell:not(.empty):not([disabled]):hover {
  background: #fdeaea;
  color: #a00000;
}
.adm-cal-cell.today {
  outline: 2px solid var(--red);
  outline-offset: -2px;
  font-weight: 800;
  color: #a00000;
}
.adm-cal-cell.sel {
  background: var(--red) !important;
  color: #fff !important;
  font-weight: 800;
}
.adm-cal-cell.sel .adm-cal-dot {
  background: #fff;
}
.adm-cal-dot {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  bottom: 3px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--red);
}
.adm-cal-legend {
  color: #999;
  font-size: 0.72rem;
  margin: 10px 0 0;
  display: flex;
  align-items: center;
  gap: 6px;
}
.adm-cal-legend .dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--red);
  display: inline-block;
}

/* Needs Attention agenda */
.adm-agenda {
  margin-top: 16px;
}
.adm-agenda-row {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 4px;
  border-bottom: 1px solid #f0f0f0;
}
.adm-agenda-row:last-child {
  border-bottom: 0;
}
.adm-agenda-n {
  min-width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #fdeaea;
  color: #a00000;
  font-weight: 800;
  display: grid;
  place-items: center;
  font-size: 0.9rem;
}
.adm-agenda-t {
  flex: 1;
  color: #444;
  font-size: 0.9rem;
}

/* ---- Selects, toolbars & export bar ---- */
.adm-sel {
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  padding: 8px 10px;
  font: inherit;
  font-size: 0.85rem;
  color: #333;
}
.adm-sel:focus {
  outline: 2px solid #c5000033;
  border-color: var(--red);
}
.adm-cal-head {
  display: flex;
  gap: 8px;
  align-items: center;
  margin-bottom: 10px;
  flex-wrap: wrap;
}
.adm-cal-head select {
  flex: 1;
  min-width: 0;
}
.adm-tools {
  display: flex;
  gap: 8px;
  margin: 0 0 12px;
  flex-wrap: wrap;
}
.adm-search {
  flex: 1;
  min-width: 140px;
}
.adm-export {
  display: flex;
  gap: 10px;
  align-items: flex-end;
  flex-wrap: wrap;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  padding: 12px;
  margin: 0 0 16px;
}
.adm-export label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.72rem;
  color: #777;
  font-weight: 700;
}
.adm-exp-count {
  color: #888;
  font-size: 0.8rem;
}
@media (max-width: 600px) {
  .adm-tools {
    flex-direction: column;
  }
  .adm-search {
    width: 100%;
  }
  .adm-export {
    flex-direction: column;
    align-items: stretch;
  }
  .adm-export label {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

/* ---- Partners: transparent cards + grayscale→color hover ---- */
.ptr-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 30px 18px;
  align-items: center;
  justify-items: center;
}
.ptr {
  background: transparent !important; /* kill the white card */
  border: 0 !important; /* kill any border */
  box-shadow: none !important;
  padding: 8px 12px;
  display: grid;
  place-items: center;
  width: 100%;
}
.ptr img {
  max-width: 130px;
  max-height: 64px;
  width: auto;
  height: auto;
  object-fit: contain;
  filter: grayscale(100%); /* black & white by default */
  opacity: 0.8;
  transition:
    filter 0.45s ease,
    opacity 0.45s ease,
    transform 0.45s ease;
}
.ptr:hover img {
  filter: grayscale(0%); /* full brand colour on hover */
  opacity: 1;
  transform: scale(1.05);
}
.ptr span {
  display: none;
} /* safety: hide leftover placeholder text */

/* ---- Live blog cards (matches original evworldafrica.com/services look) ---- */
.lb-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition:
    transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1),
    box-shadow 0.3s;
}
.lb-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px -10px #00000025;
}
.lb-cover {
  display: block;
  aspect-ratio: 3/2;
  background: linear-gradient(135deg, #2a0a0a, #4a1010);
  overflow: hidden;
}
.lb-cover img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s;
}
.lb-card:hover .lb-cover img {
  transform: scale(1.05);
}
.lb-body {
  padding: 22px 24px 26px;
  display: flex;
  flex-direction: column;
  flex: 1;
}
.lb-meta {
  display: flex;
  gap: 18px;
  color: #888;
  font-size: 0.85rem;
  margin-bottom: 12px;
}
.lb-card h3 {
  color: #111;
  font-size: 1.15rem;
  line-height: 1.35;
  margin: 0 0 16px 0;
  flex: 1;
}
.lb-card h3 a {
  color: inherit;
  text-decoration: none;
}
.lb-card h3 a:hover {
  color: var(--red);
}
.lb-read {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--red);
  font-weight: 700;
  font-size: 0.95rem;
  text-decoration: none;
  transition: gap 0.3s;
}
.lb-read:hover {
  gap: 12px;
}
@media (max-width: 700px) {
  .lb-meta {
    font-size: 0.78rem;
    gap: 12px;
  }
  .lb-card h3 {
    font-size: 1.05rem;
  }
}


/* Blog Overlay Reader */
#blog-overlay {
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

#blog-overlay h1 {
  color: #111;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  line-height: 1.2;
  margin-bottom: 24px;
}

#blog-overlay img {
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

#close-blog-overlay:hover {
  background: var(--red-dk) !important;
  transform: translateX(-3px);
  transition: all 0.2s;
}


/* ---- FORCE FIX: Careers Page Anchor Scrolling ---- */
#internships,
#benefits,
#apply,
#open-roles {
  scroll-margin-top: 120px !important; /* Force clear header + extra breathing room */
  display: block; /* Ensure they are treated as block targets */
}

/* Specific override for the internship section which has inline padding */
#internships {
  scroll-margin-top: 140px !important; /* Compensate for the extra top padding in HTML */
}

/* ---- Team LinkedIn Icons & Clickable Photos ---- */
.mem-img-link {
  display: block;
  transition: transform 0.3s ease;
}
.mem-img-link:hover {
  transform: scale(1.03); /* Subtle zoom on hover */
}
.mem-social {
  margin-top: 12px;
}
.mem-social a {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #f0f0f0;
  color: #0077b5; /* LinkedIn Blue */
  transition: all 0.25s ease;
}
.mem-social a:hover {
  background: #0077b5;
  color: #fff;
  transform: translateY(-2px);
}


/* ---- Enhanced Blog Reader: Related Posts & Categories ---- */
.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
.related-card {
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 8px;
  overflow: hidden;
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  display: flex;
  flex-direction: column;
}
.related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 20px rgba(0,0,0,0.08);
  border-color: var(--red);
}
.related-card img {
  width: 100%;
  height: 140px;
  object-fit: cover;
}
.related-card-body {
  padding: 15px;
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}
.related-card h4 {
  font-size: 1rem;
  color: #111;
  margin: 0 0 8px 0;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.related-card span {
  font-size: 0.8rem;
  color: var(--red);
  font-weight: 700;
  text-transform: uppercase;
}

/* Category Pills */
.category-pills {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
}
.cat-pill {
  background: #f4f4f4;
  color: #555;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
  border: 1px solid transparent;
}
.cat-pill:hover {
  background: #fff;
  color: var(--red);
  border-color: var(--red);
  transform: translateY(-2px);
}


/* ---- Blog Share Buttons & Reading Time ---- */
.blog-share-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #f4f4f4;
  color: #555;
  transition: all 0.2s ease;
  border: none;
  cursor: pointer;
  text-decoration: none;
}
.blog-share-btn:hover {
  transform: translateY(-2px);
  color: #fff;
}
.blog-share-btn.linkedin:hover { background: #0077b5; }
.blog-share-btn.twitter:hover { background: #000000; } /* X is black now */
.blog-share-btn.whatsapp:hover { background: #25d366; }
.blog-share-btn.facebook:hover { background: #1877f2; }
.blog-share-btn.copy:hover { background: var(--red); }

.blog-share-btn svg {
  width: 16px;
  height: 16px;
  fill: currentColor;
}

/* Toast Notification for Copy Link */
#copyToast {
  position: fixed;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(100px);
  background: #333;
  color: #fff;
  padding: 12px 24px;
  border-radius: 30px;
  font-size: 0.9rem;
  z-index: 9999;
  opacity: 0;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  pointer-events: none;
  box-shadow: 0 4px 12px rgba(0,0,0,0.15);
}
#copyToast.show {
  transform: translateX(-50%) translateY(0);
  opacity: 1;
}

/* ---- Blog Card Category Badge ---- */
.lb-cat-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: var(--red);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  padding: 4px 10px;
  border-radius: 4px;
  z-index: 2;
  pointer-events: none; /* Let clicks pass through to the link */
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
}








about.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    <title>About Us | EV World Africa</title>
    <meta
      name="description"
      content="EV World Africa: our goals, mission and vision, services, gallery, team, partners and testimonials. The leading advocate for sustainable transportation in Africa."
    />
    <!-- Social Share Preview -->
    <meta property="og:type" content="website" />
    <meta property="og:url" content="https://evworldafrica.com/about.html" />
    <meta property="og:title" content="About Us | EV World Africa" />
    <meta property="og:description" content="Our goals, mission, vision, and the team behind Africa's electric mobility revolution." />
    <meta property="og:image" content="https://evworldafrica.com/assets/about-social-preview.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="ev-style.css" />
  </head>
  <body>
    <header class="hd" id="hd">
      <div class="wrap hd-in">
        <a class="logo" href="ev-index.html" aria-label="EV World Africa home">
          <svg
            viewBox="0 0 66 40"
            fill="none"
            stroke="#fff"
            stroke-width="4"
            aria-hidden="true"
          >
            <path
              d="M22 4H8L2 36h14l2-8H10l2-8h8l2-8h-8l1-4h9z"
              fill="#fff"
              stroke="none"
            />
            <path
              d="M30 4h9l-4 20 10-20h9L40 36h-9z"
              fill="#fff"
              stroke="none"
            />
          </svg>
          <b>EV WORLD<br />AFRICA</b>
        </a>
        <button id="mb" aria-expanded="false" aria-label="Toggle menu">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <ul class="nav">
          <li><a href="ev-index.html">Home</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              About Us
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="about.html#top">About the Company</a></li>
              <li><a href="advisory.html">Advisory Board of Directors</a></li>
              <li><a href="about.html#CoreValue">Core Values</a></li>
              <li><a href="about.html#gallery">Gallery</a></li>
              <li><a href="about.html#Testimonial">Testimonial</a></li>
            </ul>
          </li>
          <li><a href="blog.html">Blog</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              Services
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="services.html#our-services">Our Services</a></li>
              <li><a href="services.html#solutions">EV World Solutions</a></li>
              <li>
                <a href="services.html#consultancy">Technical Consultancy</a>
              </li>
              <li>
                <a href="services.html#training"
                  >Training and Capacity Building</a
                >
              </li>
              <li><a href="services.html#academy">EV Academy</a></li>
              <li>
                <a href="services.html#randd">Research &amp; Development</a>
              </li>
            </ul>
          </li>
          <li><a href="careers.html">Career</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
    </header>

    <main>
      <section
        class="ph"
        id="top"
        style="--ph-img: url(&quot;assets/about-hero.webp&quot;)"
      >
        <div class="wrap ph-in fu"><h1>About Us</h1></div>
      </section>

      <section class="ab-intro fu">
        <div class="wrap ab-grid">
          <div class="ab-logo" aria-hidden="true">
            <svg viewBox="0 0 66 40" fill="currentColor">
              <path d="M22 4H8L2 36h14l2-8H10l2-8h8l2-8h-8l1-4h9z" />
              <path d="M30 4h9l-4 20 10-20h9L40 36h-9z" />
            </svg>
            <b>EV WORLD<br />AFRICA</b>
          </div>
          <div>
            <h2>The Leading advocate in sustainable solutions</h2>
            <p>
              EV World Africa is a leading advocate and provider of sustainable
              transportation solutions across Africa. It is dedicated to
              spearheading the electric vehicle revolution in Africa.
            </p>
            <p>
              With a decade of experience in the electric mobility industry, we
              are transforming how people and businesses move by accelerating
              the adoption of electric vehicles (EVs) and developing innovative
              charging infrastructure.
            </p>
          </div>
        </div>
      </section>

      <section class="vm fu">
        <div class="wrap">
          <h2>Our Vision &amp; Mission</h2>
          <div class="vm-grid">
            <div>
              <h3>Goals</h3>
              <p>
                To accelerate the transition to sustainable mobility in Africa
                by delivering innovative electric vehicle solutions, deploying
                reliable charging infrastructure, and providing expert advisory
                and capacity-building services. We aim to lead the e-mobility
                ecosystem by driving policy alignment, promoting local
                manufacturing, and enabling inclusive, data-driven
                electrification strategies that support Africa&rsquo;s climate
                and development goals.
              </p>
            </div>
            <div>
              <h3>Mission</h3>
              <p>
                To accelerate the transition towards sustainable mobility by
                promoting the adoption of electric vehicles by creating a future
                where clean and efficient electric vehicles dominate the African
                roads, reducing carbon emissions and improving air quality.
              </p>
              <h3>Vision</h3>
              <p>
                Africa moves on clean, connected electric mobility&mdash;powered
                by integrated energy and intelligent infrastructure.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- What We Do (rendered from SVCS list in ev-script.js) -->
      <section class="band-g fu">
        <div class="wrap">
          <p class="lab-c">What We Do</p>
          <div class="sh-c">
            <h2>Comprehensive Electric Mobility Solutions</h2>
          </div>
          <div class="svc-grid" id="svcs-about"></div>
        </div>
      </section>

      <!-- Core Values (dropdown anchor #CoreValue) -->
      <section class="band-l fu" id="CoreValue">
        <div class="wrap">
          <p class="lab-c">Core Values</p>
          <div class="sh-c"><h2>What drives us</h2></div>
          <div class="svc-grid">
            <div class="svc rv">
              <h3>1. Sustainability</h3>
              <p>
                Reducing environmental impact through innovative mobility
                solutions.
              </p>
            </div>
            <div class="svc rv">
              <h3>2. Innovation</h3>
              <p>
                Leveraging cutting-edge technology to address Africa&rsquo;s
                unique challenges.
              </p>
            </div>
            <div class="svc rv">
              <h3>3. Partnership</h3>
              <p>Collaborating with stakeholders to drive lasting impact.</p>
            </div>
            <div class="svc rv">
              <h3>4. Excellence</h3>
              <p>
                Ensuring quality and reliability in every solution we deliver.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Gallery (images from GAL list in ev-script.js; dropdown anchor) -->
      <section class="band-g fu" id="gallery">
        <div class="wrap">
          <div class="sh-c"><h2>Gallery</h2></div>
          <div class="gal-grid"></div>
        </div>
      </section>

      <!-- Our Team -->
      <section class="band-l fu" id="team">
        <div class="wrap">
          <p class="lab-c">Our Team</p>
          <div class="sh-c"><h2>The Team Behind Our Services</h2></div>
                    <div class="team-grid">
            <!-- Seun Oluwalade -->
            <div class="mem rv">
              <a href="https://www.linkedin.com/in/seun-oluwalade-b84b5bb6/" target="_blank" rel="noopener" class="mem-img-link">
                <div class="mem-img">
                  <span>SO</span>
                  <img src="assets/Seun-Oluwalade-768x768.png" alt="Seun Oluwalade" loading="lazy" onerror="this.remove()" />
                </div>
              </a>
              <div class="mem-info">
                <h3>Seun Oluwalade</h3>
                <span class="role">Co-Founder and CEO</span>
                <p class="mem-social">
                  <a href="https://www.linkedin.com/in/seun-oluwalade-b84b5bb6/" target="_blank" rel="noopener" aria-label="Seun Oluwalade on LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                </p>
              </div>
            </div>

            <!-- Ajibola Olabintan -->
            <div class="mem rv">
              <a href="https://www.linkedin.com/in/ajibola-olabintan-aaaa5532/" target="_blank" rel="noopener" class="mem-img-link">
                <div class="mem-img">
                  <span>AO</span>
                  <img src="assets/ajibola.jpg" alt="Ajibola Olabintan" loading="lazy" onerror="this.remove()" />
                </div>
              </a>
              <div class="mem-info">
                <h3>Ajibola Olabintan</h3>
                <span class="role">Co-Founder</span>
                <p class="mem-social">
                  <a href="https://www.linkedin.com/in/ajibola-olabintan-aaaa5532/" target="_blank" rel="noopener" aria-label="Ajibola Olabintan on LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                </p>
              </div>
            </div>

            <!-- Michael Agbor -->
            <div class="mem rv">
              <a href="https://www.linkedin.com/in/agbormichael/" target="_blank" rel="noopener" class="mem-img-link">
                <div class="mem-img">
                  <span>MA</span>
                  <img src="assets/michael-agbor.jpg" alt="Michael Agbor" loading="lazy" onerror="this.remove()" />
                </div>
              </a>
              <div class="mem-info">
                <h3>Michael Agbor</h3>
                <span class="role">General Manager</span>
                <p class="mem-social">
                  <a href="https://www.linkedin.com/in/agbormichael/" target="_blank" rel="noopener" aria-label="Michael Agbor on LinkedIn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Partners -->
      <section class="band-g fu" id="partners">
        <div class="wrap">
          <p class="lab-c">Partners</p>
          <div class="sh-c">
            <h2>Our priceless and esteemed partners include</h2>
          </div>
          <div class="ptr-grid">
            <!-- Transparent PNG logos, named partner1.png ... partner13.png.
                 Any file you haven't dropped yet is auto-hidden by onerror. -->
            <div class="ptr">
              <img
                src="assets/partner-logo_1-300x143.png"
                alt="AMP"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_2-300x143.png"
                alt="ATI"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_3-300x143.png"
                alt="Electric Mobility Centre"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_4-300x143.png"
                alt="Polanco"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_5-300x143.png"
                alt="Mayfair Autos"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_6-300x143.png"
                alt="Association Partner"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_7-300x143.png"
                alt="Renewable Lifestyle Engineering"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_8-300x143.png"
                alt="Manifold"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_9-300x143.png"
                alt="MGL Microgrid Labs"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_10-300x143.png"
                alt="Uffizio"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_11-300x143.png"
                alt="Enviabile Transport"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_12-300x143.png"
                alt="Teltonika"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
            <div class="ptr">
              <img
                src="assets/partner-logo_13-300x143.png"
                alt="Decibels"
                loading="lazy"
                onerror="this.closest('.ptr').remove()"
              />
            </div>
          </div>
        </div>
      </section>

      <!-- Why Choose Us + stats -->
      <section class="whyband fu">
        <div class="wrap">
          <p class="lab-d">Why Choose Us</p>
          <h2>Why Choose EV World Africa?</h2>
          <div class="why-grid">
            <div>
              <h3>Proven Expertise</h3>
              <ul>
                <li>
                  Over 10 years of experience in delivering EV and charging
                  infrastructure projects across Africa.
                </li>
                <li>
                  Deep knowledge of Africa&rsquo;s unique mobility challenges
                  and opportunities.
                </li>
              </ul>
            </div>
            <div>
              <h3>Comprehensive Solutions</h3>
              <ul>
                <li>
                  End-to-end support, from feasibility studies to infrastructure
                  deployment and fleet management.
                </li>
                <li>
                  Design, Operation and maintenance of EV-Engineering,
                  Procurements and Constructions.
                </li>
              </ul>
            </div>
            <div>
              <h3>Strategic Partnerships</h3>
              <ul>
                <li>
                  Collaborations with global EV manufacturers, local
                  governments, and renewable energy providers.
                </li>
              </ul>
            </div>
            <div>
              <h3>Sustainability Commitment</h3>
              <ul>
                <li>
                  Alignment with global climate goals, including the Paris
                  Agreement and UN Sustainable Development Goals.
                </li>
              </ul>
            </div>
            <div>
              <h3>Market Reach</h3>
              <ul>
                <li>
                  Projects successfully executed in Nigeria, Kenya, Ghana, South
                  Africa, and beyond.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section class="stats" id="stats" hidden>
        <div class="wrap st-grid"></div>
      </section>

      <!-- Testimonials (real quotes from ev-script.js; dropdown anchor #Testimonial) -->
      <section class="band-l ts-sec" id="Testimonial">
        <div class="wrap">
          <p class="lab-c">Testimonials</p>
          <div class="sh-c"><h2>What Our Clients Say About Us</h2></div>
          <div class="ts-grid"></div>
        </div>
      </section>
    </main>

    <!-- ===== Contact band (grey, like live site) ===== -->
    <section class="ct">
      <div class="wrap ct-grid">
        <h2 class="fly-up">Contact</h2>
        <p class="fly-up">
          Block 8, Plot 5A, Wumego Crescent, off Christ Avenue, Lekki Phase 1,
          Lagos, Nigeria.
        </p>
        <div class="fly-up">
          <a class="mail" href="mailto:hello@evworldafrica.com"
            >hello@evworldafrica.com</a
          >
          <p>+234 (812) 515-6465<br />+234 (708) 774-2154</p>
        </div>
        <div class="fly-up">
          <p class="soc-t">Socials</p>
          <div class="socs">
            <a
              href="https://www.linkedin.com/company/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2zM8.2 8h4.4v2h.06c.61-1.16 2.1-2.38 4.33-2.38 4.63 0 5.48 3.05 5.48 7.02v8.16h-4.6v-7.24c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81v7.37H8.2z"
                /></svg
            ></a>
            <a
              href="https://www.instagram.com/evworldafrica/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" /></svg
            ></a>
            <a
              href="https://x.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="X"
              ><svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                /></svg
            ></a>
            <a
              href="https://www.youtube.com/@evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"
                /></svg
            ></a>
            <a
              href="https://www.facebook.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.7v8z"
                /></svg
            ></a>
          </div>
        </div>
      </div>
    </section>

    <footer class="ft">
      <div class="wrap">
        <p class="fly-up">
          &copy; <span id="yr">2026</span> EV World Africa. All rights reserved.
        </p>
        <p class="fly-up">
          <a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp;
          <a href="terms.html">Terms</a> &nbsp;·&nbsp;
          <a href="sitemap.html">Site Map</a>
        </p>
      </div>
    </footer>

    <div
      class="wa-panel"
      id="waPanel"
      role="dialog"
      aria-label="Chat on WhatsApp"
    >
      <header>Start a Conversation</header>
      <p>
        Hi! Click one of our members below to chat on <b>WhatsApp</b>. The team
        typically replies in a few minutes.
      </p>
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%20EV%20World%20Africa%2C%20I%20need%20support."
        target="_blank"
        rel="noopener"
        ><span class="av">S</span> Support Team</a
      >
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%2C%20I%20would%20like%20to%20book%20a%20test%20drive."
        target="_blank"
        rel="noopener"
        ><span class="av">T</span> Test Drive</a
      >
    </div>
    <div class="wa">
      <div class="wa-tip">Need Help?<b>Chat with us</b></div>
      <button class="wa-btn" id="waBtn" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        </svg>
      </button>
    </div>

    <dialog class="gal-dlg">
      <div class="gal-top">
        <span class="gal-count" id="galCount">1 / 1</span>
        <div class="gal-tools">
          <button class="gal-close" aria-label="Close gallery">&times;</button>
        </div>
      </div>
      <div class="gal-box">
        <button class="gal-nav gal-prev" aria-label="Previous photo">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>
        <img src="" alt="" />
        <button class="gal-nav gal-next" aria-label="Next photo">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
          >
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </dialog>
    <script src="ev-script.js"></script>
  </body>
</html>











careers.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    <title>Careers | EV World Africa</title>
    <meta
      name="description"
      content="Join the EV World Africa team. Explore career opportunities in electric mobility, charging infrastructure, and sustainable transport."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="ev-style.css" />
  </head>
  <body>
    <header class="hd" id="hd">
      <div class="wrap hd-in">
        <a class="logo" href="ev-index.html" aria-label="EV World Africa home">
          <svg
            viewBox="0 0 66 40"
            fill="none"
            stroke="#fff"
            stroke-width="4"
            aria-hidden="true"
          >
            <path
              d="M22 4H8L2 36h14l2-8H10l2-8h8l2-8h-8l1-4h9z"
              fill="#fff"
              stroke="none"
            />
            <path
              d="M30 4h9l-4 20 10-20h9L40 36h-9z"
              fill="#fff"
              stroke="none"
            />
          </svg>
          <b>EV WORLD<br />AFRICA</b>
        </a>
        <button id="mb" aria-expanded="false" aria-label="Toggle menu">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <ul class="nav">
          <li><a href="ev-index.html">Home</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              About Us
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="about.html">About the Company</a></li>
              <li><a href="advisory.html">Advisory Board of Directors</a></li>
              <li><a href="about.html#CoreValue">Core Values</a></li>
              <li><a href="about.html#gallery">Gallery</a></li>
              <li><a href="about.html#Testimonial">Testimonial</a></li>
            </ul>
          </li>
          <li><a href="blog.html">Blog</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              Services
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="services.html#our-services">Our Services</a></li>
              <li><a href="services.html#solutions">EV World Solutions</a></li>
              <li>
                <a href="services.html#consultancy">Technical Consultancy</a>
              </li>
              <li>
                <a href="services.html#training"
                  >Training and Capacity Building</a
                >
              </li>
              <li><a href="services.html#academy">EV Academy</a></li>
              <li>
                <a href="services.html#randd">Research &amp; Development</a>
              </li>
            </ul>
          </li>
          <li><a href="careers.html">Career</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
    </header>

    <main>
      <section
        class="ph"
        style="--ph-img: url(&quot;assets/careers-hero.webp&quot;)"
      >
        <div class="wrap ph-in fu">
          <h1>Careers</h1>
          <p>Join the team powering Africa's electric mobility revolution.</p>
        </div>
      </section>

      <!-- Culture / Why Work With Us -->
      <section class="band-l fu">
        <div class="wrap">
          <div class="career-intro">
            <p class="lab-c">Why EV World Africa?</p>
            <h2 style="color: #111; margin-bottom: 16px">
              Build the future of transport
            </h2>
            <p>
              We are a fast-growing team of engineers, consultants, and
              advocates building the infrastructure, skills, and policies needed
              for a clean transportation future in Africa. If you are passionate
              about sustainability, technology, and impact, we want to hear from
              you.
            </p>
          </div>
        </div>
      </section>

      <!-- Open Roles -->
      <section class="band-g fu" id="open-roles">
        <div class="wrap">
          <p class="lab-c">Current Openings</p>
          <div class="sh-c"><h2>Join our team</h2></div>

          <!-- This is the only part that changes: the JS will inject jobs here -->
          <div class="job-grid" id="jobGrid">
            <p style="text-align: center; color: var(--mut); padding: 40px">
              Loading job openings...
            </p>
          </div>
        </div>
      </section>

      <!-- Internship Opportunities -->
      <section
        class="band-l fu"
        id="internships"
        style="padding-top: 40px; padding-bottom: 80px"
      >
        <div class="wrap">
          <p class="lab-c">Early Career</p>
          <div class="sh-c"><h2>Internships &amp; Graduate Pipeline</h2></div>
          <div class="grid">
            <div class="card-l hov">
              <div class="si">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                  <path d="M6 12v5c0 1 3 3 6 3s6-2 6-3v-5" />
                </svg>
              </div>
              <h3>EV Technology Intern</h3>
              <p>
                Hands-on training in EV charging systems, fleet electrification,
                and battery operations through the EV World Africa Training
                Academy. Open to recent graduates and final-year students.
              </p>
            </div>
            <div class="card-l hov">
              <div class="si">
                <svg
                  width="36"
                  height="36"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <h3>Community Advocacy Intern</h3>
              <p>
                Support the Nigerian EV Youth &amp; Women Community with event
                coordination, social media, and mentorship programs. Ideal for
                those passionate about gender equity in e-mobility.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Benefits -->
      <section class="band-g fu" id="benefits">
        <div class="wrap">
          <p class="lab-c">Why Join Us?</p>
          <div class="sh-c"><h2>Growth, Impact &amp; Purpose</h2></div>
          <div class="grid">
            <div class="card-d hov">
              <h3>🎓 Continuous Learning</h3>
              <p>
                Access to the EV World Academy, technical certifications, and
                industry conferences.
              </p>
            </div>
            <div class="card-d hov">
              <h3>🌍 Real-World Impact</h3>
              <p>
                Directly contribute to Nigeria's clean transportation future and
                sustainable mobility goals.
              </p>
            </div>
            <div class="card-d hov">
              <h3>🤝 Collaborative Culture</h3>
              <p>
                Work alongside engineers, policymakers, and advocates in a
                diverse, inclusive environment.
              </p>
            </div>
            <div class="card-d hov">
              <h3>⚡ Innovation First</h3>
              <p>
                Pilot cutting-edge EV technologies, from DC fast chargers to
                battery swapping systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- Application Process -->
      <section class="band-l fu" id="apply">
        <div class="wrap">
          <p class="lab-c">Process</p>
          <div class="sh-c"><h2>How to Apply</h2></div>
          <div
            class="grid"
            style="
              grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
              text-align: center;
            "
          >
            <div>
              <div class="num" style="margin: 0 auto 12px">1</div>
              <h3>Browse Roles</h3>
              <p style="color: var(--mut); font-size: 0.9rem">
                Explore open positions and internships above.
              </p>
            </div>
            <div>
              <div class="num" style="margin: 0 auto 12px">2</div>
              <h3>Submit Application</h3>
              <p style="color: var(--mut); font-size: 0.9rem">
                Fill out our secure form with your CV link.
              </p>
            </div>
            <div>
              <div class="num" style="margin: 0 auto 12px">3</div>
              <h3>Review &amp; Interview</h3>
              <p style="color: var(--mut); font-size: 0.9rem">
                Our team reviews applications within 5 business days.
              </p>
            </div>
            <div>
              <div class="num" style="margin: 0 auto 12px">4</div>
              <h3>Offer &amp; Onboard</h3>
              <p style="color: var(--mut); font-size: 0.9rem">
                Join the team powering Africa's EV revolution.
              </p>
            </div>
          </div>
        </div>
      </section>

      <!-- General Application CTA -->
      <section class="cta fu">
        <div class="wrap">
          <h2>Don't see your role?</h2>
          <p>
            We are always looking for talented individuals who share our vision.
            Send us your CV and let us know how you can contribute to the future
            of electric mobility in Africa.
          </p>
          <button
            type="button"
            class="btn ghost apply-btn"
            data-role="General Application"
          >
            Send Open Application
          </button>
        </div>
      </section>
    </main>

    <!-- ===== In-page application form (header + footer remain visible) ===== -->
    <section class="app-view" id="appView" hidden>
      <div class="wrap">
        <button class="back-btn" id="appBackBtn">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          >
            <path d="M15 6l-6 6 6 6" />
          </svg>
          Back to all roles
        </button>
        <div class="app-card">
          <h3>Apply for <span id="appRole">this role</span></h3>
          <p class="app-sub">
            Fill in your details and paste a link to your CV (Google Drive,
            LinkedIn or portfolio). We review every application.
          </p>
          <form id="appForm" class="app-form">
            <label
              >Full name<input
                type="text"
                name="name"
                required
                maxlength="80"
                placeholder="Your name"
            /></label>
            <label
              >Email<input
                type="email"
                name="email"
                required
                maxlength="120"
                placeholder="you@example.com"
            /></label>
            <label
              >Phone (optional)<input
                type="tel"
                name="phone"
                maxlength="30"
                placeholder="+234..."
            /></label>
            <label
              >CV / portfolio link<input
                type="url"
                name="cv_link"
                maxlength="300"
                placeholder="https://drive.google.com/... or LinkedIn"
            /></label>
            <label
              >Why you? (optional)<textarea
                name="message"
                rows="3"
                maxlength="2000"
                placeholder="A short note about your experience"
              ></textarea>
            </label>
            <!-- honeypot -->
            <input
              type="text"
              name="website"
              class="hp"
              tabindex="-1"
              autocomplete="off"
            />
            <button type="submit" class="btn" id="appSubmit">
              Submit application
            </button>
            <p id="appStatus" class="app-status"></p>
            <p class="app-alt">
              Prefer email?
              <a href="mailto:hello@evworldafrica.com?subject=Job%20Application"
                >hello@evworldafrica.com</a
              >
            </p>
          </form>
        </div>
      </div>
    </section>

    <!-- ===== Contact band ===== -->
    <section class="ct">
      <div class="wrap ct-grid">
        <h2 class="fly-up">Contact</h2>
        <p class="fly-up">
          Block 8, Plot 5A, Wumego Crescent, off Christ Avenue, Lekki Phase 1,
          Lagos, Nigeria.
        </p>
        <div class="fly-up">
          <a class="mail" href="mailto:hello@evworldafrica.com"
            >hello@evworldafrica.com</a
          >
          <p>+234 (812) 515-6465<br />+234 (708) 774-2154</p>
        </div>
        <div class="fly-up">
          <p class="soc-t">Socials</p>
          <div class="socs">
            <a
              href="https://www.linkedin.com/company/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2zM8.2 8h4.4v2h.06c.61-1.16 2.1-2.38 4.33-2.38 4.63 0 5.48 3.05 5.48 7.02v8.16h-4.6v-7.24c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81v7.37H8.2z"
                /></svg
            ></a>
            <a
              href="https://www.instagram.com/evworldafrica/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" /></svg
            ></a>
            <a
              href="https://x.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="X"
              ><svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                /></svg
            ></a>
            <a
              href="https://www.youtube.com/@evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"
                /></svg
            ></a>
            <a
              href="https://www.facebook.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.7v8z"
                /></svg
            ></a>
          </div>
        </div>
      </div>
    </section>

    <footer class="ft">
      <div class="wrap">
        <p class="fly-up">
          &copy; <span id="yr">2026</span> EV World Africa. All rights reserved.
        </p>
        <p class="fly-up">
          <a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp;
          <a href="terms.html">Terms</a> &nbsp;·&nbsp;
          <a href="sitemap.html">Site Map</a>
        </p>
      </div>
    </footer>

    <!-- ===== WhatsApp widget ===== -->
    <div
      class="wa-panel"
      id="waPanel"
      role="dialog"
      aria-label="Chat on WhatsApp"
    >
      <header>Start a Conversation</header>
      <p>
        Hi! Click one of our members below to chat on <b>WhatsApp</b>. The team
        typically replies in a few minutes.
      </p>
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%20EV%20World%20Africa%2C%20I%20need%20support."
        target="_blank"
        rel="noopener"
        ><span class="av">S</span> Support Team</a
      >
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%2C%20I%20would%20like%20to%20book%20a%20test%20drive."
        target="_blank"
        rel="noopener"
        ><span class="av">T</span> Test Drive</a
      >
    </div>
    <div class="wa">
      <div class="wa-tip">Need Help?<b>Chat with us</b></div>
      <button class="wa-btn" id="waBtn" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        </svg>
      </button>
    </div>

    <script src="ev-script.js"></script>

    <script>
      /* Load jobs from Supabase */
      (async () => {
        const CFG = {
          url: "https://xxshwafgckjmhnlvanal.supabase.co" /* PASTE SUPABASE URL */,
          key: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh4c2h3YWZnY2tqbWhubHZhbmFsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5NzMwNzYsImV4cCI6MjExMzU0OTA3Nn0.AYJ1QAjFD2Xepd_qS_txrYnZ5tHWIdu3lBHrmP7lbiQ" /* PASTE ANON PUBLIC KEY */,
        };
        const grid = document.getElementById("jobGrid");
        if (!CFG.url) {
          grid.innerHTML =
            '<p style="text-align:center; color:var(--mut);">Job listings are not configured yet.</p>';
          return;
        }

        try {
          const res = await fetch(
            `${CFG.url}/rest/v1/jobs?select=*&active=eq.true&order=order_index.asc,created_at.desc`,
            {
              headers: { apikey: CFG.key },
            },
          );
          const jobs = await res.json();

          if (!jobs.length) {
            grid.innerHTML =
              '<p style="text-align:center; color:var(--mut); padding:40px;">No job openings at this time. Check back soon!</p>';
            return;
          }

          grid.innerHTML = jobs
            .map(
              (j) => `
      <div class="job-card">
        <h3 class="job-title">${j.title}</h3>
        <div class="job-meta">
          <span>📍 ${j.location}</span>
          <span>💼 ${j.type}</span>
          <span>⚡ ${j.category}</span>
        </div>
        <p class="job-desc">${j.description}</p>
        <ul class="job-reqs">
          ${j.requirements
            .split("\n")
            .filter((r) => r.trim())
            .map((r) => `<li>${r.replace(/^[-•]\s*/, "")}</li>`)
            .join("")}
        </ul>
        <div class="job-footer">
          <button type="button" class="btn apply-btn" data-role="${j.title}">Apply Now</button>
        </div>
      </div>
    `,
            )
            .join("");

          /* Re-attach apply button handlers */
          document.querySelectorAll(".apply-btn").forEach((b) =>
            b.addEventListener("click", () => {
              document.getElementById("appRole").textContent = b.dataset.role;
              document.getElementById("appStatus").textContent = "";
              document.getElementById("appStatus").className = "app-status";
              document.getElementById("appForm").reset();
              document.getElementById("open-roles").hidden = true;
              document.getElementById("appView").hidden = false;
              window.scrollTo({ top: 0, behavior: "smooth" });
            }),
          );
        } catch (err) {
          grid.innerHTML =
            '<p style="text-align:center; color:#dc2626;">Could not load job openings. Please refresh.</p>';
        }
      })();
    </script>
  </body>
</html>










sitemap.html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="icon" href="/favicon.ico" type="image/x-icon">
    <title>Site Map | EV World Africa</title>
    <meta
      name="description"
      content="Complete site map of EV World Africa website. Find all pages and sections easily."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700;900&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="ev-style.css" />
  </head>
  <body>
    <header class="hd" id="hd">
      <div class="wrap hd-in">
        <a class="logo" href="ev-index.html" aria-label="EV World Africa home">
          <svg
            viewBox="0 0 66 40"
            fill="none"
            stroke="#fff"
            stroke-width="4"
            aria-hidden="true"
          >
            <path
              d="M22 4H8L2 36h14l2-8H10l2-8h8l2-8h-8l1-4h9z"
              fill="#fff"
              stroke="none"
            />
            <path
              d="M30 4h9l-4 20 10-20h9L40 36h-9z"
              fill="#fff"
              stroke="none"
            />
          </svg>
          <b>EV WORLD<br />AFRICA</b>
        </a>
        <button id="mb" aria-expanded="false" aria-label="Toggle menu">
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.4"
            stroke-linecap="round"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>
        </button>
        <ul class="nav">
          <li><a href="ev-index.html">Home</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              About Us
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="about.html">About the Company</a></li>
              <li><a href="advisory.html">Advisory Board of Directors</a></li>
              <li><a href="about.html#CoreValue">Core Values</a></li>
              <li><a href="about.html#gallery">Gallery</a></li>
              <li><a href="about.html#Testimonial">Testimonial</a></li>
            </ul>
          </li>
          <li><a href="blog.html">Blog</a></li>
          <li class="li-dd">
            <button class="dbtn" aria-expanded="false">
              Services
              <svg
                class="car"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
            <ul class="dd">
              <li><a href="services.html#our-services">Our Services</a></li>
              <li><a href="services.html#solutions">EV World Solutions</a></li>
              <li>
                <a href="services.html#consultancy">Technical Consultancy</a>
              </li>
              <li>
                <a href="services.html#training"
                  >Training and Capacity Building</a
                >
              </li>
              <li><a href="services.html#academy">EV Academy</a></li>
              <li>
                <a href="services.html#randd">Research &amp; Development</a>
              </li>
            </ul>
          </li>
          <li><a href="careers.html">Career</a></li>
          <li><a href="contact.html">Contact Us</a></li>
        </ul>
      </div>
    </header>

    <main>
      <section
        class="ph"
        style="--ph-img: url(&quot;assets/sitemap-hero.webp&quot;)"
      >
        <div class="wrap ph-in fu">
          <h1>Site Map</h1>
          <p>Complete guide to all pages and sections of EV World Africa.</p>
        </div>
      </section>

      <section
        class="band-l fu"
        style="padding-top: 60px; padding-bottom: 80px"
      >
        <div class="wrap">
                    <div class="sitemap-grid">
            <!-- Home -->
            <div class="sitemap-section">
              <h2><a href="ev-index.html">Home</a></h2>
              <ul>
                <li><a href="ev-index.html#hero">Hero Section</a></li>
                <li><a href="ev-index.html#stats">2025 Impact Stats</a></li>
                <li><a href="ev-index.html#highlights">Milestones & Highlights</a></li>
                <li><a href="ev-index.html#testimonials">Testimonials</a></li>
                <li><a href="ev-index.html#contact">Contact</a></li>
              </ul>
            </div>

            <!-- About Us -->
            <div class="sitemap-section">
              <h2><a href="about.html">About Us</a></h2>
              <ul>
                <li><a href="about.html#top">Introduction</a></li>
                <li><a href="about.html#CoreValue">Core Values</a></li>
                <li><a href="about.html#gallery">Gallery</a></li>
                <li><a href="about.html#team">Our Team</a></li>
                <li><a href="about.html#partners">Partners</a></li>
                <li><a href="about.html#Testimonial">Testimonials</a></li>
              </ul>
            </div>

            <!-- Advisory Board -->
            <div class="sitemap-section">
              <h2><a href="advisory.html">Advisory Board of Directors</a></h2>
              <ul>
                <li><a href="advisory.html">Board Members</a></li>
                <li><a href="report.html">2025 Milestone Report</a></li>
              </ul>
            </div>

            <!-- Services -->
            <div class="sitemap-section">
              <h2><a href="services.html">Services</a></h2>
              <ul>
                <li><a href="services.html#our-services">Our Services Overview</a></li>
                <li><a href="services.html#solutions">EV World Solutions</a></li>
                <li><a href="services.html#consultancy">Technical Consultancy</a></li>
                <li><a href="services.html#training">Training and Capacity Building</a></li>
                <li><a href="services.html#academy">EV Academy</a></li>
                <li><a href="services.html#randd">Research & Development</a></li>
              </ul>
            </div>

            <!-- Blog -->
            <div class="sitemap-section">
              <h2><a href="blog.html">Blog & Insights</a></h2>
              <ul>
                <li><a href="blog.html">All Articles</a></li>
              </ul>
            </div>

            <!-- Careers -->
            <div class="sitemap-section">
              <h2><a href="careers.html">Careers</a></h2>
              <ul>
                <li><a href="careers.html#open-roles">Current Openings</a></li>
                <li><a href="careers.html#internships">Internships</a></li>
                <li><a href="careers.html#benefits">Benefits & Perks</a></li>
                <li><a href="careers.html#apply">How to Apply</a></li>
              </ul>
            </div>

            <!-- Contact -->
            <div class="sitemap-section">
              <h2><a href="contact.html">Contact Us</a></h2>
              <ul>
                <li><a href="contact.html#info">Contact Information</a></li>
                <li><a href="contact.html#form">Send a Message</a></li>
                <li><a href="contact.html#map">Location Map</a></li>
              </ul>
            </div>

            <!-- Legal -->
            <div class="sitemap-section">
              <h2>Legal</h2>
              <ul>
                <li><a href="privacy.html">Privacy Policy</a></li>
                <li><a href="terms.html">Terms of Service</a></li>
                <li><a href="sitemap.html">Site Map</a></li>
              </ul>
            </div>

            <!-- Admin -->
            <div class="sitemap-section">
              <h2>Admin</h2>
              <ul>
                <li><a href="admin.html">Admin Dashboard</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>

    <section class="ct">
      <div class="wrap ct-grid">
        <h2 class="fly-up">Contact</h2>
        <p class="fly-up">
          Block 8, Plot 5A, Wumego Crescent, off Christ Avenue, Lekki Phase 1,
          Lagos, Nigeria.
        </p>
        <div class="fly-up">
          <a class="mail" href="mailto:hello@evworldafrica.com"
            >hello@evworldafrica.com</a
          >
          <p>+234 (812) 515-6465<br />+234 (708) 774-2154</p>
        </div>
        <div class="fly-up">
          <p class="soc-t">Socials</p>
          <div class="socs">
            <a
              href="https://www.linkedin.com/company/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="LinkedIn"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2zM8.2 8h4.4v2h.06c.61-1.16 2.1-2.38 4.33-2.38 4.63 0 5.48 3.05 5.48 7.02v8.16h-4.6v-7.24c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81v7.37H8.2z"
                /></svg
            ></a>
            <a
              href="https://www.instagram.com/evworldafrica/"
              target="_blank"
              rel="noopener"
              aria-label="Instagram"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <path d="M17.5 6.5h.01" /></svg
            ></a>
            <a
              href="https://x.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="X"
              ><svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"
                /></svg
            ></a>
            <a
              href="https://www.youtube.com/@evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="YouTube"
              ><svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"
                /></svg
            ></a>
            <a
              href="https://www.facebook.com/evworldafrica"
              target="_blank"
              rel="noopener"
              aria-label="Facebook"
              ><svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path
                  d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.7v8z"
                /></svg
            ></a>
          </div>
        </div>
      </div>
    </section>

    <footer class="ft">
      <div class="wrap">
        <p class="fly-up">
          &copy; <span id="yr">2026</span> EV World Africa. All rights reserved.
        </p>
        <p class="fly-up">
          <a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp;
          <a href="terms.html">Terms</a> &nbsp;·&nbsp;
          <a href="sitemap.html">Site Map</a>
        </p>
      </div>
    </footer>

    <div
      class="wa-panel"
      id="waPanel"
      role="dialog"
      aria-label="Chat on WhatsApp"
    >
      <header>Start a Conversation</header>
      <p>
        Hi! Click one of our members below to chat on <b>WhatsApp</b>. The team
        typically replies in a few minutes.
      </p>
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%20EV%20World%20Africa%2C%20I%20need%20support."
        target="_blank"
        rel="noopener"
        ><span class="av">S</span> Support Team</a
      >
      <a
        class="wa-row"
        href="https://wa.me/2348125156465?text=Hello%2C%20I%20would%20like%20to%20book%20a%20test%20drive."
        target="_blank"
        rel="noopener"
        ><span class="av">T</span> Test Drive</a
      >
    </div>
    <div class="wa">
      <div class="wa-tip">Need Help?<b>Chat with us</b></div>
      <button class="wa-btn" id="waBtn" aria-label="Chat on WhatsApp">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
          />
        </svg>
      </button>
    </div>

    <script src="ev-script.js"></script>
  </body>
</html>



ev-script.js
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
  const btn = e.target.closest('.dbtn');
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  const li = btn.closest('.li-dd');
  if (!li) return;
  const isOpen = li.classList.contains('open');
  document.querySelectorAll('.li-dd.open').forEach(openLi => {
    if (openLi !== li) {
      openLi.classList.remove('open');
      const otherBtn = openLi.querySelector('.dbtn');
      if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
    }
  });
  li.classList.toggle('open');
  btn.setAttribute('aria-expanded', !isOpen);
});

// 3. CLOSE MENU WHEN A LINK IS CLICKED
document.addEventListener('click', (e) => {
  const link = e.target.closest('.nav a');
  if (!link) return;
  if (hd.classList.contains('m-open')) {
    hd.classList.remove('m-open');
    if (mb) mb.setAttribute('aria-expanded', 'false');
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

/* Scroll reveal */
window._io=null;
if(!calm && "IntersectionObserver" in window){
  window._io=new IntersectionObserver(es=>es.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add("in");window._io.unobserve(en.target);}
  }),{threshold:.12});
  $$(".rv, .fly-left, .fly-right, .fly-up, .fu").forEach(el=>window._io.observe(el));
}else $$(".rv,.fu,.fly-left,.fly-right,.fly-up").forEach(el=>el.classList.add("in"));

/* Hero video */
const vid=$(".hero-vid");
if(vid){
  const fail=()=>$("#hero").classList.add("no-vid");
  const ok=()=>$("#hero").classList.remove("no-vid");
  vid.addEventListener("error",fail,true);
  vid.addEventListener("loadeddata",ok);
  if(calm){vid.removeAttribute("autoplay");vid.pause();fail();}
  else{
    setTimeout(()=>{if(vid.readyState===0)fail();},3500);
    document.addEventListener("visibilitychange",()=>document.hidden?vid.pause():vid.play().catch(()=>{}));
  }
}

/* WhatsApp panel */
const waBtn=$("#waBtn");
if(waBtn)waBtn.addEventListener("click",e=>{e.stopPropagation();const wp=$("#waPanel");if(wp)wp.classList.toggle("open");});

/* About picture slider */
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

  const mkArrow=dir=>{
    const b=document.createElement("button");b.type="button";b.className="ps-arrow "+(dir<0?"ps-prev":"ps-next");
    b.setAttribute("aria-label",dir<0?"Previous photo":"Next photo");
    b.innerHTML=dir<0?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>'
                     :'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>';
    b.addEventListener("click",e=>{e.stopPropagation();goP(i+dir);autoP();});
    ps.append(b);
  };
  if(ims.length>1){mkArrow(-1);mkArrow(1);}

  let sx=0,sy=0,st=0,moved=false;
  ps.addEventListener("pointerdown",e=>{sx=e.clientX;sy=e.clientY;st=Date.now();moved=false;clearInterval(t);});
  ps.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8)moved=true;});
  ps.addEventListener("pointerup",e=>{
    if(e.target.closest(".pdots, .ps-arrow")){autoP();return;}
    const dx=e.clientX-sx,dy=e.clientY-sy,dt=Date.now()-st;
    if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){goP(dx<0?i+1:i-1);autoP();return;}
    if(moved||dt>600){autoP();return;}
    const r=ps.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;
    if(x<0.28)goP(i-1);
    else if(x>0.72)goP(i+1);
    else openLb(i);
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

/* ---- Editable content: stats + testimonials ---- */
const STATS=[
  ["Home Stations",120,"+"],
  ["Commercial Systems",35,"+"],
  ["Public Chargers",50,"+"],
  ["Professionals Trained",300,"+"]
];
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

/* ---- Testimonials carousel ---- */
const initialsOf=n=>n.replace(/^(Mr\.?|Mrs\.?|Barr\.?|Dr\.?)\s+/,"").split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const STAR='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.2l7.1-.6z"/></svg>';
$$(".ts-sec").forEach(sec=>{
  sec.hidden = false;
  if(!TESTIMONIALS.length) {
    const host = $(".ts-grid", sec);
    if (host) host.innerHTML = '<p style="text-align:center;color:var(--mut);padding:40px;">No testimonials yet.</p>';
    return;
  }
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

/* ---- About gallery ---- */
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

/* ---- About page: "What We Do" ---- */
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

/* ---- Milestone Report viewer ---- */
const REPORT_PDF="assets/EV-World-Africa-Milestone-Report-2025_.pdf";
const REPORT_PAGES=[
  "https://evworldafrica.com/wp-content/uploads/2025/04/EV-World-Africa-Milestone-Report-2025_compressed_page-0001-725x1024.jpg"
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

/* ---- Stagger footer animations ---- */
$$(".ct-grid, .ft .wrap").forEach(container => {
  [...container.children].forEach((child, index) => {
    child.style.transitionDelay = (index * 0.25) + 's';
  });
});

/* ---- Number the items inside every .fu section ---- */
$$(".fu").forEach(sec=>{
  $$(":is(h1,h2,h3,h4,p,li,.btn,.svc-img,.rd-card,.fitem,.qcard)",sec)
    .forEach((el,i)=>el.style.setProperty("--i",Math.min(i,13)));
});

/* Services page: auto-attach a card icon */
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

/* ---- Blog CMS ---- */
const BLOG_SEED = [];
const blogGrid = document.getElementById('blog-grid');
const blogList = document.getElementById('blogList');
const blogHero = document.getElementById('blogHero');
const articleView = document.getElementById('articleView');
const backBtn = document.getElementById('backBtn');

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
    const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
      headers: { apikey: EV_CONFIG.supabaseKey }
    });
    const posts = await r.json();
    if (!Array.isArray(posts) || !posts.length) return null;

    const postsWithCounts = await Promise.all(posts.map(async (p) => {
      try {
        const cRes = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments?post_id=eq.${encodeURIComponent(p.title)}&approved=eq.true&select=id`, {
          headers: { apikey: EV_CONFIG.supabaseKey, Prefer: 'count=exact' }
        });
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
  const dataTitle = encodeURIComponent(p.title);
  const count = p.commentCount || 0;
  const commentText = count === 1 ? '1 Comment' : `${count} Comments`;
  const category = p.category || 'News';
  
  return `
    <article class="lb-card rv" style="transition-delay:${idx * 100}ms">
      <a class="lb-cover" href="javascript:void(0)" data-post-title="${dataTitle}" aria-label="Read: ${safeTitle}">
        <img src="${p.cover}" alt="${safeTitle}" loading="lazy" onerror="this.style.display='none'">
        <!-- Category Badge Overlay -->
        <span class="lb-cat-badge">${esc(category)}</span>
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
  const posts = live || (typeof BLOG_SEED !== 'undefined' && BLOG_SEED.length ? BLOG_SEED.slice(0, count).map(normalizePost) : []);
  if (!posts.length) {
    container.innerHTML = '<p class="adm-empty">No posts yet.</p>';
    return;
  }
  container.innerHTML = posts.map((p, i) => blogCardHTML(p, i)).join('');
  if (window._io) $$('.lb-card.rv', container).forEach(el => window._io.observe(el));
  else $$('.lb-card.rv', container).forEach(el => el.classList.add('in'));
}

/* blog.html: full list */
if (blogGrid) {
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

/* Open article in-page */
window.openBlogPost = function (postOrIndex) {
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
  
  // Reading Time
  const textContent = post.content ? post.content.replace(/<[^>]*>/g, '') : '';
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  const readTimeEl = document.getElementById('dlgReadTime');
  if (readTimeEl) readTimeEl.textContent = `• ${readingTime} min read`;

  // Share Buttons
  const shareBar = document.getElementById('blogShareBar');
  if (shareBar) {
    const currentUrl = window.location.href;
    const encodedTitle = encodeURIComponent(post.title);
    const encodedUrl = encodeURIComponent(currentUrl);
    shareBar.innerHTML = `
      <span style="font-size: 0.85rem; color: #888; font-weight: 600; margin-right: 5px;">Share:</span>
      <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}" target="_blank" class="blog-share-btn linkedin" aria-label="Share on LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
      <a href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" class="blog-share-btn twitter" aria-label="Share on X"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
      <a href="https://wa.me/?text=${encodedTitle}%20${encodedUrl}" target="_blank" class="blog-share-btn whatsapp" aria-label="Share on WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
      <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" class="blog-share-btn facebook" aria-label="Share on Facebook"><svg viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
      <button onclick="navigator.clipboard.writeText('${currentUrl}').then(() => { const t = document.createElement('div'); t.id = 'copyToast'; t.textContent = 'Link copied!'; document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2000); })" class="blog-share-btn copy" aria-label="Copy Link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
    `;
  }

  if (blogHero) blogHero.hidden = true;
  if (blogList) blogList.hidden = true;
  if (articleView) articleView.hidden = false;
  window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  loadComments(post.title);
  
  // Load Related Posts
  loadRelatedContent(post);
};

/* ---- NEW: Load Related Posts & Category Pills ---- */
async function loadRelatedContent(currentPost) {
  const container = document.getElementById('relatedPostsContainer');
  const grid = document.getElementById('relatedPostsGrid');
  const catContainer = document.getElementById('categoryNavContainer');
  const catPills = document.getElementById('categoryPills');
  if (!container || !grid) return;

  grid.innerHTML = '<p style="color:#888; font-size:0.9rem;">Loading related articles...</p>';
  container.style.display = 'block';
  
  let relatedPosts = [];
  if (EV_CONFIG.supabaseUrl) {
    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&category=eq.${encodeURIComponent(currentPost.category)}&published=eq.true&order=created_at.desc&limit=4`, {
        headers: { apikey: EV_CONFIG.supabaseKey }
      });
      const data = await res.json();
      relatedPosts = (Array.isArray(data) ? data : []).filter(p => p.title !== currentPost.title);
      if (relatedPosts.length < 3) {
        const limit = 4 - relatedPosts.length;
        const res2 = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc&limit=${limit}`, {
           headers: { apikey: EV_CONFIG.supabaseKey }
        });
        const data2 = await res2.json();
        const extras = (Array.isArray(data2) ? data2 : []).filter(p => p.title !== currentPost.title && !relatedPosts.find(rp => rp.title === p.title));
        relatedPosts = [...relatedPosts, ...extras];
      }
    } catch (e) { console.warn("Failed to fetch related posts", e); }
  }
  
  if (relatedPosts.length === 0 && typeof BLOG_SEED !== 'undefined' && BLOG_SEED.length > 0) {
     relatedPosts = BLOG_SEED.filter(p => p.title !== currentPost.title).slice(0, 3);
  }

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

  if (catContainer && catPills) {
    const categories = ['Policy & Regulation', 'Fleet & Mobility', 'Sustainability', 'Training & Skills', 'Advocacy'];
    if (currentPost.category && !categories.includes(currentPost.category)) categories.unshift(currentPost.category);
    catPills.innerHTML = categories.map(cat => `<a href="blog.html" class="cat-pill">${cat}</a>`).join('');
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
  const waBtn = document.getElementById('waDiscussBtn');
  waBtn.href = `https://wa.me/2348125156465?text=${encodeURIComponent("Hello EV World Africa, I just read '" + postId + "' and wanted to discuss it.")}`;
  if (!EV_CONFIG.supabaseUrl) { list.innerHTML = '<p>Comments are currently disabled.</p>'; return; }
  fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments?post_id=eq.${encodeURIComponent(postId)}&approved=eq.true&order=created_at.desc`, {
    headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}` }
  }).then(r => r.json()).then(comments => {
    list.innerHTML = '';
    if (comments.length === 0) { list.innerHTML = '<p>No comments yet. Be the first to share your thoughts!</p>'; return; }
    comments.forEach(c => {
      const item = document.createElement('div'); item.className = 'comment-item';
      const meta = document.createElement('div'); meta.className = 'comment-meta';
      const author = document.createElement('span'); author.className = 'comment-author'; author.textContent = c.name;
      const date = document.createElement('span'); date.className = 'comment-date'; date.textContent = new Date(c.created_at).toLocaleDateString();
      meta.appendChild(author); meta.appendChild(date);
      const text = document.createElement('p'); text.className = 'comment-text'; text.textContent = c.comment;
      item.appendChild(meta); item.appendChild(text); list.appendChild(item);
    });
  }).catch(() => { list.innerHTML = '<p>Could not load comments.</p>'; });
}

const commentForm = document.getElementById('commentForm');
if (commentForm) {
  commentForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const status = document.getElementById('commentStatus');
    status.textContent = ''; status.className = 'comment-status';
    if (commentForm.website.value) return;
    const lastComment = localStorage.getItem('lastCommentTime');
    if (lastComment && Date.now() - parseInt(lastComment) < 30000) { status.textContent = 'Please wait 30 seconds before posting another comment.'; status.className = 'comment-status error'; return; }
    const name = commentForm.name.value.trim(); const comment = commentForm.comment.value.trim();
    if (name.length < 2 || comment.length < 5) { status.textContent = 'Name must be at least 2 characters and comment at least 5 characters.'; status.className = 'comment-status error'; return; }
    if (!EV_CONFIG.supabaseUrl) { status.textContent = 'Supabase is not configured.'; status.className = 'comment-status error'; return; }
    status.textContent = 'Posting...';
    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_comments`, {
        method: 'POST', headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ post_id: document.getElementById('dlgTitle').textContent, name: name, comment: comment })
      });
      if (res.ok) { status.textContent = 'Comment submitted! It will appear once approved by our team.'; status.className = 'comment-status success'; commentForm.reset(); localStorage.setItem('lastCommentTime', Date.now()); }
      else throw new Error('Failed to post');
    } catch (err) { status.textContent = 'Failed to post comment. Please try again.'; status.className = 'comment-status error'; }
  });
}

/* Re-number stagger */
$$(".fu").forEach(sec => {
  $$(":is(h1,h2,h3,h4,p,li,.btn,.svc-img,.rd-card,.fitem,.qcard,.svc,.mem,.ptr,.gal-item,.ab-logo)", sec)
    .forEach((el, i) => el.style.setProperty("--i", Math.min(i, 13)));
});

/* ---- Job application form ---- */
const appView = document.getElementById('appView');
const appForm = document.getElementById('appForm');
const appBackBtn = document.getElementById('appBackBtn');
const jobListings = document.getElementById('open-roles');
if (appView && appForm) {
  const roleEl = document.getElementById('appRole'); const status = document.getElementById('appStatus');
  document.querySelectorAll('.apply-btn').forEach(b => b.addEventListener('click', () => {
    roleEl.textContent = b.dataset.role; status.textContent = ''; status.className = 'app-status'; appForm.reset();
    if (jobListings) jobListings.hidden = true; appView.hidden = false; window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
  }));
  appBackBtn.addEventListener('click', () => { appView.hidden = true; if (jobListings) jobListings.hidden = false; if (jobListings) jobListings.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); });
  appForm.addEventListener('submit', async e => {
    e.preventDefault(); if (appForm.website.value) return;
    const last = localStorage.getItem('lastAppTime');
    if (last && Date.now() - parseInt(last) < 30000) { status.textContent = 'Please wait a moment before submitting again.'; status.className = 'app-status err'; return; }
    const name = appForm.name.value.trim(); const email = appForm.email.value.trim();
    if (name.length < 2) { status.textContent = 'Please enter your full name.'; status.className = 'app-status err'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = 'Please enter a valid email.'; status.className = 'app-status err'; return; }
    if (!EV_CONFIG.supabaseUrl) { status.textContent = 'Submissions are not configured yet.'; status.className = 'app-status err'; return; }
    const btn = document.getElementById('appSubmit'); btn.disabled = true; btn.textContent = 'Submitting...';
    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/job_applications`, {
        method: 'POST', headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ role: roleEl.textContent, name, email, phone: appForm.phone.value.trim() || null, cv_link: appForm.cv_link.value.trim() || null, message: appForm.message.value.trim() || null })
      });
      if (res.ok) { status.textContent = 'Application received — thank you! We will be in touch.'; status.className = 'app-status ok'; appForm.reset(); localStorage.setItem('lastAppTime', Date.now()); }
      else throw new Error('bad response');
    } catch (err) { status.textContent = 'Could not submit. Please try again or email us.'; status.className = 'app-status err'; }
    finally { btn.disabled = false; btn.textContent = 'Submit application'; }
  });
}

/* ---- Public site: load testimonials + gallery from Supabase ---- */
(async () => {
  if (!EV_CONFIG.supabaseUrl) return;
  try {
    const [ts, gal] = await Promise.all([
      fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/testimonials?select=*&active=eq.true&order=created_at.desc`, { headers: { apikey: EV_CONFIG.supabaseKey } }).then(r => r.json()),
      fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/gallery?select=*&active=eq.true&order=created_at.desc`, { headers: { apikey: EV_CONFIG.supabaseKey } }).then(r => r.json())
    ]);
    if (Array.isArray(ts) && ts.length) {
      TESTIMONIALS.length = 0; ts.forEach(t => TESTIMONIALS.push([t.quote, t.name, t.role || "", t.logo_url || "", t.rating]));
      $$(".ts-sec").forEach(sec => {
        sec.hidden = false; const host = $(".ts-grid", sec); if (!host || !TESTIMONIALS.length) return;
        host.innerHTML = '';
        const head = document.createElement("div"); head.className = "ts-head"; head.append(Object.assign(document.createElement("h2"), { textContent: "Testimonials" }));
        const track = document.createElement("div"); track.className = "ts-track";
        TESTIMONIALS.forEach(([q, n, r, lg, rt]) => {
          const s = document.createElement("div"); s.className = "ts-slide"; const c = document.createElement("div"); c.className = "ts-card";
          const stars = document.createElement("div"); stars.className = "ts-stars"; const rating = Math.max(1, Math.min(5, Math.round(rt || 5)));
          stars.setAttribute("role", "img"); stars.setAttribute("aria-label", "Rated " + rating + " out of 5"); stars.innerHTML = STAR.repeat(rating);
          c.append(stars, Object.assign(document.createElement("p"), { textContent: q }));
          const who = document.createElement("div"); who.className = "ts-who"; const logo = document.createElement("div"); logo.className = "ts-logo";
          const med = () => logo.append(Object.assign(document.createElement("div"), { className: "lg-in", textContent: initialsOf(n) }));
          if (lg) { const im = document.createElement("img"); im.src = lg; im.alt = n + " logo"; im.loading = "lazy"; im.addEventListener("error", () => { im.remove(); med(); }, { once: true }); logo.append(im); } else med();
          const nm = document.createElement("div"); nm.append(Object.assign(document.createElement("b"), { textContent: n })); if (r) nm.append(Object.assign(document.createElement("span"), { textContent: r }));
          who.append(logo, nm); c.append(who); s.append(c); track.append(s);
        });
        const win = document.createElement("div"); win.className = "ts-win"; win.append(track);
        const ctrl = document.createElement("div"); ctrl.className = "ts-ctrl";
        const mk = d => { const b = document.createElement("button"); b.type = "button"; b.className = "ts-btn"; b.setAttribute("aria-label", d < 0 ? "Previous testimonials" : "Next testimonials"); b.innerHTML = d < 0 ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>' : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>'; return b; };
        const prev = mk(-1), next = mk(1); ctrl.append(prev, next);
        const car = document.createElement("div"); car.className = "ts-car"; car.append(win, ctrl); host.replaceChildren(head, car);
        let i = 0, tm;
        const stepPx = () => { const s = track.children[0]; if (!s) return 0; const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 24; return s.getBoundingClientRect().width + gap; };
        const maxI = () => Math.max(0, TESTIMONIALS.length - Math.max(1, Math.floor(win.clientWidth / stepPx())));
        const go = k => { const m = maxI(); i = k < 0 ? m : (k > m ? 0 : k); track.style.transform = "translateX(-" + (i * stepPx()) + "px)"; };
        const auto = () => { clearInterval(tm); if (!calm && TESTIMONIALS.length > 1) tm = setInterval(() => go(i + 1), 5000); };
        prev.addEventListener("click", () => { go(i - 1); auto(); }); next.addEventListener("click", () => { go(i + 1); auto(); });
        car.addEventListener("mouseenter", () => clearInterval(tm)); car.addEventListener("mouseleave", auto);
        addEventListener("resize", () => go(i)); document.addEventListener("visibilitychange", () => document.hidden ? clearInterval(tm) : auto());
        go(0); auto();
      });
    }
    if (Array.isArray(gal) && gal.length) {
      GAL.length = 0; gal.forEach(g => { let url = g.image_url || ""; if (url && !url.startsWith("http") && !url.startsWith("/")) url = "/" + url; GAL.push(url); });
      const galGrid = document.querySelector("#gallery .gal-grid");
      if (galGrid) {
        galGrid.replaceChildren(...GAL.map((src, i) => { const b = document.createElement("button"); b.type = "button"; b.className = "gal-item"; b.setAttribute("aria-label", "Open photo " + (i + 1)); b.append(Object.assign(document.createElement("img"), { src, alt: "EV World Africa event photo " + (i + 1), loading: "lazy" })); return b; }));
      }
    }
  } catch (e) { console.warn("Supabase content load skipped:", e.message); }
})();

/* ---- Secure Contact Form ---- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault(); const status = document.getElementById('contactStatus'); status.textContent = ''; status.className = 'contact-status';
    if (contactForm.website.value) return;
    const last = localStorage.getItem('lastContactTime');
    if (last && Date.now() - parseInt(last) < 30000) { status.textContent = 'Please wait a moment before sending another message.'; status.className = 'contact-status err'; return; }
    const name = contactForm.name.value.trim(); const email = contactForm.email.value.trim(); const message = contactForm.message.value.trim();
    if (name.length < 2 || message.length < 10) { status.textContent = 'Please enter a valid name and a message (min 10 chars).'; status.className = 'contact-status err'; return; }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { status.textContent = 'Please enter a valid email address.'; status.className = 'contact-status err'; return; }
    if (!EV_CONFIG.supabaseUrl) { status.textContent = 'Contact system is not configured.'; status.className = 'contact-status err'; return; }
    const btn = document.getElementById('contactSubmit'); btn.disabled = true; btn.textContent = 'Sending...';
    try {
      const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/contact_messages`, {
        method: 'POST', headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ name, email, subject: contactForm.subject.value.trim() || 'General Enquiry', message })
      });
      if (res.ok) { status.textContent = 'Message sent successfully! We will get back to you soon.'; status.className = 'contact-status ok'; contactForm.reset(); localStorage.setItem('lastContactTime', Date.now()); }
      else throw new Error('Failed');
    } catch (err) { status.textContent = 'Failed to send. Please try again or email us directly.'; status.className = 'contact-status err'; }
    finally { btn.disabled = false; btn.textContent = 'Send Message'; }
  });
}

/* ---- 2025 Impact count-up ---- */
(function () {
  const nums = $$(".st-n[data-count]"); if (!nums.length) return;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const run = el => {
    const target = parseInt(el.dataset.count, 10) || 0; const suffix = el.dataset.suffix || ""; const dur = 1800; let start = null;
    const tick = ts => { if (!start) start = ts; const p = Math.min((ts - start) / dur, 1); el.textContent = Math.floor(ease(p) * target) + (p === 1 ? suffix : ""); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  if (calm || !("IntersectionObserver" in window)) { nums.forEach(el => { el.textContent = (el.dataset.count || "0") + (el.dataset.suffix || ""); }); return; }
  const io = new IntersectionObserver(entries => { entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }); }, { threshold: 0.4 });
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

  // Use setTimeout to avoid interfering with browser scroll restoration
  setTimeout(() => {
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;

      const linkPath = href.split('#')[0];
      
      if (linkPath === path) {
        link.classList.add('active');
        
        const parentLi = link.closest('.li-dd');
        if (parentLi) {
          parentLi.classList.add('active');
        }
      }
    });
  }, 100); // Wait 100ms after load before applying active classes
})();

/* ============================================================
   BLOG DEEP-LINK & OVERLAY
   ============================================================ */
function isBlogLink(a){
  if (!a || a.tagName !== "A") return false;
  const href = a.getAttribute("href") || "";
  if (/^https?:/i.test(href)) { try { return /\/blog\.html$/.test(new URL(href).pathname); } catch { return false; } }
  return /^(?:\.?\/)?blog\.html(?:[#?].*)?$/.test(href);
}
const HEAD_SEL = 'h1,h2,h3,h4,h5,h6,.blog-title';
function titleForLink(a){
  const dp = a.closest('[data-post]'); if (dp) return dp.getAttribute('data-post');
  let el = a.parentElement;
  for (let d = 0; d < 6 && el; d++, el = el.parentElement){ const hs = el.querySelectorAll(HEAD_SEL); if (hs.length === 1) return hs[0].textContent.trim(); if (hs.length > 1) break; }
  let p = a, guard = 0;
  while (p && guard++ < 5){ let sib = p.previousElementSibling, n = 0; while (sib && n++ < 4){ if (sib.matches && sib.matches(HEAD_SEL)) return sib.textContent.trim(); if (sib.querySelector){ const inner = sib.querySelector(HEAD_SEL); if (inner && sib.querySelectorAll(HEAD_SEL).length === 1) return inner.textContent.trim(); } sib = sib.previousElementSibling; } p = p.parentElement; }
  const ar = a.getBoundingClientRect(); let best = null, bestGap = Infinity;
  document.querySelectorAll(HEAD_SEL).forEach(h => { if (h.contains(a) || a.contains(h)) return; const hr = h.getBoundingClientRect(); const overlap = Math.min(ar.right, hr.right) - Math.max(ar.left, hr.left); if (overlap < Math.min(ar.width, hr.width) * 0.5) return; const gap = ar.top - hr.bottom; if (gap < -20 || gap > 260) return; if (gap < bestGap){ bestGap = gap; best = h; } });
  return best ? best.textContent.trim() : null;
}
(function upgradeHomeBlogLinks(){
  const apply = () => { $$("a").forEach(a => { if (!isBlogLink(a)) return; if ((a.search || "").includes("post=")) return; const title = titleForLink(a); if (title) a.href = 'blog.html?post=' + encodeURIComponent(title); }); };
  apply(); setTimeout(apply, 800); setTimeout(apply, 2000);
})();

(function deepLinkBlog(){
  if (typeof window.openBlogPost !== 'function') return;
  const raw = new URLSearchParams(location.search).get('post'); if (!raw) return;
  const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[\u2018\u2019]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/[\u2013\u2014]/g, '-');
  const dec = decodeURIComponent(raw);
  const LOCAL = (typeof BLOG_SEED !== 'undefined' && Array.isArray(BLOG_SEED)) ? BLOG_SEED : [];
  const findLocal = () => LOCAL.find(p => p.slug === raw || norm(p.title) === norm(dec) || norm(p.title) === norm(raw)) || null;
  const findRemote = async () => {
    if (typeof EV_CONFIG === 'undefined' || !EV_CONFIG.supabaseUrl) return null;
    try {
      const r = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&published=eq.true&order=created_at.desc`, { headers: { apikey: EV_CONFIG.supabaseKey, Authorization: `Bearer ${EV_CONFIG.supabaseKey}` } });
      const posts = await r.json(); if (!Array.isArray(posts)) return null;
      return posts.find(p => { const pTitle = String(p.title || '').trim().toLowerCase().replace(/\s+/g, ' '); const searchTitle = dec.trim().toLowerCase().replace(/\s+/g, ' '); const searchSlug = raw.trim().toLowerCase(); return p.slug === searchSlug || pTitle === searchTitle || pTitle === norm(raw); }) || null;
    } catch (e) { console.warn("Supabase fetch error:", e); return null; }
  };
  const open = (post) => { if (post) { window.openBlogPost(post); history.replaceState(null,'',location.pathname); } };
  let tries = 0;
  const iv = setInterval(async () => { const local = findLocal(); if (local) { open(local); clearInterval(iv); return; } if (++tries >= 12) { clearInterval(iv); const remote = await findRemote(); if (remote) open(remote); } }, 150);
})();

/* Unified click handler: Opens posts in-page on ALL pages */
document.addEventListener('click', function (e) {
  const link = e.target.closest('a[data-post-title]');
  if (!link) return;
  e.preventDefault();
  const encodedTitle = link.getAttribute('data-post-title');
  const title = decodeURIComponent(encodedTitle);
  const findAndOpen = async () => {
    let post = (typeof BLOG_SEED !== 'undefined' ? BLOG_SEED : []).find(p => p.title === title);
    if (!post && EV_CONFIG.supabaseUrl) {
      try {
        const res = await fetch(`${EV_CONFIG.supabaseUrl}/rest/v1/blog_posts?select=*&title=eq.${encodeURIComponent(title)}&limit=1`, { headers: { apikey: EV_CONFIG.supabaseKey } });
        const data = await res.json(); if (data && data[0]) post = normalizePost(data[0]);
      } catch(err) { console.warn("Supabase fetch failed", err); }
    }
    if (post) {
      if (document.getElementById('articleView')) { window.openBlogPost(post); history.pushState(null, '', '?post=' + encodeURIComponent(title)); }
      else { openBlogOverlay(post); }
    }
  };
  findAndOpen();
});

/* Blog Overlay Reader for pages without #articleView */
function openBlogOverlay(post) {
  const existing = document.getElementById('blog-overlay'); if (existing) existing.remove();
  const textContent = post.content ? post.content.replace(/<[^>]*>/g, '') : '';
  const wordCount = textContent.split(/\s+/).length;
  const readingTime = Math.ceil(wordCount / 200);
  const overlay = document.createElement('div');
  overlay.id = 'blog-overlay';
  overlay.style.cssText = `position: fixed; inset: 0; background: #fff; z-index: 9999; overflow-y: auto; display: flex; flex-direction: column;`;
  
  const postUrl = `${window.location.origin}${window.location.pathname}?post=${encodeURIComponent(post.title)}`;
  const encodedTitle = encodeURIComponent(post.title);
  const encodedUrl = encodeURIComponent(postUrl);

  const articleContent = `
    <div style="max-width: 800px; margin: 0 auto; padding: 80px 20px 40px; width: 100%; box-sizing: border-box;">
      <button id="close-blog-overlay" style="position: fixed; top: 20px; left: 20px; background: var(--red); color: #fff; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer; font-weight: 700; z-index: 10000;">← Back</button>
      <img src="${post.cover || post.cover_url || ''}" alt="${post.title}" style="width: 100%; height: auto; max-height: 500px; object-fit: cover; border-radius: 10px; margin-bottom: 24px;" onerror="this.style.display='none'">
      <div style="display: flex; gap: 15px; align-items: center; margin-bottom: 8px; flex-wrap: wrap;">
        <span style="color: var(--red); font-weight: 700; text-transform: uppercase; font-size: 0.85rem;">${post.category || 'News'}</span>
        <span style="color: #888; font-size: 0.85rem;">${post.date || new Date(post.created_at).toLocaleDateString()}</span>
        <span style="color: #888; font-size: 0.85rem;">• ${readingTime} min read</span>
      </div>
      <h1 style="font-size: 2rem; margin-bottom: 16px; line-height: 1.2;">${post.title}</h1>
      <div style="display: flex; gap: 10px; margin-bottom: 24px; align-items: center;">
        <span style="font-size: 0.85rem; color: #888; font-weight: 600;">Share:</span>
        <a href="https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}" target="_blank" class="blog-share-btn linkedin" aria-label="Share on LinkedIn"><svg viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg></a>
        <a href="https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}" target="_blank" class="blog-share-btn twitter" aria-label="Share on X"><svg viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
        <a href="https://wa.me/?text=${encodedTitle}%20${encodedUrl}" target="_blank" class="blog-share-btn whatsapp" aria-label="Share on WhatsApp"><svg viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg></a>
        <button onclick="navigator.clipboard.writeText('${postUrl}').then(() => { const t = document.createElement('div'); t.id = 'copyToast'; t.textContent = 'Link copied!'; document.body.appendChild(t); setTimeout(() => t.classList.add('show'), 10); setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2000); })" class="blog-share-btn copy" aria-label="Copy Link"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg></button>
      </div>
      <div style="font-size: 1.1rem; line-height: 1.8; color: #333;">${post.content || ''}</div>
    </div>
  `;

  const siteFooter = `
    <section class="ct" style="margin-top: auto;">
      <div class="wrap ct-grid">
        <h2 class="fly-up" style="opacity:1; transform:none;">Contact</h2>
        <p class="fly-up" style="opacity:1; transform:none;">Block 8, Plot 5A, Wumego Crescent, off Christ Avenue, Lekki Phase 1, Lagos, Nigeria.</p>
        <div class="fly-up" style="opacity:1; transform:none;"><a class="mail" href="mailto:hello@evworldafrica.com">hello@evworldafrica.com</a><p>+234 (812) 515-6465<br />+234 (708) 774-2154</p></div>
        <div class="fly-up" style="opacity:1; transform:none;"><p class="soc-t">Socials</p><div class="socs">
            <a href="https://www.linkedin.com/company/evworldafrica" target="_blank" rel="noopener" aria-label="LinkedIn"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.2 8h4.6v14.8H.2zM8.2 8h4.4v2h.06c.61-1.16 2.1-2.38 4.33-2.38 4.63 0 5.48 3.05 5.48 7.02v8.16h-4.6v-7.24c0-1.72-.03-3.94-2.4-3.94-2.4 0-2.77 1.87-2.77 3.81v7.37H8.2z"/></svg></a>
            <a href="https://www.instagram.com/evworldafrica/" target="_blank" rel="noopener" aria-label="Instagram"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg></a>
            <a href="https://x.com/evworldafrica" target="_blank" rel="noopener" aria-label="X"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
            <a href="https://www.youtube.com/@evworldafrica" target="_blank" rel="noopener" aria-label="YouTube"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12z"/></svg></a>
            <a href="https://www.facebook.com/evworldafrica" target="_blank" rel="noopener" aria-label="Facebook"><svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.6c-.3-.04-1.3-.13-2.45-.13-2.4 0-4.05 1.47-4.05 4.17V9.9H7.5V13h2.7v8z"/></svg></a>
        </div></div>
      </div>
    </section>
    <footer class="ft"><div class="wrap"><p class="fly-up" style="opacity:1; transform:none;">&copy; <span id="yr">${new Date().getFullYear()}</span> EV World Africa. All rights reserved.</p><p class="fly-up" style="opacity:1; transform:none;"><a href="privacy.html">Privacy Policy</a> &nbsp;·&nbsp; <a href="terms.html">Terms</a> &nbsp;·&nbsp; <a href="sitemap.html">Site Map</a></p></div></footer>
  `;

  overlay.innerHTML = articleContent + siteFooter;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  document.getElementById('close-blog-overlay').addEventListener('click', () => { overlay.remove(); document.body.style.overflow = ''; history.back(); });
  history.pushState({ blogOverlay: true }, '', '?post=' + encodeURIComponent(post.title));
}

window.addEventListener('popstate', (e) => {
  const overlay = document.getElementById('blog-overlay');
  if (overlay && !e.state?.blogOverlay) { overlay.remove(); document.body.style.overflow = ''; }
});

/* 1b) ANY PAGE (except blog.html): click a post link → exact article. */
document.addEventListener('click', function (e) {
  if (document.getElementById('articleView')) return;
  const a = e.target.closest('a');
  if (!a || !isBlogLink(a)) return;
  if ((a.search || '').includes('post=')) return;
  const title = titleForLink(a);
  if (!title) return;
  e.preventDefault();
  const url = 'blog.html?post=' + encodeURIComponent(title);
  if (a.target === '_blank') window.open(url, '_blank');
  else location.href = url;
});