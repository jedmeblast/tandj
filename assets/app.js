const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Navigation */
const bar = $(".bar"), menu = $(".menu");
const solid = () => bar.classList.toggle("solid", scrollY > 60);
addEventListener("scroll", solid, { passive: true }); solid();
const setMenu = o => { bar.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => setMenu(!bar.classList.contains("open"));
$$("nav a").forEach(a => a.onclick = () => setMenu(false));

/* Hero slideshow: only photos that load are used */
const screenType = matchMedia("(max-width: 860px)").matches ? "phone" : "wide";
const slides = GALLERY.slides.length ? GALLERY.slides.map(s => [s, "50% 30%", "both"]) : HERO;
slides.filter(h => h[2] === "both" || h[2] === screenType).forEach(([src, focus]) => {
  const d = el("div");
  d.style.backgroundImage = `url("${src}")`;
  d.style.backgroundPosition = focus;
  if (!$(".slides div")) d.classList.add("on");
  $(".slides").append(d);
});
if (!calm) setInterval(() => {
  const s = $$(".slides div"); if (s.length < 2) return;
  const i = s.findIndex(d => d.classList.contains("on"));
  s[i].classList.remove("on"); s[(i + 1) % s.length].classList.add("on");
}, 6000);

/* Anniversary clock, in Philippine time */
const PH = 8 * 36e5;
function tick() {
  const n = new Date(Date.now() + PH);               // read with getUTC*
  const start = Date.UTC(2021, 11, 4);
  const at = m => Date.UTC(2021, 11 + m, 4);
  let months = (n.getUTCFullYear() - 2021) * 12 + n.getUTCMonth() - 11;
  if (at(months) > n) months--;
  const rest = Math.max(0, n - Math.max(start, at(months)));
  const v = { y: Math.floor(months / 12), mo: months % 12, d: Math.floor(rest / 864e5),
              h: Math.floor(rest / 36e5) % 24, m: Math.floor(rest / 6e4) % 60, s: Math.floor(rest / 1e3) % 60 };
  for (const k in v) $(`[data-u=${k}]`).textContent = v[k];
  const today = n.getUTCMonth() === 11 && n.getUTCDate() === 4 && v.y > 0;
  const suffix = ["th","st","nd","rd"][(v.y % 100 - 20) % 10] || ["th","st","nd","rd"][v.y % 100] || "th";
  $("#anniv").textContent = today ? `Happy ${v.y}${suffix} anniversary, Jed and Tessa` : "Married since December 4, 2021";
  if (today && !tick.done) { tick.done = true; petals(); }
}
function petals() {
  if (calm) return;
  for (let i = 0; i < 40; i++) {
    const p = el("i", { className: "petal" });
    p.style.cssText = `left:${Math.random() * 100}vw;animation-duration:${4 + Math.random() * 4}s;animation-delay:${Math.random() * 3}s;--x:${Math.random() * 200 - 100}px;opacity:${.5 + Math.random() / 2}`;
    p.onanimationend = () => p.remove();
    ($("#note[open]") || document.body).append(p);
  }
}
tick(); setInterval(tick, 1000);

/* Note */
$("#noteBody").append(...[NOTE.greeting, ...NOTE.lines, NOTE.sign].map(t => el("p", { textContent: t })));
const openNote = () => { if (!$("#note").open) { $("#note").showModal(); petals(); } };
$("#openNote").onclick = openNote;
openNote();                                   // the note is the first thing a visitor sees
$$("[data-close]").forEach(b => b.onclick = () => b.closest("dialog").close());

/* Story photos uploaded in the admin replace the defaults */
const storyImg = $$("#story figure img");           // first, proposal, proposal hover, married
["first", "proposal", "proposal2", "married"].forEach((slot, i) => { if (GALLERY.story?.[slot]) storyImg[i].src = GALLERY.story[slot]; });
const hover = storyImg[2], dropHover = () => hover.remove();
hover.onerror = dropHover;

/* Proposal photos: change every 4 seconds, or when tapped */
const swap = $(".swap");
let swapTimer;
const flip = () => { if (hover.isConnected && hover.naturalWidth) swap.classList.toggle("alt"); else swap.classList.remove("alt"); };
const autoFlip = () => { clearInterval(swapTimer); if (!calm) swapTimer = setInterval(flip, 4000); };
const tapFlip = () => { flip(); autoFlip(); };            // a tap restarts the 4 seconds
swap.onclick = tapFlip;
swap.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapFlip(); } };
hover.loading = "eager";
autoFlip();

/* Proposal */
$("#proposal").append(...PROPOSAL.map(t => el("p", { textContent: t })));
$("#more").onclick = e => {
  const open = !$("#proposal").classList.toggle("clip");
  e.target.setAttribute("aria-expanded", open);
  e.target.textContent = open ? "Show less" : "Read the whole story";
};

/* Galleries and photo viewer */
const box = $("#box"); let set = [], at = 0;
function show(i) {
  at = (i + set.length) % set.length;
  $("img", box).src = set[at].src; $("img", box).alt = set[at].alt;
  $("span", box).textContent = `${at + 1} of ${set.length}`;
  $$("[data-step]", box).forEach(b => b.hidden = set.length < 2);
}
const view = (list, i) => { set = list; show(i); box.showModal(); };
$$(".gallery").forEach(g => {
  const files = GALLERY[g.dataset.set === "WEDDING" ? "wedding" : "prenup"];
  if (!files.length) g.replaceWith(el("p", { className: "sub", textContent: "Photos coming soon." }));
  const label = g.dataset.set === "WEDDING" ? "Wedding photo" : "Pre-nup photo";
  files.forEach((src, i) => {
    const b = el("button"), img = el("img", { src, alt: `${label} ${i + 1}`, loading: "lazy" });
    img.onerror = () => b.remove();
    b.onclick = () => { const l = $$("img", g); view(l, l.indexOf(img)); };
    b.append(img); g.append(b);
  });
});
$$("[data-zoom]").forEach(i => i.onclick = () => view([i], 0));
$$("[data-step]").forEach(b => b.onclick = () => show(at + +b.dataset.step));
box.onclick = e => { if (e.target === box) box.close(); };
box.onkeydown = e => { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); };
let x0;
box.ontouchstart = e => x0 = e.touches[0].clientX;
box.ontouchend = e => { const d = e.changedTouches[0].clientX - x0; if (!box.classList.contains("zoomed") && Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); };

/* Videos uploaded in the admin replace the default files */
["sde", "std"].forEach((slot, i) => { const src = GALLERY.videos?.[slot]; if (src) $$("video")[i].src = src; });

/* Videos: playing one pauses the other */
$$("video").forEach(v => v.onplay = () => $$("video").forEach(o => o !== v && o.pause()));

/* He said, she said */
let q = 0;
function ask(i) {
  q = (i + QA.length) % QA.length;
  $("#qn").textContent = `Question ${q + 1} of ${QA.length}`;
  $("#qq").textContent = QA[q].q;
  $$(".ans").forEach(b => { b.classList.remove("shown"); $(".val", b).textContent = "Tap to reveal"; });
}
$$(".ans").forEach(b => b.onclick = () => { b.classList.add("shown"); $(".val", b).textContent = QA[q][b.dataset.who]; });
$("#next").onclick = () => ask(q + 1);
$("#prev").onclick = () => ask(q - 1);
$("#shuffle").onclick = () => ask(q + 1 + Math.floor(Math.random() * (QA.length - 1)));
ask(0);
QA.forEach(x => {
  const li = el("li");
  li.append(el("strong", { textContent: x.q }), el("div", { textContent: `Jed: ${x.j}` }), el("div", { textContent: `Tessa: ${x.t}` }));
  $("#all").append(li);
});

/* A seat plan uploaded in the admin replaces the default */
[["seatplan", "#p4", "Seat plan"]].forEach(([key, panel, label]) => {
  if (GALLERY[key]?.length) $(panel).replaceChildren(...GALLERY[key].map((src, i) => {
    const img = el("img", { src, alt: `${label} ${i + 1}`, loading: "lazy" });
    img.dataset.zoom = "";
    img.onclick = () => view([img], 0);
    return img;
  }));
});

/* Tabs and suppliers */
$$("[role=tab]").forEach(t => t.onclick = () => $$("[role=tab]").forEach(o => {
  o.setAttribute("aria-selected", o === t); $("#" + o.getAttribute("aria-controls")).hidden = o !== t;
}));
(GALLERY.suppliers ?? SUPPLIERS).forEach(s => {
  const li = el("li"), links = el("p");
  const img = el("img", { src: s.img, alt: "", loading: "lazy" }); img.onerror = () => img.remove();
  s.links.forEach(([href, text]) => links.append(el("a", { href, textContent: text, target: "_blank", rel: "noopener" })));
  li.append(...(s.img ? [img] : []), el("h3", { textContent: s.name }), el("p", { textContent: s.desc }), el("p", { textContent: s.phone }), links);
  $("#suppliers").append(li);
});

/* Invitation card: the cover opens to the inside pages, side by side. */
(function card() {
  const panel = $("#p1");
  const files = [1, 2, 3].map(n => `assets/photos/invitation-${n}.jpg`);
  const pages = files.map((src, i) => el("img", { src, alt: i ? `Invitation page ${i + 1}` : "Invitation cover" }));
  const cover = pages[0], inside = el("div", { className: "inside", hidden: true });
  const toggle = el("button", { className: "btn" }), large = el("button", { className: "link", textContent: "View cover larger" });
  const bar = el("div", { className: "controls" });
  const hint = el("p", { className: "count", textContent: "Tap a page to read it up close.", hidden: true });
  const swing = (node, origin, from) => !calm && node.animate(
    [{ transform: `perspective(2000px) rotateY(${from}deg)`, transformOrigin: origin, opacity: 0 },
     { transform: "perspective(2000px) rotateY(0deg)", transformOrigin: origin, opacity: 1 }],
    { duration: 900, easing: "ease-out" });
  let open = false, moving = false;

  function paint() {
    cover.hidden = open; inside.hidden = hint.hidden = !open; large.hidden = open;
    toggle.hidden = pages.length < 2;
    toggle.textContent = open ? "Close the invitation" : "Open the invitation";
    toggle.setAttribute("aria-expanded", open);
  }
  function flip() {
    if (moving || pages.length < 2) return;
    const done = () => {
      open = !open; moving = false; paint();
      if (open) [...inside.children].forEach((p, i) => swing(p, i % 2 ? "left center" : "right center", i % 2 ? -75 : 75));
      else swing(cover, "left center", -75);
    };
    if (calm || open) return done();
    moving = true;
    cover.animate([{ transform: "perspective(2000px) rotateY(0deg)", transformOrigin: "left center", opacity: 1 },
      { transform: "perspective(2000px) rotateY(-90deg)", transformOrigin: "left center", opacity: 0 }],
      { duration: 600, easing: "ease-in" }).onfinish = done;
  }
  cover.className = "cover";
  cover.onclick = () => pages.length < 2 ? view(pages, 0) : flip();
  pages.slice(1).forEach((p, i) => {
    const b = el("button");
    p.onload = () => b.style.flexGrow = p.naturalWidth / p.naturalHeight;   // equal heights side by side
    b.append(p); b.onclick = () => view(pages, i + 1); inside.append(b);
  });
  toggle.onclick = () => { flip(); };
  large.onclick = () => view(pages, 0);
  bar.append(toggle, large);
  panel.className = "card3";
  panel.replaceChildren(cover, inside, hint, bar);
  paint();
})();

/* Photo viewer: tap the picture to zoom in and scroll, tap again to fit */
$("#box img").onclick = () => box.classList.toggle("zoomed");
const fit = () => box.classList.remove("zoomed");
box.addEventListener("close", fit);
$$("[data-step]", box).forEach(b => b.addEventListener("click", fit));

/* Logo and favicon. A logo uploaded in the admin replaces the default. */
(function brand() {
  const logo = GALLERY.logo?.img || "assets/logo/logo.png", icon = GALLERY.logo?.icon || "assets/logo/icon.png";
  const badge = (src, size) => {
    const b = el("span", { className: `badge ${size}` }), face = el("span", { className: "face" });
    face.append(el("img", { src, alt: "" }));
    b.append(face);
    return b;
  };
  const mark = $(".mark");
  mark.setAttribute("aria-label", "Jed and Tessa, back to top");
  mark.replaceChildren(badge(icon, "small"));
  $("#noteBody").prepend(badge(logo, "medium"));
  const foot = $("footer p");
  foot.setAttribute("aria-label", "Jed and Tessa");
  foot.replaceChildren(badge(logo, "large"));
  let link = $("link[rel=icon]");
  if (!link) document.head.append(link = el("link", { rel: "icon" }));
  link.removeAttribute("type");
  link.href = GALLERY.logo?.icon || "favicon.ico?v=tj";
  document.head.append(el("link", { rel: "apple-touch-icon", href: icon }));
})();
