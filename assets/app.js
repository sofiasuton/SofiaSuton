/* =========================================================
   APP — navegación, idiomas, render de páginas
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const src = f => /^(https?:|img\/|pdf\/|video\/)/.test(f) ? f : (f.endsWith(".pdf") ? PDF : IMG) + f;
// miniatura liviana para grillas (la genera tools/optimizar.py); si no existe, usa la imagen grande
const thumb = f => /^img\/[^/]+\.webp$/.test(f) ? "img/t/" + f.slice(4) : src(f);
document.addEventListener("error", e => { const i = e.target; if (i.tagName === "IMG" && i.src.includes("/img/t/") && !i.dataset.fb) { i.dataset.fb = 1; i.src = i.src.replace("/img/t/", "/img/"); } }, true);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

let lang = "es";
try { lang = localStorage.getItem("lang") || "es"; } catch (e) {}
if (!I18N[lang]) lang = "es";
const T = () => I18N[lang];

/* ---------- Íconos ---------- */
const ICON = {
  dl: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  wa: '<svg class="wa-ic" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>',
  ig: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
  mail: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  globe: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
};

/* ---------- Markdown mini (blog) ---------- */
function md(text) {
  const inline = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  return text.trim().split(/\n\s*\n/).map(block => {
    const lines = block.split("\n");
    if (lines.every(l => /^- /.test(l))) return "<ul>" + lines.map(l => "<li>" + inline(l.slice(2)) + "</li>").join("") + "</ul>";
    if (lines.every(l => /^\d+\. /.test(l))) return "<ol>" + lines.map(l => "<li>" + inline(l.replace(/^\d+\. /, "")) + "</li>").join("") + "</ol>";
    if (/^\*\*[^*]+\*\*$/.test(block.trim())) return "<h4>" + esc(block.trim().slice(2, -2)) + "</h4>";
    return "<p>" + lines.map(inline).join("<br>") + "</p>";
  }).join("");
}

/* ---------- Proyectos visibles (los que tienen contenido) ---------- */
const has = a => Array.isArray(a) && a.length > 0;
const byId = id => PROJECTS.find(x => x.id === id);

/* ===================== EXTRAS VISUALES ===================== */
const XTRA = {
  es: { pre: "Hago", words: ["marcas", "apps", "webs", "redes", "packaging"], logos: "Logos que diseñé", seeAll: "Ver todos", away: "👀 ¡Volvé! · Sofía Suton", talk: ["¿TENÉS UNA IDEA?", "HABLEMOS"], stickers: ["✦ Branding", "UX/UI", "ES · EN · עב"] },
  en: { pre: "I make", words: ["brands", "apps", "websites", "social media", "packaging"], logos: "Logos I designed", seeAll: "See all", away: "👀 Come back! · Sofía Suton", talk: ["GOT AN IDEA?", "LET'S TALK"], stickers: ["✦ Branding", "UX/UI", "ES · EN · עב"] },
  he: { pre: "אני יוצרת", words: ["מותגים", "אפליקציות", "אתרים", "רשתות", "אריזות"], logos: "לוגואים שעיצבתי", seeAll: "לכולם", away: "👀 חזרו! · Sofía Suton", talk: ["יש לכם רעיון?", "בואו נדבר"], stickers: ["✦ מיתוג", "UX/UI", "ES · EN · עב"] }
};
const X = () => XTRA[lang] || XTRA.es;
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;

function marqueeProjects() {
  const items = VISIBLE.filter(p => p.featured || p.sections).slice(0, 12);
  const row = items.map(p => `<a href="#/proyectos/${p.id}" class="mq-it">${esc(L(p, "title").split(" — ")[0])}</a>`).join("");
  return `<div class="mq-band" aria-label="Proyectos"><div class="marquee big"><div class="track">${row}${row}</div></div></div>`;
}
function logosStrip() {
  const ids = (byId("logos") || {}).folder || [];
  if (!ids.length) return "";
  const tiles = ids.map(id => { const p = byId(id); return `<a class="lg-t" href="#/proyectos/${id}" title="${esc(L(p, "title"))}"><img loading="lazy" src="${thumb(coverOf(p).replace("-v.webp", ".webp"))}" alt="${esc(L(p, "title"))}"></a>`; }).join("");
  return `<section class="logos-sec"><div class="wrap lg-head rv"><span class="mono">${X().logos}</span><a class="link-arrow" href="#/proyectos/logos">${X().seeAll} →</a></div>
    <div class="marquee logos"><div class="track rev">${tiles}${tiles}</div></div></section>`;
}
function talkBand() {
  const w = X().talk.map(t => `<span>${t}</span>`).join("");
  return `<div class="talk-band"><div class="marquee"><div class="track">${w}${w}${w}${w}</div></div></div>`;
}
function enhanceHome() {
  const h1 = $(".hero h1");
  if (h1 && !h1.dataset.split) {
    h1.dataset.split = 1; let k = 0;
    const split = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) { const f = document.createDocumentFragment(); [...n.nodeValue].forEach(ch => { const s = document.createElement("span"); s.className = "ch"; s.style.animationDelay = (0.06 * k++ + .15) + "s"; s.textContent = ch; f.appendChild(s); }); n.replaceWith(f); }
      else split(n);
    });
    split(h1);
  }
  const lead = $(".hero .lead");
  if (lead && !$(".hero .rot")) {
    lead.insertAdjacentHTML("beforebegin", `<p class="rot display"><span>${X().pre}</span> <span class="rot-box"><span class="rot-w">${X().words[0]}</span></span></p>`);
    let i = 0; const w = $(".hero .rot-w");
    if (!RM) clearInterval(window.__rot), window.__rot = setInterval(() => {
      if (!document.body.contains(w)) return clearInterval(window.__rot);
      w.classList.add("out");
      setTimeout(() => { i = (i + 1) % X().words.length; w.textContent = X().words[i]; w.classList.remove("out"); w.classList.add("in2"); setTimeout(() => w.classList.remove("in2"), 450); }, 320);
    }, 2200);
  }
  const ph = $(".hero .photo");
  if (ph && !ph.querySelector(".stk")) ph.insertAdjacentHTML("beforeend", X().stickers.map((s, i) => `<span class="stk stk${i}">${s}</span>`).join(""));
  $$(".hero .stats b[data-count]").forEach(b => {
    if (RM || b.dataset.done) return; b.dataset.done = 1;
    const m = b.dataset.count.match(/(\d+)(.*)/); if (!m) return;
    const end = +m[1], suf = m[2], t0 = performance.now(), dur = 1400;
    const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); b.textContent = Math.round(end * e) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
}
/* tarjetas destacadas: segunda imagen + leve inclinación 3D */
(() => {
  if (!matchMedia("(pointer: fine)").matches || RM) return;
  document.addEventListener("mousemove", e => {
    const c = e.target.closest(".featured .card"); if (!c) return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
  }, { passive: true });
  document.addEventListener("mouseout", e => { const c = e.target.closest(".featured .card"); if (c && !c.contains(e.relatedTarget)) c.style.transform = ""; });
  /* botones magnéticos */
  document.addEventListener("mousemove", e => {
    $$(".hero .btn-primary, .contact .btn-primary").forEach(b => {
      const r = b.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy;
      const d = Math.hypot(dx, dy);
      b.style.transform = d < 120 ? `translate(${dx * .18}px, ${dy * .25}px)` : "";
    });
  }, { passive: true });
})();
/* título de la pestaña cuando te vas */
(() => {
  let saved = "";
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { saved = document.title; document.title = X().away; }
    else if (saved) { document.title = saved; saved = ""; }
  });
})();

const L = (p, k) => (TR[p.id] && TR[p.id][lang] && TR[p.id][lang][k]) || p[k];
const LI = () => ({ es: 0, en: 1, he: 2 })[lang] || 0;
const catOf = p => (p.areas && p.areas.length) ? AREA_ORDER.filter(a => p.areas.includes(a)).map(a => AREAS[lang][a]).join(" · ") : L(p, "cat");
const hiceOf = p => p.hice ? p.hice[LI()] : "";
const notaOf = p => p.nota ? `<p class="mnota">${p.nota[LI()]}</p>` : "";
const tipoTag = p => p.tipo ? `<span class="tipo t-${p.tipo}">${TIPOS[lang][p.tipo]}</span>` : "";
const folderOf = id => PROJECTS.find(f => has(f.folder) && f.folder.includes(id));
const cvFile = () => (typeof CV !== "undefined" && (CV[lang] || CV.es)) || "";
const cvBtn = () => cvFile() ? `<a class="btn btn-ghost btn-cv" href="${cvFile()}" download="CV-Sofia-Suton-${lang.toUpperCase()}.pdf">${ICON.dl || "⬇"} ${T().hero.cv}</a>` : "";
function caseHtml(p) {
  const c = CASES[p.id]; if (!c) return "";
  const t = c[lang] || c.es, l = CASE_LABELS[lang];
  return `<div class="case"><span class="tipo t-case">${l.caseTag}</span>
    <div class="case-grid"><div><h4>${l.reto}</h4><p>${esc(t.reto)}</p></div><div><h4>${l.rol}</h4><p>${esc(t.rol)}</p>${c.year ? `<p class="mono" style="margin-top:.6rem">${l.year} · ${c.year}</p>` : ""}</div></div>
    <h4>${l.proceso}</h4><ol>${t.proceso.map(x => `<li>${esc(x)}</li>`).join("")}</ol>
    <h4>${l.resultado}</h4><p>${esc(t.resultado)}</p></div>`;
}
const VISIBLE = PROJECTS.filter(p => !p.inFolder && (has(p.folder) || has(p.images) || has(p.videos) || has(p.stories) || has(p.flip) || (p.phone && has(p.phone.feed)) || p.pdf));
const coverOf = p => p.cover || p.images[0] || (p.phone && p.phone.feed[0]) || (p.stories && p.stories[0]) || "";
const AREA_CASES = ["barracas", "safa", "orCortinas"];
const PAGE_TITLES = { proyectos: t => t.nav.projects, servicios: t => t.nav.services, blog: t => t.nav.blog, contacto: t => t.nav.contact, privacidad: t => t.footer.privacy };
const GROUPS = ["Apps", "Publicidad", "Branding", "Editorial", "Redes", "3D", "Otros"];
const waDecorate = () => $$('a.btn[href^="https://wa.me"]').forEach(a => { if (!a.querySelector("svg")) a.insertAdjacentHTML("afterbegin", ICON.wa); });

/* ---------- Bloques compartidos ---------- */
const altOf = p => { const c = coverOf(p); const pool = (p.sections ? p.sections.flatMap(s => s.imgs) : []).concat(p.images || []); return pool.find(x => x && x !== c && x !== p.hero) || null; };
const card = p => {
  const cover = coverOf(p), f = T().projects.fmt;
  const tag = has(p.folder) ? f.folder : has(p.flip) ? f.flip : has(p.videos) ? f.video : p.phone && has(p.phone.feed) ? f.feed : p.pdf ? f.pdf : p.link ? (p.grupo === "Apps" ? f.app : f.web) : f.gallery;
  return `<article class="card rv" data-id="${p.id}" tabindex="0">
    <div class="thumb">
      ${has(p.folder) && !p.cover ? `<div class="collage${(p.collage || []).length === 2 ? " two" : ""}">${(p.collage || p.folder.slice(0, 4)).map(id => `<img loading="lazy" src="${thumb(coverOf(byId(id)))}" alt="${esc(L(byId(id), "title"))}">`).join("")}</div>` : cover ? `<img loading="lazy" src="${thumb(cover)}" alt="${esc(L(p, "title"))}">` : `<video src="${src(p.videos[0])}#t=1" muted playsinline preload="metadata"></video>`}
      ${p.featured ? (alt => alt ? `<img class="alt" loading="lazy" src="${thumb(alt)}" alt="">` : "")(altOf(p)) : ""}
      ${p.tipo === "cliente" ? tipoTag(p) : ""}<span class="tag">${tag}</span>
    </div>
    <div class="cmeta"><p class="mono">${esc(catOf(p))}</p>${p.year ? `<span class="mono cyear">${p.year}</span>` : ""}</div><h3>${esc(L(p, "title"))}</h3>${hiceOf(p) ? `<p class="chice">${esc(hiceOf(p))}</p>` : ""}</article>`;
};

const secHead = (label, title, accent, right = "", br = false) =>
  `<div class="sec-head rv"><div><span class="mono">${label}</span><h2 class="display">${title}${br ? "<br>" : " "}<span class="wine">${accent}</span></h2></div>${right}</div>`;

function contactBlock() {
  const t = T().contact;
  return `<section class="contact" id="contacto"><div class="wrap">
    <span class="mono">${t.label}</span>
    <h2 class="display rv">${t.title}<br><span class="wine">${t.titleAccent}</span></h2>
    <p class="lead">${t.subtitle}</p>
    <div class="ctas"><a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${t.cta1}</a><button type="button" class="btn btn-ghost" data-goform>${t.cta2}</button>${cvFile() ? `<a class="btn btn-ghost btn-cv" href="${cvFile()}" download="CV-Sofia-Suton-${lang.toUpperCase()}.pdf">${ICON.dl || "⬇"} ${t.cvPdf}</a>` : ""}</div>
    <div class="cf-ok cf-fail" id="cffail" hidden><h3>${t.failTitle}</h3><p>${t.failSub}</p><div class="ctas" style="justify-content:center"><a class="btn btn-primary" data-fwa href="${WHATSAPP}" target="_blank" rel="noopener">${ICON.wa} WhatsApp</a><button type="button" class="btn btn-ghost" data-fmail>✉️ Email</button></div><button type="button" class="linkbtn" data-fback>${t.failBack}</button></div>
    <div class="cf-ok" id="cfok" hidden><h3>${t.thanks}</h3><p>${t.thanksSub}</p><button type="button" class="btn btn-ghost btn-sm" data-another>${t.another}</button></div>
    <form class="cf" id="cform">
      <div class="f"><label class="mono" for="cf-name">${t.name}</label><input id="cf-name" name="nombre" autocomplete="name" placeholder="${t.namePh}" required></div>
      <div class="f"><label class="mono" for="cf-email">${t.email}</label><input id="cf-email" name="email" type="email" autocomplete="email" placeholder="tu@email.com" required></div>
      <div class="f full"><label class="mono" for="cf-msg">${t.msg}</label><textarea id="cf-msg" name="mensaje" placeholder="${t.msgPh}" required></textarea></div>
      <button class="btn btn-primary" type="submit">➤ ${t.send}</button>
    </form>
    <div class="divider mono">${t.or}</div>
    <div class="channels">
      <a href="${WHATSAPP}" target="_blank" rel="noopener"><span class="ic">${ICON.wa}</span><span><span class="mono">WhatsApp</span><b>+54 9 11 2330-0347</b></span><span class="arr">↗</span></a>
      <a href="https://www.linkedin.com/in/sofia-suton" target="_blank" rel="noopener"><span class="ic"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg></span><span><span class="mono">LinkedIn</span><b>Sofía Suton</b></span><span class="arr">↗</span></a>
      <a href="https://www.instagram.com/design.suton/" target="_blank" rel="noopener"><span class="ic">${ICON.ig}</span><span><span class="mono">Instagram</span><b>@design.suton</b></span><span class="arr">↗</span></a>
      <a href="mailto:${EMAIL}"><span class="ic">${ICON.mail}</span><span><span class="mono">Email</span><b>${EMAIL}</b></span><span class="arr">↗</span></a>
    </div></div></section>`;
}

/* ---------- PÁGINAS ---------- */
const PAGES = {
  home() {
    const t = T(), h = t.hero, a = t.about, cr = t.credentials, sk = t.skills, ts = t.testimonials;
    const feat = VISIBLE.filter(p => p.featured).sort((x, y) => x.featured - y.featured);
    const nums = ["30+", "15+", "3+"];
    return `
    <header class="hero"><div class="wrap">
      <div>
        <span class="pill mono">${h.badge}</span>
        <h1 class="display">SOFÍA<span class="wine">SUTON</span></h1>
        <p class="lead">${h.subtitle}</p>
        <div class="ctas"><a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${h.cta1} →</a><a class="btn btn-ghost" href="#/proyectos">${h.cta2}</a>${cvBtn()}</div>
        <div class="stats">${nums.map((n, i) => `<div><b data-count="${n}">${n}</b><span class="mono">${h.stats[i]}</span></div>`).join("")}</div>
        <div class="socials-mini mono"><a href="https://www.instagram.com/design.suton/" target="_blank" rel="noopener">Instagram</a><a href="https://www.linkedin.com/in/sofia-suton" target="_blank" rel="noopener">LinkedIn</a><a href="#sobre-mi" data-scroll>↓ Scroll</a></div>
      </div>
      <div class="photo">
        <img src="${src(PHOTO)}" alt="Sofía Suton">
        <span class="badge-open mono">● ${h.open}</span>
        <div class="badge-loc"><span class="mono wine" style="font-size:.6rem">${h.role}</span><b>${h.location}</b></div>
      </div>
    </div></header>
    ${marqueeProjects()}

    <section class="alt feat-sec"><div class="wrap">
      ${secHead(t.featured.label, t.featured.title, t.featured.titleAccent, `<a class="link-arrow" href="#/proyectos">${t.featured.viewAll} →</a>`, true)}
      <div class="featured">${feat.map(card).join("")}</div>
    </div></section>
    ${logosStrip()}

    <section id="sobre-mi"><div class="wrap">
      ${secHead(a.label, a.title, a.titleAccent, "", true)}
      <div class="about">
        <div class="rv">
          <p class="txt">${a.p1}</p><p class="txt">${a.p2}</p>
          ${typeof PHOTO_ABOUT !== "undefined" ? `<figure class="about-photo"><img src="${src(PHOTO_ABOUT)}" alt="Sofía Suton" loading="lazy"></figure>` : ""}
        </div>
        <div class="rv">
          <div class="box"><span class="mono">${a.languages}</span>
            ${a.langList.map(([n, l, lab]) => `<div class="lang-row"><span><b>${n}</b><br><small class="mono">${lab}</small></span><span class="dots">${[1,2,3,4,5].map(i => `<i class="${i <= l ? "on" : ""}"></i>`).join("")}</span></div>`).join("")}
          </div>
          <div class="box"><span class="mono">${a.toolsLabel}</span><div class="chips">${["Photoshop","Illustrator","Figma","After Effects","Canva","InDesign","Premiere Pro","Blender"].map(x => `<span class="chip">${x}</span>`).join("")}</div></div>
        </div>
      </div>
      <div style="margin-top:4rem" class="rv"><span class="mono">${cr.label}</span><h3 class="display" style="font-size:clamp(1.8rem,3.5vw,2.6rem);margin-top:.6rem">${cr.title}</h3></div>
      <div class="creds">${cr.items.map(([ti, is, yr, url]) => `<div class="cred rv"><span class="yr">${yr}</span><b>${ti}</b><span class="mono">${is}</span>${url ? `<a href="${url}" target="_blank" rel="noopener">${cr.verify} ↗</a>` : ""}</div>`).join("")}</div>
    </div></section>


    <section class="alt svc-strip"><div class="wrap">
      <div class="svc-row">${t.services.areas.map(([tag, ti]) => `<a class="svc rv" href="#/servicios"><span class="mono wine">${tag}</span><b>${ti}</b></a>`).join("")}
        <a class="svc svc-more rv" href="#/servicios"><b>${t.nav.services} →</b></a></div>
    </div></section>

    <section><div class="wrap">
      ${secHead(ts.label, ts.title, ts.titleAccent, `<a class="btn btn-ghost" href="mailto:${EMAIL}?subject=Testimonio">${ICON.mail} ${ts.leave}</a>`, true)}
      <div class="tests">${ts.items.map(([n, r, tx]) => `<div class="test rv"><span class="q">"</span><p>"${tx}"</p><span class="stars">★★★★★</span><div class="who"><span class="av">${n[0]}</span><span><b>${n}</b><small>${r}</small></span></div></div>`).join("")}</div>
    </div></section>
    ${talkBand()}
    ${contactBlock()}`;
  },

  proyectos() {
    const t = T().projects;
    const groups = AREA_ORDER.filter(a => VISIBLE.some(p => (p.areas || []).includes(a)));
    return `
    <header class="page-head compact"><div class="wrap">
      <span class="mono">${t.label}</span><h1 class="display">${t.title}</h1><p>${t.subtitle}</p>
    </div></header>
    <section style="padding-top:20px"><div class="wrap">
      <div class="filters" id="filters"><button class="on" data-g="">${t.all}</button>${groups.map(g => `<button data-g="${g}">${AREAS[lang][g]}</button>`).join("")}</div>
      <div id="plist"></div>
    </div></section>
    <section class="alt"><div class="wrap">
      ${secHead(t.websLabel, t.websTitle.split(" ").slice(0, -1).join(" "), t.websTitle.split(" ").slice(-1)[0], `<p>${t.websSub}</p>`)}
      <div class="webgrid">${WEBS.map(([n, u, img]) => `<a class="webcard rv" href="${u}" target="_blank" rel="noopener"><span class="wthumb"><img loading="lazy" src="img/webs/${img}.webp" alt="${esc(n)} — sitio web en una pantalla de escritorio"></span><span class="wmeta"><span><b>${n}</b><small>${u.replace(/https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</small></span><span class="arr">↗</span></span></a>`).join("")}</div>
    </div></section>
    ${contactBlock()}`;
  },

  servicios() {
    const s = T().services;
    const icons = ["✦", "▣", "◎"];
    return `
    <header class="page-head svc-head"><div class="wrap">
      <span class="mono">${s.label}</span>
      <h1 class="display">${s.title1}<br><span class="wine">${s.title2}</span><br>${s.title3}</h1>
      <p>${s.intro}</p>
      <div class="ctas" style="margin-top:2rem"><a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${s.cta1}</a><a class="btn btn-ghost" href="#/proyectos">${s.cta2} →</a></div>
    </div></header>
    <section style="padding-top:60px"><div class="wrap">
      ${secHead(s.areasLabel, s.areasTitle, s.areasAccent)}
      <div class="areas">${s.areas.map(([tag, ti, d], i) => { const c = byId(AREA_CASES[i]); return `<div class="area rv"><div class="ico">${icons[i]}</div><span class="mono wine">${tag}</span><h3>${ti}</h3><p>${d}</p>${c ? `<a class="area-case" href="#/proyectos/${c.id}">${T().projects.seeCase} ${esc(L(c, "title").split(" — ")[0])} →</a>` : ""}</div>`; }).join("")}</div>
    </div></section>
    <section class="alt"><div class="wrap">
      ${secHead(s.processLabel, s.processTitle, s.processAccent)}
      <div class="steps">${s.process.map(([ti, d], i) => `<div class="step rv"><span class="big">0${i + 1}</span><h3>${ti}</h3><p>${d}</p></div>`).join("")}</div>
    </div></section>
    <section><div class="wrap">
      ${secHead(s.detailLabel, s.detailTitle, s.detailAccent)}
      ${s.items.map(([ti, sub, items], i) => `<div class="acc rv${i === 0 ? " open" : ""}"><button aria-expanded="${i === 0}"><span class="num">0${i + 1}</span><span><h3>${ti}</h3><span class="acc-tags">${items.slice(0, 5).map(([n]) => `<span>${esc(n)}</span>`).join("")}</span></span><span class="pm">+</span></button>
        <div class="body">${items.map(([n, d]) => `<div class="item"><span><b>${n}</b><span>${d}</span></span></div>`).join("")}</div></div>`).join("")}
    </div></section>
    <section class="alt"><div class="wrap">
      ${secHead(s.faqLabel, s.faqTitle, s.faqAccent)}
      ${s.faq.map(([q, a]) => `<div class="acc faq rv"><button><h3>${q}</h3><span class="pm">+</span></button><div class="body"><p>${a}</p></div></div>`).join("")}
    </div></section>
    <section><div class="wrap"><div class="endcta rv"><div><h3>${s.endTitle}</h3><p>${s.endSub}</p></div>
      <div class="ctas"><a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${s.endCta1}</a><a class="btn btn-ghost" href="#/proyectos">${s.endCta2}</a></div></div></div></section>`;
  },

  blog() {
    const b = T().blog;
    const cats = Object.keys(BLOG_CATS.es).filter(c => POSTS.some(p => p.cat === c));
    return `
    <header class="page-head"><div class="wrap">
      <span class="mono">${b.label}</span><h1 class="display">${b.title1}<br><span class="wine">${b.title2}</span></h1><p>${b.subtitle}</p>
    </div></header>
    <section style="padding-top:20px"><div class="wrap">
      <div class="toolbar"><label class="search"><input id="bq" placeholder="${b.search}" aria-label="${b.search}"></label></div>
      <div class="filters" id="btags"><button class="on" data-t="">${b.all}</button>${cats.map(c => `<button data-t="${c}">${BLOG_CATS[lang][c]}</button>`).join("")}</div>
      <div id="bfeat"></div>
      <p class="mono" id="bcount" style="margin:1rem 0"></p>
      <div class="posts" id="blist"></div>
    </div></section>`;
  },

  post(id) {
    const p = POSTS.find(x => x.id == id), b = T().blog;
    if (!p) return PAGES.blog();
    document.title = p.title[lang] + " — Sofía Suton";
    return `<article class="wrap article">
      <a href="#/blog" class="link-arrow">${b.back}</a>
      <div class="tags" style="margin-top:2rem"><span>${BLOG_CATS[lang][p.cat]}</span></div>
      <h1 class="display">${esc(p.title[lang])}</h1>
      ${p.cover ? `<img class="post-cover" src="${p.cover}" alt="${esc(p.title[lang])}">` : ""}
      <div class="meta" style="justify-content:flex-start;gap:1rem"><span>${p.date[lang]}</span><span>·</span><span>${p.readTime} ${b.readTime}</span></div>
      <div class="content">${md(p.content[lang])}</div>
      <div class="endcta" style="margin-top:3rem"><div><h3>${b.ctaTitle}</h3><p>${b.ctaBody}</p></div><a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${b.ctaBtn}</a></div>
    </article>`;
  },

  contacto() {
    return contactBlock();
  },

  privacidad() {
    const p = T().privacy;
    return `<article class="wrap article"><h1 class="display">${p.title}</h1><div class="content">${p.body.map(x => `<p>${x}</p>`).join("")}</div></article>`;
  },
};

function postCard(p, big) {
  const b = T().blog;
  return `<article class="post rv ${big ? "big" : ""}" data-post="${p.id}" tabindex="0">
    ${p.cover ? `<div class="pcover"><img loading="lazy" src="${p.cover}" alt="${esc(p.title[lang])}"></div>` : ""}
    <div class="tags">${big ? `<span>${b.featured}</span>` : ""}<span>${BLOG_CATS[lang][p.cat]}</span></div>
    <h3>${esc(p.title[lang])}</h3><p>${esc(p.excerpt[lang])}</p>
    <div class="meta"><span>${p.date[lang]} · ${p.readTime} ${b.readTime}</span><span class="rd">${b.read} →</span></div></article>`;
}

/* ---------- Listado de proyectos con filtros ---------- */
function renderProjects() {
  const el = $("#plist"); if (!el) return;
  const t = T().projects;
  const g = $("#filters .on").dataset.g;
  const order = p => (p.featured ? p.featured : 100) * 100 + AREA_ORDER.indexOf((p.areas || [])[0]);
  if (!g) {
    const rank = p => { const d = DESTACADOS.indexOf(p.id); return d >= 0 ? d : 50 + (3000 - (+p.year || 2000)) + order(p) / 100000; };
    const list = [...VISIBLE].sort((x, y) => rank(x) - rank(y));
    el.innerHTML = `<div class="grid">${list.map(card).join("")}</div>`;
  } else {
    const list = VISIBLE.filter(p => (p.areas || []).includes(g)).sort((x, y) => order(x) - order(y));
    el.innerHTML = list.length ? `<p class="mono count">${list.length} ${list.length === 1 ? t.countOne : t.countLabel} · ${AREAS[lang][g]}</p><div class="grid">${list.map(card).join("")}</div>` : `<p class="empty">${t.empty}</p>`;
  }
  observe();
}

function renderPosts() {
  const el = $("#blist"); if (!el) return;
  const b = T().blog;
  const q = ($("#bq").value || "").toLowerCase().trim();
  const tag = $("#btags .on").dataset.t;
  const plain = !tag && !q, feat = plain ? POSTS.filter(p => p.featured).slice(0, 2) : [];
  $("#bfeat").innerHTML = feat.length ? `<span class="mono">${b.featured}</span><div class="feat-posts" style="margin:1rem 0 2.4rem">${feat.map(p => postCard(p, true)).join("")}</div>` : "";
  const list = POSTS.filter(p => !feat.includes(p) && (!tag || p.cat === tag) &&
    (!q || [p.title[lang], p.excerpt[lang], BLOG_CATS[lang][p.cat]].join(" ").toLowerCase().includes(q)));
  $("#bcount").textContent = plain ? b.more || "" : list.length + " " + b.articles;
  el.innerHTML = list.length ? list.map(p => postCard(p)).join("") : `<p class="empty" style="grid-column:1/-1">${b.empty}</p>`;
  observe();
}

/* ---------- Modal de proyecto (galería) ---------- */
const modal = $("#modal");
let cur = { list: [], i: 0, img: 0 };

let lastFocus = null, closeHash = "#/proyectos";
function openProject(id) {
  if (!byId(id)) return;
  const fold = byId(id).inFolder ? folderOf(id) : null;
  if (fold) cur = { list: fold.folder, i: fold.folder.indexOf(id), img: 0, story: 0, parent: { list: [fold.id], i: 0 } };
  else {
    const ctx = $("#plist") ? $$("#plist .card").map(c => c.dataset.id) : VISIBLE.filter(p => p.featured).sort((a, b) => a.featured - b.featured).map(p => p.id);
    if (!ctx.includes(id)) ctx.unshift(id);
    cur = { list: ctx, i: ctx.indexOf(id), img: 0, story: 0, parent: null };
  }
  if (!modal.classList.contains("open")) { lastFocus = document.activeElement; closeHash = /^#\/proyectos\/./.test(location.hash) ? "#/proyectos" : (location.hash || "#/"); }
  modal.classList.add("open"); document.body.style.overflow = "hidden";
  drawProject();
}
/* Cambiar de imagen sin redibujar el modal (no vuelve arriba) */
function showImg(p) {
  const st = $("#stage"); if (!st) return drawProject();
  const n = p.images.length, img = st.querySelector("img"), c = st.querySelector(".count");
  img.src = src(p.images[cur.img]); img.alt = `${L(p, "title")} — ${cur.img + 1}`;
  if (c) c.textContent = `${cur.img + 1} / ${n}`;
  $$("#mbox .thumbs img").forEach(t => t.classList.toggle("on", +t.dataset.k === cur.img));
  const on = $("#mbox .thumbs img.on"), tb = $("#mbox .thumbs"); if (on && tb) tb.scrollLeft = on.offsetLeft - tb.clientWidth / 2 + on.clientWidth / 2;
}
function afterDraw(id) {
  try { history.replaceState(null, "", "#/proyectos/" + id); } catch (e) {}
  const c = $("#mbox .mclose"); if (c) c.focus({ preventScroll: true });
  $("#mbox").scrollTop = 0;
}
function phoneProfile(p) {
  const ph = p.phone, t = T().projects, st = p.stories || [];
  const av = ph.avatar ? `<img src="${src(ph.avatar)}" alt="">` : `<span>${esc(ph.name[0])}</span>`;
  return `<div class="phone"><div class="notch"></div><div class="screen ig">
    <div class="ig-top"><b>${esc(ph.handle || ph.name)}</b><span>☰</span></div>
    <div class="ig-head"><div class="ig-av ${st.length ? "ring" : ""}">${av}</div>
      <div class="ig-stats"><span><b>${ph.posts || ph.feed.length}</b>${t.posts}</span>${ph.followers ? `<span><b>${ph.followers}</b>${t.followers}</span>` : ""}${ph.following ? `<span><b>${ph.following}</b>${t.following}</span>` : ""}</div></div>
    <div class="ig-name">${esc(ph.name)}</div>${ph.bio ? `<div class="ig-bio">${esc(ph.bio)}</div>` : ""}
    ${st.length ? `<div class="ig-hl">${st.slice(0, 5).map((x, k) => `<button data-story="${k}" aria-label="Historia ${k + 1}"><img src="${src(x)}" alt=""></button>`).join("")}</div>` : ""}
    <div class="ig-tabs"><span class="on">▦</span><span>▷</span><span>☺</span></div>
    <div class="ig-grid">${ph.feed.map((x, k) => `<img src="${thumb(x)}" data-feed="${k}" alt="${esc(ph.name)} — post ${k + 1}">`).join("")}</div>
  </div></div>`;
}
function phoneStories(p) {
  const st = p.stories, k = cur.story || 0;
  return `<div class="phone story"><div class="notch"></div><div class="screen">
    <div class="bars">${st.map((_, i) => `<i class="${i < k ? "done" : i === k ? "run" : ""}"></i>`).join("")}</div>
    <img src="${src(st[k])}" alt="">
    <button class="tap l" data-st="-1" aria-label="Anterior"></button><button class="tap r" data-st="1" aria-label="Siguiente"></button>
  </div></div>`;
}
let storyTimer, book, ZL = [], ZI = 0;
const secT = s => (s.t && (s.t[lang] || s.t.es)) || "";
const thumbOr = (im, cols) => (cols || 2) >= 3 ? thumb(im) : src(im);
function drawCase(p) {
  const t = T().projects; ZL = p.sections.flatMap(s => s.imgs);
  const hero = p.hero === "none" ? null : (p.hero || p.sections[0].imgs[0]);
  let k = -1;
  $("#mbox").className = "mbox case";
  $("#mbox").innerHTML = `<button class="mclose" data-close aria-label="Cerrar">×</button>
    ${cur.parent ? `<button class="mback" data-back>‹ ${esc(L(byId(cur.parent.list[cur.parent.i]), "title"))}</button>` : ""}
    ${hero ? `<div class="case-hero" data-zi="${ZL.indexOf(hero)}"><img src="${src(hero)}" alt="${esc(L(p, "title"))}"></div>` : ""}
    <div class="minfo mtop mdesc">
      <div class="mhead"><span class="mono wine">${esc(catOf(p))}${p.year ? " · " + p.year : ""}</span>${tipoTag(p)}</div>
      <h3 id="mtitle">${esc(L(p, "title"))}</h3>
      ${p.tools.length ? `<div class="tools">${p.tools.map(x => `<span>${x}</span>`).join("")}</div>` : ""}
      <p>${esc(L(p, "desc"))}</p>
      ${notaOf(p)}
      ${p.proceso ? (pr => `<div class="case-proc">${[["a", t.procA], ["b", t.procB], ["c", t.procC]].map(([k, lab], i) => `<div><span class="mono wine">${String(i + 1).padStart(2, "0")} · ${lab}</span><p>${esc(pr[k])}</p></div>`).join("")}</div>`)(p.proceso[lang] || p.proceso.es) : ""}
      <nav class="case-toc">${p.sections.map((s, i) => `<a href="#" data-sec="${i}"><span class="mono">${String(i + 1).padStart(2, "0")}</span>${esc(secT(s))}</a>`).join("")}</nav>
    </div>
    ${p.sections.map((s, i) => `<section class="case-sec" id="sec${i}">
      <div class="case-h"><span class="mono wine">${String(i + 1).padStart(2, "0")}</span><h4>${esc(secT(s))}</h4>${s.d ? `<p>${esc(s.d[lang] || s.d.es)}</p>` : ""}</div>
      <div class="case-grid c${s.cols || 2}">${s.imgs.map((im, j) => { k++; return `<button class="case-it${s.wide && s.wide.includes(j) ? " wide" : ""}" data-zi="${k}"><img src="${thumbOr(im, s.cols)}" loading="lazy" alt="${esc(L(p, "title"))} — ${esc(secT(s))} ${j + 1}"></button>`; }).join("")}</div>
    </section>`).join("")}
    <div class="minfo mbottom">
      <div class="mact">
        ${p.pdf ? `<button class="btn btn-ghost" data-pdf="${p.id}">${t.seePdf}</button>` : ""}
        ${p.link ? `<a class="btn btn-ghost" href="${p.link}" target="_blank" rel="noopener">${t.goPage}</a>` : ""}
        <button class="btn btn-ghost" data-copylink>${t.copyLink}</button>
        <a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${t.startProject}</a>
      </div>
    </div>
    ${cur.list.length > 1 ? `<div class="mfoot"><button data-proj="-1">‹ ${t.prev}</button><span>${cur.i + 1} / ${cur.list.length}</span><button data-proj="1">${t.next} ›</button></div>` : ""}`;
  waDecorate(); afterDraw(p.id);
}
function zoomTo(i) {
  ZI = (i + ZL.length) % ZL.length; let z = $("#mbox .zoom.case-z");
  if (!z) { $("#mbox").insertAdjacentHTML("beforeend", `<div class="zoom case-z"><img alt=""><button class="znav p" data-zn="-1" aria-label="Anterior">‹</button><button class="znav n" data-zn="1" aria-label="Siguiente">›</button><button class="zx" data-zx aria-label="Cerrar">×</button><span class="zc mono"></span></div>`); z = $("#mbox .zoom.case-z"); }
  z.querySelector("img").src = src(ZL[ZI]); z.querySelector(".zc").textContent = `${ZI + 1} / ${ZL.length}`;
}

function drawProject() {
  clearTimeout(storyTimer); if (book) { try { book.destroy(); } catch (e) {} book = null; }
  const p = PROJECTS.find(x => x.id === cur.list[cur.i]), t = T().projects, n = p.images.length;
  if (has(p.folder)) { drawFolder(p); return afterDraw(p.id); }
  if (has(p.sections)) { drawCase(p); return; }
  const feed = p.phone && has(p.phone.feed), showcase = feed || has(p.stories);
  $("#mbox").className = "mbox";
  $("#mbox").innerHTML = `<button class="mclose" data-close aria-label="Cerrar">×</button>
    ${cur.parent ? `<button class="mback" data-back>‹ ${esc(L(byId(cur.parent.list[cur.parent.i]), "title"))}</button>` : ""}
    ${showcase ? `<div class="showcase">
        ${feed ? `<div><span class="mono">${t.feedLabel}</span>${phoneProfile(p)}</div>` : ""}
        ${has(p.stories) ? `<div><span class="mono">${t.stories}</span><div id="storybox">${phoneStories(p)}</div></div>` : ""}
      </div>` : ""}
    ${has(p.videos) ? `<div class="videos">${p.videos.map(v => `<video src="${src(v)}" poster="${src(v.replace("video/", "img/").replace(".mp4", ".webp"))}" controls playsinline muted loop preload="none"></video>`).join("")}</div>` : ""}
    ${has(p.flip) ? `<div class="book"><div id="flip"></div>
        <div class="book-ctl"><button data-book="-1" aria-label="Anterior">‹</button><span class="mono" id="bookpg">1 / ${p.flip.length}</span><button data-book="1" aria-label="Siguiente">›</button></div>
        <p class="mono book-hint">${t.flipHint}</p></div>`
    : n ? `<div class="stage" id="stage">
      <img src="${src(p.images[cur.img])}" alt="${esc(L(p, "title"))} — ${cur.img + 1}">
      ${n > 1 ? `<button class="nav p" data-img="-1" aria-label="Anterior">‹</button><button class="nav n" data-img="1" aria-label="Siguiente">›</button><span class="count">${cur.img + 1} / ${n}</span>` : ""}
    </div>
    ${n > 1 ? `<div class="thumbs">${p.images.map((im, k) => `<img src="${thumb(im)}" data-k="${k}" class="${k === cur.img ? "on" : ""}" alt="${esc(L(p, "title"))} — ${k + 1}">`).join("")}</div>` : ""}` : ""}
    <div class="minfo mtop mdesc">
      <div class="mhead"><span class="mono wine">${esc(catOf(p))}${p.year ? " · " + p.year : ""}</span>${tipoTag(p)}</div>
      <h3 id="mtitle">${esc(L(p, "title"))}</h3>
      ${p.tools.length ? `<div class="tools">${p.tools.map(x => `<span>${x}</span>`).join("")}</div>` : ""}
      <p>${esc(L(p, "desc"))}</p>
      ${notaOf(p)}
      ${caseHtml(p)}
    </div>
    <div class="minfo mbottom">
      <div class="mact">
        ${p.pdf ? `<button class="btn btn-ghost" data-pdf="${p.id}">${t.seePdf}</button>` : ""}
        ${p.link ? `<a class="btn btn-ghost" href="${p.link}" target="_blank" rel="noopener">${t.goPage}</a>` : ""}
        ${p.ref && byId(p.ref) ? `<button class="btn btn-ghost" data-ref="${p.ref}">${t.seeFull}</button>` : ""}
        <button class="btn btn-ghost" data-copylink>${t.copyLink}</button>
        <a class="btn btn-primary" href="${WHATSAPP}" target="_blank" rel="noopener">${t.startProject}</a>
      </div>
    </div>
    ${cur.list.length > 1 ? `<div class="mfoot"><button data-proj="-1">‹ ${t.prev}</button><span>${cur.i + 1} / ${cur.list.length}</span><button data-proj="1">${t.next} ›</button></div>` : ""}`;
  waDecorate(); afterDraw(p.id); autoScrollPhones();
  if (has(p.stories)) runStory(p);
  if (has(p.flip) && window.St) {
    const fl = $("#flip"), avail = (fl.parentElement.clientWidth || 600) - 24, R = 1100 / 778;
    const two = avail >= 620;
    let pw = two ? Math.min(400, avail / 2) : Math.min(380, avail);
    pw = Math.floor(Math.min(pw, (innerHeight * .7) / R)); const ph = Math.round(pw * R);
    fl.style.width = (two ? pw * 2 : pw) + "px"; fl.style.height = ph + "px";
    book = new St.PageFlip(fl, { width: pw, height: ph, size: "fixed", usePortrait: !two, autoSize: false, showCover: true, maxShadowOpacity: .45, mobileScrollSupport: false, drawShadow: true });
    fl.innerHTML = p.flip.map((x, k) => `<div class="fpage"${k === 0 || k === p.flip.length - 1 ? ' data-density="hard"' : ""}><img src="${src(x)}" alt="${esc(L(p, "title"))} — ${k + 1}" draggable="false"></div>`).join("");
    book.loadFromHTML(fl.querySelectorAll(".fpage"));
    const center = i => { fl.style.transform = !two ? "" : i === 0 ? `translateX(${-pw / 2}px)` : i >= p.flip.length - 1 ? `translateX(${pw / 2}px)` : ""; };
    fl.style.transition = "transform .6s ease"; center(0);
    book.on("flip", e => { center(e.data); const el = $("#bookpg"); if (el) el.textContent = (e.data + 1) + " / " + p.flip.length; });
  }
}
function drawFolder(f) {
  const t = T().projects;
  $("#mbox").className = "mbox";
  $("#mbox").innerHTML = `<button class="mclose" data-close aria-label="Cerrar">×</button>
    <div class="minfo folder-head"><div class="mhead"><span class="mono wine">${esc(catOf(f))}</span>${tipoTag(f)}</div><h3 id="mtitle">${esc(L(f, "title"))}</h3><p>${esc(L(f, "desc"))}</p>${notaOf(f)}</div>
    <div class="folder-grid">${f.folder.map((id, k) => { const c = byId(id); return `<button class="fitem" data-child="${k}"><span class="thumb"><img src="${thumb(coverOf(c))}" alt="${esc(L(c, "title"))}"></span><span class="mono wine">${esc(catOf(c))}</span><b>${esc(L(c, "title"))}</b></button>`; }).join("")}</div>
    ${cur.list.length > 1 ? `<div class="mfoot"><button data-proj="-1">‹ ${t.prev}</button><span>${cur.i + 1} / ${cur.list.length}</span><button data-proj="1">${t.next} ›</button></div>` : ""}`;
}
function runStory(p) { clearTimeout(storyTimer); storyTimer = setTimeout(() => moveStory(p, 1), 5000); }
function moveStory(p, d) {
  cur.story = ((cur.story || 0) + d + p.stories.length) % p.stories.length;
  const box = $("#storybox"); if (!box) return;
  box.innerHTML = phoneStories(p); runStory(p);
}
function openPdf(id) {
  const p = PROJECTS.find(x => x.id === id), t = T().projects;
  $("#mbox").className = "mbox pdfbox";
  $("#mbox").innerHTML = `<button class="mclose" data-close aria-label="Cerrar">×</button>
    <iframe class="pdfframe" src="${src(p.pdf)}#toolbar=1&navpanes=0" title="${esc(L(p, "title"))}"></iframe>
    <div class="minfo" style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap">
      <div><span class="mono wine">${esc(catOf(p))}</span><h3>${esc(L(p, "title"))}</h3></div>
      <a class="btn btn-primary btn-sm" href="${src(p.pdf)}" target="_blank" rel="noopener">${t.openPdf} ↗</a></div>`;
  modal.classList.add("open"); document.body.style.overflow = "hidden";
}
function closeModal() {
  clearTimeout(storyTimer); if (book) { try { book.destroy(); } catch (e) {} book = null; }
  modal.classList.remove("open"); document.body.style.overflow = ""; $("#mbox").innerHTML = "";
  try { history.replaceState(null, "", closeHash); } catch (e) {}
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

modal.addEventListener("click", e => {
  const p = PROJECTS.find(x => x.id === cur.list[cur.i]);
  if (e.target === modal || e.target.closest("[data-close]")) return closeModal();
  const zn = e.target.closest("[data-zn]"); if (zn) return zoomTo(ZI + +zn.dataset.zn);
  if (e.target.closest("[data-zx]") || (e.target.classList && e.target.classList.contains("case-z"))) return $("#mbox .case-z").remove();
  const zi = e.target.closest("[data-zi]"); if (zi && +zi.dataset.zi >= 0) return zoomTo(+zi.dataset.zi);
  const sc = e.target.closest("[data-sec]"); if (sc) { e.preventDefault(); const el = $("#sec" + sc.dataset.sec); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  const zm = e.target.closest("[data-zoom]"); if (zm) return zm.remove();
  if (e.target.closest("[data-copylink]")) { navigator.clipboard.writeText(location.href).then(() => toast(T().projects.linkCopied), () => toast(location.href)); return; }
  const ch = e.target.closest("[data-child]");
  if (ch) { cur = { parent: { list: cur.list, i: cur.i }, list: p.folder, i: +ch.dataset.child, img: 0, story: 0 }; return drawProject(); }
  if (e.target.closest("[data-back]")) { cur = { list: cur.parent.list, i: cur.parent.i, img: 0, story: 0 }; return drawProject(); }
  const stb = e.target.closest("[data-st]"), sth = e.target.closest("[data-story]"), bk = e.target.closest("[data-book]"), fd = e.target.closest("[data-feed]");
  if (stb) return moveStory(p, +stb.dataset.st);
  if (sth) { cur.story = +sth.dataset.story - 1; return moveStory(p, 1); }
  if (bk && book) return bk.dataset.book > 0 ? book.flipNext() : book.flipPrev();
  if (fd) { $("#mbox").insertAdjacentHTML("beforeend", `<div class="zoom" data-zoom><img src="${src(p.phone.feed[+fd.dataset.feed])}" alt=""></div>`); return; }
  const im = e.target.closest("[data-img]"), th = e.target.closest("[data-k]"), pr = e.target.closest("[data-proj]"), pdf = e.target.closest("[data-pdf]");
  if (im) { cur.img = (cur.img + +im.dataset.img + p.images.length) % p.images.length; showImg(p); }
  if (th) { cur.img = +th.dataset.k; showImg(p); }
  if (pr) { cur.i = (cur.i + +pr.dataset.proj + cur.list.length) % cur.list.length; cur.img = 0; cur.story = 0; drawProject(); }
  if (pdf) openPdf(pdf.dataset.pdf);
  const rf = e.target.closest("[data-ref]"); if (rf) openProject(rf.dataset.ref);
});
document.addEventListener("keydown", e => {
  if (!modal.classList.contains("open")) return;
  const cz = $("#mbox .case-z");
  if (cz) { if (e.key === "Escape") return cz.remove(); if (e.key === "ArrowRight" || e.key === "ArrowLeft") return zoomTo(ZI + (e.key === "ArrowRight" ? 1 : -1)); }
  if (e.key === "Escape") return closeModal();
  if (e.key === "Tab") {
    const f = $$('#mbox button, #mbox a[href], #mbox video, #mbox iframe').filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    return;
  }
  if (book && (e.key === "ArrowRight" || e.key === "ArrowLeft")) return e.key === "ArrowRight" ? book.flipNext() : book.flipPrev();
  const b = $(`#mbox [data-img="${e.key === "ArrowRight" ? 1 : -1}"]`);
  if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && b) b.click();
});

/* ---------- Router ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, "");
  if (h && !h.includes("/") && document.getElementById(h)) return; // ancla interna
  const [page, arg] = h.split("/");
  if (page === "proyectos" && arg) {
    if (!$("#plist")) { location.replace("#/proyectos"); route(); }
    closeHash = "#/proyectos"; return openProject(decodeURIComponent(arg));
  }
  if (modal.classList.contains("open")) { modal.classList.remove("open"); document.body.style.overflow = ""; $("#mbox").innerHTML = ""; }
  const key = PAGES[page] ? page : "home";
  const tf = PAGE_TITLES[key === "post" ? "blog" : key];
  const post = key === "blog" && arg && typeof POSTS !== "undefined" && POSTS.find(x => String(x.id) === arg);
  document.title = post ? `${(post.title && (post.title[lang] || post.title.es)) || T().nav.blog} — Sofía Suton` : tf ? `${tf(T())} — Sofía Suton` : `Sofía Suton — ${T().hero.role}`;
  const view = $("#view");
  view.innerHTML = page === "blog" && arg ? PAGES.post(arg) : PAGES[key]();
  view.classList.remove("view"); void view.offsetWidth; view.classList.add("view");
  $$("#links a").forEach(a => a.classList.toggle("active", (a.dataset.page || "home") === (key === "post" ? "blog" : key)));
  $("#links").classList.remove("open");
  window.scrollTo(0, 0);
  bindPage();
  if (key === "home") enhanceHome();
  fitTitles();
  rtlArrows();
}

/* Abrir el mail: Gmail en la compu (muchos no tienen app de correo), app de mail en el celu. Siempre copia la dirección. */
function openMail(subject, body) {
  try { navigator.clipboard.writeText(EMAIL); } catch (e) {}
  toast(T().contact.mailCopied + " " + EMAIL);
  const q = `su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  if (matchMedia("(pointer: fine)").matches) window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&${q}`, "_blank", "noopener");
  else location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* En hebreo las flechas apuntan al otro lado */
function rtlArrows(root = document.body) {
  if (lang !== "he") return;
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) if (/[→←]/.test(n.nodeValue)) n.nodeValue = n.nodeValue.replace(/[→←]/g, c => c === "→" ? "←" : "→");
}

/* Títulos gigantes: si no entran en el ancho, se achican hasta entrar */
function fitTitles() {
  $$(".display").forEach(el => {
    el.style.transition = "none"; el.style.fontSize = "";
    let fs = parseFloat(getComputedStyle(el).fontSize), i = 0;
    while (el.scrollWidth > el.clientWidth + 1 && fs > 18 && i++ < 40) { fs -= 2; el.style.fontSize = fs + "px"; }
  });
}
addEventListener("resize", () => { clearTimeout(fitTitles.t); fitTitles.t = setTimeout(fitTitles, 120); });
if (document.fonts) { document.fonts.ready.then(fitTitles); document.fonts.addEventListener("loadingdone", fitTitles); }
addEventListener("load", fitTitles);

function bindPage() {
  if ($("#plist")) {
    renderProjects();
    $("#filters").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#filters button").forEach(x => x.classList.toggle("on", x === b)); renderProjects(); });
  }
  if ($("#blist")) {
    renderPosts();
    $("#bq").addEventListener("input", renderPosts);
    $("#btags").addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; $$("#btags button").forEach(x => x.classList.toggle("on", x === b)); renderPosts(); });
  }
  $$(".acc > button").forEach(b => b.addEventListener("click", () => { const o = b.parentElement.classList.toggle("open"); b.setAttribute("aria-expanded", o); }));
  const f = $("#cform");
  if (f) f.addEventListener("submit", e => {
    e.preventDefault(); const d = new FormData(f), t = T().contact;
    const b = f.querySelector("button[type=submit]"), label = b.innerHTML;
    b.disabled = true; b.textContent = t.sending;
    const subject = "Nuevo mensaje desde el portfolio — " + d.get("nombre");
    let url;
    if (typeof WEB3FORMS_KEY !== "undefined" && WEB3FORMS_KEY) { url = "https://api.web3forms.com/submit"; d.append("access_key", WEB3FORMS_KEY); d.append("subject", subject); d.append("from_name", "Portfolio Sofía Suton"); }
    else if (typeof FORMSPREE_ID !== "undefined" && FORMSPREE_ID) { url = "https://formspree.io/f/" + FORMSPREE_ID; d.append("_subject", subject); }
    else { url = "https://formsubmit.co/ajax/" + EMAIL; d.append("_subject", subject); d.append("_template", "table"); d.append("_captcha", "false"); }
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 9000);
    const msg = { nombre: d.get("nombre"), email: d.get("email"), mensaje: d.get("mensaje") };
    fetch(url, { method: "POST", body: d, headers: { Accept: "application/json" }, signal: ctl.signal })
      .then(r => r.json().catch(() => ({})).then(j => { if (!r.ok || j.success === false || j.success === "false") throw 0; }))
      .then(() => { f.reset(); f.hidden = true; const ok = $("#cfok"); ok.hidden = false; ok.scrollIntoView({ behavior: "smooth", block: "center" }); })
      .catch(() => showFail(msg))
      .finally(() => { clearTimeout(timer); b.disabled = false; b.innerHTML = label; });
  });
  function showFail(m) {
    const t = T().contact, fail = $("#cffail");
    const text = `Hola Sofía! Soy ${m.nombre} (${m.email}).\n\n${m.mensaje}`;
    fail.querySelector("[data-fwa]").href = `${WHATSAPP}?text=${encodeURIComponent(text)}`;
    fail.querySelector("[data-fmail]").onclick = () => openMail("Hola Sofía — " + m.nombre, text);
    f.hidden = true; fail.hidden = false; fail.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  const fail = $("#cffail");
  if (fail) fail.querySelector("[data-fback]").onclick = () => { fail.hidden = true; f.hidden = false; };
  const ok = $("#cfok");
  if (ok) ok.querySelector("[data-another]").onclick = () => { ok.hidden = true; f.hidden = false; f.querySelector("input").focus(); };
  $$("[data-goform]").forEach(x => x.onclick = () => openMail("Hola Sofía", ""));
  waDecorate();
  observe();
}

document.addEventListener("click", e => {
  const ml = e.target.closest('a[href^="mailto:"]');
  if (ml && matchMedia("(pointer: fine)").matches) { e.preventDefault(); const u = new URL(ml.href); return openMail(u.searchParams.get("subject") || "Hola Sofía", u.searchParams.get("body") || ""); }
  const c = e.target.closest(".card[data-id]"); if (c) return openProject(c.dataset.id);
  const p = e.target.closest("[data-post]"); if (p) location.hash = "#/blog/" + p.dataset.post;
  const s = e.target.closest("[data-scroll]"); if (s) { e.preventDefault(); $(s.getAttribute("href")).scrollIntoView({ behavior: "smooth" }); }
});
document.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const c = e.target.closest?.(".card[data-id],[data-post]"); if (c) c.click();
});

/* ---------- Aparición al scrollear ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .1 });
function observe() { $$(".rv:not(.in)").forEach(el => io.observe(el)); }

/* ---------- Idioma ---------- */
function setLang(l) {
  lang = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  document.documentElement.lang = l;
  document.documentElement.dir = l === "he" ? "rtl" : "ltr";
  $$(".langs button").forEach(b => b.classList.toggle("on", b.dataset.l === l));
  const t = T();
  $$("[data-i18n]").forEach(el => { el.textContent = el.dataset.i18n.split(".").reduce((o, k) => o[k], t); });
  route();
}

/* ---------- Tema ---------- */
const root = document.documentElement, themeBtn = $("#theme");
const setTheme = th => { root.dataset.theme = th; themeBtn.textContent = th === "dark" ? "☀" : "☾"; try { localStorage.setItem("theme", th); } catch (e) {} };
try { if (localStorage.getItem("theme") === "dark") setTheme("dark"); } catch (e) {}
/* ---------- Efecto balde + pincel al cambiar de tema ---------- */
const BUCKET = `<svg viewBox="0 0 120 120" aria-hidden="true">
  <ellipse cx="60" cy="112" rx="34" ry="5" fill="rgba(0,0,0,.18)"/>
  <path d="M26 40 L34 104 Q60 114 86 104 L94 40 Z" fill="#C9577D"/>
  <path d="M26 40 L34 104 Q60 114 86 104 L94 40 Z" fill="url(#bk-sh)"/>
  <ellipse cx="60" cy="40" rx="34" ry="10" fill="#8A2849"/>
  <ellipse cx="60" cy="40" rx="28" ry="7" class="pc-paint"/>
  <path d="M27 42 Q60 -8 93 42" fill="none" stroke="#5a2a3a" stroke-width="4" stroke-linecap="round"/>
  <rect x="40" y="62" width="40" height="22" rx="4" fill="#F9F5F1" opacity=".9"/>
  <text x="60" y="78" text-anchor="middle" font-family="Syne,sans-serif" font-weight="800" font-size="13" fill="#28151C">ss.</text>
  <defs><linearGradient id="bk-sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient></defs>
</svg>`;
const BRUSH = `<svg viewBox="0 0 60 200" aria-hidden="true">
  <rect x="24" y="96" width="12" height="100" rx="6" fill="#B07A52"/>
  <rect x="24" y="96" width="4" height="100" rx="2" fill="#fff" opacity=".25"/>
  <rect x="17" y="70" width="26" height="30" rx="3" fill="#C8C2C6"/>
  <rect x="17" y="78" width="26" height="4" fill="#9C9599"/>
  <path d="M14 72 Q12 30 18 6 Q30 -2 42 6 Q48 30 46 72 Z" class="pc-paint"/>
  <path d="M20 66 L22 14 M30 66 L30 8 M40 66 L38 14" stroke="rgba(0,0,0,.15)" stroke-width="2"/>
</svg>`;
let painting = false;
async function paintTheme(next) {
  if (painting) return;
  if (!Element.prototype.animate) return setTheme(next);
  painting = true;
  const bg = next === "dark" ? "#1A0F13" : "#F9F5F1";
  const paint = next === "dark" ? "#2A1820" : "#EFE6DE";
  const ov = document.createElement("div");
  ov.className = "paint-ov";
  ov.style.setProperty("--paint", bg);
  ov.style.setProperty("--paint-edge", paint);
  ov.innerHTML = `<div class="pstroke s0"></div><div class="pstroke s1"></div><div class="pstroke s2"></div><div class="pbucket">${BUCKET}</div><div class="pbrush">${BRUSH}</div>`;
  document.body.appendChild(ov);
  const W = innerWidth, H = innerHeight, r = themeBtn.getBoundingClientRect();
  const bucket = ov.querySelector(".pbucket"), brush = ov.querySelector(".pbrush");
  const bx = Math.min(W - 130, Math.max(10, r.left - 40)), by = r.bottom + 6;
  bucket.style.left = bx + "px"; bucket.style.top = by + "px";
  const ease = "cubic-bezier(.45,.05,.35,1)";
  try {
    await bucket.animate([{ transform: "translateY(-30px) scale(.3)", opacity: 0 }, { transform: "translateY(4px) scale(1.05)", opacity: 1 }, { transform: "none", opacity: 1 }], { duration: 320, easing: "ease-out", fill: "forwards" }).finished;
    await bucket.animate([{ transform: "rotate(0)" }, { transform: "rotate(-38deg)" }], { duration: 220, easing: "ease-in-out", fill: "forwards" }).finished;
    const rows = [0, 1, 2], rowH = H / 3, dur = 430;
    for (const i of rows) {
      const ltr = i % 2 === 1;
      const y = rowH * i + rowH / 2 - 140;
      const from = ltr ? -110 : W + 30, to = ltr ? W + 30 : -110;
      const startX = i === 0 ? bx + 20 : from, startY = i === 0 ? by + 10 : y;
      const stroke = ov.querySelector(".s" + i);
      stroke.style.transformOrigin = ltr ? "left center" : "right center";
      stroke.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: dur, easing: ease, fill: "forwards" });
      await brush.animate([
        { transform: `translate(${startX}px,${startY}px) rotate(${ltr ? 70 : -70}deg)`, opacity: i === 0 ? 0 : 1 },
        { transform: `translate(${(from + to) / 2}px,${y + 14}px) rotate(${ltr ? 80 : -80}deg)`, opacity: 1, offset: .5 },
        { transform: `translate(${to}px,${y}px) rotate(${ltr ? 70 : -70}deg)`, opacity: 1 }
      ], { duration: dur, easing: ease, fill: "forwards" }).finished;
      if (i === 0) bucket.animate([{ transform: "rotate(-38deg)", opacity: 1 }, { transform: "rotate(0) translateY(-20px) scale(.4)", opacity: 0 }], { duration: 300, fill: "forwards" });
    }
    setTheme(next);
    await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    await ov.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, fill: "forwards" }).finished;
  } catch (e) { setTheme(next); }
  ov.remove(); painting = false;
}
themeBtn.onclick = () => paintTheme(root.dataset.theme === "dark" ? "light" : "dark");

/* ---------- Varios ---------- */
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 2500); }
$("#burger").onclick = () => $("#links").classList.toggle("open");
$$(".langs button").forEach(b => b.onclick = () => setLang(b.dataset.l));
const prog = $("#progress"), topBtn = $("#top");
addEventListener("scroll", () => {
  const h = document.documentElement;
  prog.style.width = (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) * 100) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
$("#year").textContent = new Date().getFullYear();
addEventListener("hashchange", route);
setLang(lang);


/* ---------- Pantalla de carga: el logo se dibuja con pincel ---------- */
(() => {
  const ld = document.getElementById("loader"); if (!ld) return;
  const start = performance.now();
  const done = () => {
    const wait = Math.max(0, 1500 - (performance.now() - start));
    setTimeout(() => { ld.classList.add("out"); try { sessionStorage.setItem("seen", "1"); } catch (e) {} setTimeout(() => ld.remove(), 700); }, wait);
  };
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, new Promise(r => setTimeout(r, 1200))]).then(() => {
    try {
      const t = ld.querySelector(".ld-text"), bb = t.getBBox(), d = ld.querySelector(".ld-dot"), sw = ld.querySelector(".ld-swoosh"), svg = ld.querySelector("svg");
      const end = bb.x + bb.width;
      d.setAttribute("cx", end + 26); d.setAttribute("cy", 136);
      sw.setAttribute("d", `M${bb.x + 8} 182 C ${bb.x + end * .3} 164, ${end * .7} 196, ${end + 40} 174`);
      svg.setAttribute("viewBox", `0 0 ${end + 70} 200`);
    } catch (e) {}
    ld.classList.add("go"); done();
  });
})();

/* ---------- Cursor: flecha nativa por CSS + etiqueta "Ver" sobre proyectos ---------- */
(() => {
  if (!matchMedia("(pointer: fine)").matches) return;
  const c = document.getElementById("cursor"); if (!c) return;
  c.innerHTML = `<span class="clabel"></span>`;
  const label = c.firstChild;
  let on = false;
  addEventListener("mousemove", e => { if (on) c.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`; }, { passive: true });
  document.addEventListener("mouseover", e => {
    const big = e.target.closest(".card, .fitem, [data-post]");
    if (big) { label.textContent = big.matches("[data-post]") ? T().projects.read : T().projects.view; c.style.transform = `translate3d(${e.clientX}px,${e.clientY}px,0)`; }
    on = !!big; c.classList.toggle("big", on);
  });
})();

/* ---------- Celular con scroll automático por el feed ---------- */
function autoScrollPhones() {
  $$("#mbox .screen.ig").forEach(sc => {
    if (sc.dataset.auto) return; sc.dataset.auto = 1;
    let paused = false, dir = 1, hold = 90, last = performance.now();
    const stop = () => { paused = true; }, go = () => { paused = false; last = performance.now(); };
    sc.addEventListener("mouseenter", stop); sc.addEventListener("mouseleave", go);
    sc.addEventListener("touchstart", stop, { passive: true }); sc.addEventListener("touchend", () => setTimeout(go, 2500));
    const step = now => {
      if (!sc.isConnected) return;
      const dt = Math.min(50, now - last); last = now;
      const max = sc.scrollHeight - sc.clientHeight;
      if (!paused && max > 0) {
        if (hold > 0) hold -= dt / 16;
        else {
          sc.scrollTop += dir * (dir > 0 ? .045 : .35) * dt;
          if (dir > 0 && sc.scrollTop >= max - 1) { dir = -1; hold = 70; }
          else if (dir < 0 && sc.scrollTop <= 0) { dir = 1; hold = 110; }
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

/* GoatCounter: contar también las vistas de la navegación por # */
window.addEventListener("hashchange", () => { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: location.pathname + location.hash.replace(/^#/, "") }); });
