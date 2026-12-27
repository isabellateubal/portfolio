// Builds the site into ./dist — run with:  node build.mjs
// Layout: name top-left, Work / Personal / CV / Contact; a grid of project tiles;
// project pages with a full-width cover, a short statement, roles, then the work.
import { mkdirSync, rmSync, writeFileSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { site, projectSections, projectPages, bio, personalCuration, cv, endeavor } from './src/site.mjs';
import { photoPages } from './src/photo-pages.mjs';
import { intro, work, personal, contact } from './src/pages.mjs';

const OUT = 'dist';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const isExternal = (href) => /^(https?:|mailto:)/.test(href);
const linkAttrs = (href) => `href="${esc(href)}"${isExternal(href) && !href.startsWith('mailto:') ? ' target="_blank" rel="noopener"' : ''}`;

const linkedinIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M7.2 10v7M7.2 7.1v.1M11 17v-4.2c0-1.6 1-2.6 2.4-2.6s2.2 1 2.2 2.6V17M11 10v7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
const mailIcon = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 6.5l8.5 7 8.5-7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

// ── Shared page frame ─────────────────────────────────────────
function layout({ title, body, current, bodyClass = '', light = false }) {
  const nav = [['Work', '/work', 'work'], ['Personal', '/personal', 'personal'], ['CV', '/cv', 'cv'], ['Contact', '/contact', 'contact']]
    .map(([label, href, key]) => `<a href="${href}"${key === current ? ' class="on" aria-current="page"' : ''}>${label}</a>`).join('');
  const full = title ? `${title} — ${site.name}` : site.name;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(site.intro)}">
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48.png">
<link rel="icon" type="image/png" sizes="512x512" href="/favicon-512.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(site.previewText)}">
<meta property="og:image" content="${site.url}/og-image.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${site.url}/og-image.jpg">
<link rel="stylesheet" href="/site.css">
</head>
<body class="${[bodyClass, light ? 'over-hero' : ''].filter(Boolean).join(' ')}">
<header class="hd">
  <a class="brand" href="/">isabella teubal</a>
  <nav class="nav" id="nav">${nav}</nav>
  <button class="burger" type="button" aria-label="Menu" aria-controls="nav" aria-expanded="false"></button>
</header>
<main>
${body}
</main>
<footer class="ft">
  <small>${esc(site.name)}</small>
  <span class="ic"><a href="${site.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${linkedinIcon}</a><a href="mailto:${site.email}" aria-label="Email">${mailIcon}</a></span>
</footer>
<script>
(function () {
  var b = document.querySelector('.burger');
  b.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    b.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
(function () {
  // looping videos load and play only while on screen
  var vids = document.querySelectorAll('video[data-src]:not(.lb-src)');
  if (!vids.length) return;
  if (!('IntersectionObserver' in window)) { vids.forEach(function (v) { v.src = v.dataset.src; v.play(); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      var v = e.target;
      if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; var p = v.play(); if (p) p.catch(function () {}); }
      else v.pause();
    });
  }, { rootMargin: '200px' });
  vids.forEach(function (v) { io.observe(v); });
})();
</script>
</body>
</html>
`;
}

// ── Grid pages (Work, Personal) ──────────────────────────────
const tileGrid = (items) => `<section class="grid">${items.map((t, i) =>
  `<a class="tile" href="/${t.slug}"><img src="/images/${t.tile || t.hero}"${t.heroPos ? ` style="object-position:${t.heroPos}"` : ''} alt="" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async"><span>${esc(t.name)}</span></a>`).join('\n')}</section>`;

function homePage() {
  return layout({ bodyClass: 'landing', light: true, body: `
<section class="landing-hero"><img src="/images/home.jpg" alt="Isabella Teubal" fetchpriority="high" decoding="async">
<div class="landing-text">${intro.map((t) => `<p>${esc(t)}</p>`).join('')}</div></section>` });
}
function workPage() {
  return layout({ title: 'Work', current: 'work', body: tileGrid(work) });
}
function personalPage() {
  return layout({ title: 'Personal', current: 'personal', body: tileGrid(personal) });
}

// ── Project pages ────────────────────────────────────────────
const byslug = Object.fromEntries(projectPages.map((p) => [p.slug, p]));
const photo = Object.fromEntries(photoPages.map((p) => [p.slug, p]));
// photo-essay images, in reading order (top to bottom, left to right)
const essayImgs = (slug) => {
  const p = photo[slug];
  if (p.rows) return p.rows.flat().map((id) => `${slug}-${id}.jpg`);
  return [...p.photos].sort((a, b) => (Math.round(a[2] / 200) - Math.round(b[2] / 200)) || (a[1] - b[1])).map((x) => `${slug}-${x[0]}.jpg`);
};
const galleryMedia = (slug) => byslug[slug].groups.flatMap((g) => g.images.map((img, i) => ({ img, href: g.links && g.links[i] })));

function mediaFor(p) {
  switch (p.media) {
    case 'endeavor': return endeavor.sections.flatMap((s) => s.items).filter(Boolean).map((i) => ({ img: i.img, video: i.video, href: i.href, pos: i.pos }));
    case 'gallery': return galleryMedia(p.slug);
    case 'essay': return essayImgs(p.slug).map((img) => img.includes('-v-') ? { img, video: img.replace('.jpg', '.mp4') } : { img });
    case 'curation': return personalCuration.images.map((img) => ({ img, href: personalCuration.link }));
    case 'shorts': return byslug.shorts.videos.map(([v]) => ({ video: v, img: v.replace('.mp4', '.jpg'), short: true }));
    case 'deck': return byslug[p.slug].groups[0].images.map((img) => ({ img }));
    case 'zine': return byslug[p.slug].images.map((img) => ({ img }));
    default: return [];
  }
}

const item = (m) => {
  const pos = m.pos ? ` style="object-position:${m.pos}"` : '';
  const inner = m.video
    ? `<video data-src="/videos/${m.video}"${m.img ? ` poster="/images/${m.img}"` : ''} muted loop playsinline preload="none"></video>`
    : `<img src="/images/${m.img}" alt="" loading="lazy" decoding="async"${pos}>`;
  if (m.short) return `<button class="short" type="button" aria-label="Play video with sound">${inner}</button>`;
  return m.href ? `<a class="m" ${linkAttrs(m.href)}>${inner}</a>` : `<div class="m">${inner}</div>`;
};

const youtube = (id, title) => `<div class="yt"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
const button = (b) => b ? `<p class="btn-row"><a class="btn" ${linkAttrs(b.href)}${b.down ? ' download' : ''}>${esc(b.text)}</a></p>` : '';

const shortsLightbox = `
<div class="lightbox" hidden role="dialog" aria-modal="true" aria-label="Video player">
  <button class="lb-close" type="button" aria-label="Close">×</button>
  <button class="lb-nav lb-prev" type="button" aria-label="Previous video">←</button>
  <video class="lb-video" controls playsinline></video>
  <button class="lb-nav lb-next" type="button" aria-label="Next video">→</button>
</div>
<script>
(function () {
  var tiles = Array.prototype.slice.call(document.querySelectorAll('.short'));
  var lb = document.querySelector('.lightbox'), lv = lb.querySelector('.lb-video'), cur = 0;
  function open(i) { cur = (i + tiles.length) % tiles.length; lv.src = tiles[cur].querySelector('video').dataset.src; lv.muted = false; lb.hidden = false; document.body.style.overflow = 'hidden'; var p = lv.play(); if (p) p.catch(function () {}); }
  function close() { lv.pause(); lv.removeAttribute('src'); lv.load(); lb.hidden = true; document.body.style.overflow = ''; tiles[cur].focus(); }
  tiles.forEach(function (t, i) { t.addEventListener('click', function () { open(i); }); });
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { open(cur - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { open(cur + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) { if (lb.hidden) return; if (e.key === 'Escape') close(); else if (e.key === 'ArrowRight') open(cur + 1); else if (e.key === 'ArrowLeft') open(cur - 1); });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 50) open(cur + (dx < 0 ? 1 : -1)); });
})();
</script>`;

const lockedScript = `<script>
(function () {
  var S = crypto.subtle, form = document.querySelector('.lock'), msg = form.querySelector('.lock-msg'), out = document.querySelector('.locked-decks');
  var head = document.querySelector('.pintro .head'), intro = document.querySelector('.pintro .text');
  var u8 = function (b64) { return Uint8Array.from(atob(b64), function (c) { return c.charCodeAt(0); }); };
  var open = function (key, buf) { var b = new Uint8Array(buf); return S.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12)); };
  var get = function (f) { return fetch('/vault/' + f).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); };
  var esc = function (t) { var d = document.createElement('div'); d.textContent = t; return d.innerHTML; };
  var slug = function (t) { return t.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  var key, decks, cache = {}, io;
  function load(img) {
    var f = img.dataset.f;
    (cache[f] || (cache[f] = get(f).then(function (b) { return open(key, b); }).then(function (p) { return URL.createObjectURL(new Blob([p], { type: 'image/jpeg' })); })))
      .then(function (u) { img.src = u; img.classList.add('ok'); });
  }
  function render() {
    var pn = document.querySelector('main > nav.pn, body > nav.pn, nav.pn:not(.dpn)');
    if (io) io.disconnect();
    io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); load(e.target); } }); }, { rootMargin: '800px 0px' });
    var i = decks.findIndex(function (d) { return d.slug === location.hash.slice(1); });
    if (i < 0) {
      head.textContent = 'Decks'; intro.hidden = false; if (pn) pn.hidden = false; document.title = 'Decks — Isabella Teubal';
      out.innerHTML = '<section class="grid">' + decks.map(function (d) {
        return '<a class="tile" href="#' + d.slug + '"><img alt="" data-f="' + d.pages[0][0] + '"' + (d.pages[0][2] > d.pages[0][1] ? ' style="object-position:top"' : '') + '><span>' + esc(d.title) + '</span></a>';
      }).join('') + '</section>';
    } else {
      var d = decks[i], prev = decks[(i - 1 + decks.length) % decks.length], next = decks[(i + 1) % decks.length];
      head.textContent = d.title; intro.hidden = true; if (pn) pn.hidden = true; document.title = d.title + ' — Isabella Teubal';
      out.innerHTML = '<section class="slides ldeck">' + d.pages.map(function (pg) {
        return '<img alt="" data-f="' + pg[0] + '" width="' + pg[1] + '" height="' + pg[2] + '"' + (pg[2] > pg[1] ? ' class="tallp"' : '') + '>';
      }).join('') + '</section><nav class="pn dpn"><a href="#' + prev.slug + '">‹&nbsp;&nbsp;' + esc(prev.title) + '</a><a href="#">All decks</a><a href="#' + next.slug + '">' + esc(next.title) + '&nbsp;&nbsp;›</a></nav>';
    }
    out.querySelectorAll('img[data-f]').forEach(function (img) { io.observe(img); });
    window.scrollTo(0, 0);
  }
  function show(raw) {
    return S.importKey('raw', raw, 'AES-GCM', false, ['decrypt']).then(function (k) {
      key = k;
      return get('manifest.bin').then(function (b) { return open(key, b); }).then(function (m) {
        decks = JSON.parse(new TextDecoder().decode(m));
        decks.forEach(function (d) { d.slug = slug(d.title); });
        form.hidden = true; out.hidden = false;
        window.addEventListener('hashchange', render); render();
      });
    });
  }
  try { var saved = sessionStorage.getItem('decks-key'); if (saved) show(u8(saved)).catch(function () { sessionStorage.removeItem('decks-key'); }); } catch (e) {}
  form.addEventListener('submit', function (ev) {
    ev.preventDefault(); msg.textContent = 'Opening…';
    var pw = form.querySelector('input').value;
    fetch('/vault/lock.json').then(function (r) { return r.json(); }).then(function (lock) {
      return S.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveKey']).then(function (base) {
        return S.deriveKey({ name: 'PBKDF2', salt: u8(lock.salt), iterations: lock.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
      }).then(function (k) { return open(k, u8(lock.key)); });
    }).then(function (raw) {
      try { sessionStorage.setItem('decks-key', btoa(String.fromCharCode.apply(null, new Uint8Array(raw)))); } catch (e) {}
      msg.textContent = ''; return show(raw);
    }).catch(function () { msg.textContent = 'Wrong password. Try again.'; form.querySelector('input').select(); });
  });
})();
</script>`;

function projectPage(p, list, i, section) {
  const prev = list[(i - 1 + list.length) % list.length], next = list[(i + 1) % list.length];
  const roles = p.roles && p.roles.length ? `<ul class="roles">${p.roles.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>` : '<div></div>';
  const media = mediaFor(p);
  let body, light = false;
  if (p.layout === 'visual') {
    light = true;
    const work = p.youtube ? `<section class="solo">${youtube(p.youtube, p.name)}</section>`
      : `<section class="masonry${p.media === 'endeavor' ? ' tall' : p.media === 'shorts' ? ' wide' : p.grid ? (p.media === 'curation' ? ' even c6' : ' even') : ''}">${media.map(item).join('\n')}</section>`;
    body = `<section class="hero"><img src="/images/${p.hero}" alt="" ${p.heroPos ? `style="object-position:${p.heroPos}" ` : ''}fetchpriority="high"><h1>${esc(p.name)}</h1></section>
<section class="pintro"><p class="statement">${esc(p.statement)}</p>${p.text ? `<p class="text">${esc(p.text)}</p>` : '<div></div>'}${roles}</section>
${work}${p.media === 'shorts' ? shortsLightbox : ''}`;
  } else if (p.layout === 'writing') {
    const tiles = projectSections.find((s) => s.heading === 'Writing').tiles;
    body = `<section class="pintro text-head"><h1 class="head">${esc(p.head)}</h1><p class="text">${esc(p.text)}</p>${roles}</section>
<section class="wgrid">${tiles.map((t) => `<a ${linkAttrs(t.href)}><img src="/images/${t.img}" alt="" loading="lazy" decoding="async"><p>${esc(t.label)}</p></a>`).join('\n')}</section>`;
  } else if (p.layout === 'locked') { // password-protected decks: see tools/encrypt-decks.mjs
    body = `<section class="pintro text-head"><h1 class="head">${esc(p.head)}</h1><p class="text">${esc(p.text)}</p><div></div></section>
<form class="lock" autocomplete="off"><label for="pw">This page is password protected.</label>
<div class="lock-row"><input id="pw" type="password" placeholder="Password" required autofocus><button type="submit">Enter</button></div>
<p class="lock-msg" role="status" aria-live="polite"></p></form>
<section class="locked-decks" hidden></section>
${lockedScript}`;
  } else { // deck / zine: slides stacked in the centre
    const src = byslug[p.slug];
    body = `<section class="pintro text-head"><h1 class="head">${esc(p.head)}</h1><p class="text">${esc(p.text)}</p>${roles}</section>
<section class="slides${p.layout === 'zine' ? ' zine' : ''}">${media.map((m, k) => `<img src="/images/${m.img}" alt="" loading="${k < 2 ? 'eager' : 'lazy'}" decoding="async">`).join('\n')}</section>
${button(src.button)}`;
  }
  return layout({ title: p.name, current: section, light, bodyClass: `proj ${p.layout}`, body: `${body}
<nav class="pn"><a href="/${prev.slug}">‹&nbsp;&nbsp;${esc(prev.name)}</a><a href="/${next.slug}">${esc(next.name)}&nbsp;&nbsp;›</a></nav>` });
}

// ── CV ───────────────────────────────────────────────────────
function cvPage() {
  const org = (e) => e.href ? `<a href="${e.href}">${esc(e.org)}</a>` : esc(e.org);
  const row = (label, html) => `<div class="cv3-row"><div class="cv3-label">${label}</div><div class="cv3-text">${html}</div></div>`;
  const block = (lines) => `<p>${lines.filter(Boolean).join('<br>')}</p>`;
  const education = cv.educationLines.map((lines) => block(lines.map(esc))).join('');
  const employment = cv.experience.map((e) => block([org(e), esc(e.role), esc(e.dates)])).join('');
  const skills = cv.skills.filter(([k]) => k !== 'Languages').map(([k, v]) => block([esc(k), esc(v.replace(/ · /g, ', '))])).join('');
  const langs = (cv.skills.find(([k]) => k === 'Languages') || [, ''])[1].replace(/ · /g, ', ');
  return layout({ title: 'CV', current: 'cv', body: `
<article class="cv3">
${row(`${esc(site.name)}<br>New York, NY`, '<h1>CV</h1>')}
${row('Education', education)}
${row('Employment', employment)}
${row('Skills', skills)}
${row('Languages', `<p>${esc(langs)}</p>`)}
${row(`<a href="${site.cvPdf}" download>Download PDF</a>`, '')}
</article>` });
}

// ── Contact ──────────────────────────────────────────────────
function contactPage() {
  return layout({ title: 'Contact', current: 'contact', body: `
<section class="contact">
  <img class="ph" src="/images/${bio.photo}" alt="Isabella Teubal photographing from a boat" fetchpriority="high">
  <div class="areas"><h2>Areas of Expertise</h2><p class="area-line">${contact.areas.map((a, i) => `<span>${esc(a)}${i < contact.areas.length - 1 ? ' ·' : ''}</span>`).join(' ')}</p></div>
  <div class="bio">
    ${bio.paragraphs.map((t) => `<p>${esc(t)}</p>`).join('\n    ')}
    <div class="email"><b>Email</b><a href="mailto:${site.email}">${site.email}</a></div>
  </div>
</section>` });
}

function notFoundPage() {
  return layout({ title: 'Page not found', body: `<section class="notfound"><p>This page doesn’t exist.<br><a href="/">Back to the home page</a></p></section>` });
}

// ── Write everything ─────────────────────────────────────────
rmSync(OUT, { recursive: true, force: true });
cpSync('public', OUT, { recursive: true });
const write = (path, html) => {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};
write('', homePage());
write('work', workPage());
write('personal', personalPage());
write('contact', contactPage());
write('cv', cvPage());
work.forEach((p, i) => write(p.slug, projectPage(p, work, i, 'work')));
personal.forEach((p, i) => write(p.slug, projectPage(p, personal, i, 'personal')));
// the two Helios zine articles linked from the Writing page
const writingTiles = projectSections.find((s) => s.heading === 'Writing').tiles;
const zines = ['zine-1', 'zine-2'].filter((slug) => byslug[slug]).map((slug) => {
  const t = writingTiles.find((w) => w.href === `/${slug}`);
  return { slug, name: byslug[slug].title, head: byslug[slug].title, layout: 'zine', media: 'zine', text: t ? t.label : '', roles: ['Writing'] };
});
zines.forEach((p, i) => write(p.slug, projectPage(p, zines, i, 'work')));
writeFileSync(join(OUT, '404.html'), notFoundPage());
console.log(`Built ${4 + work.length + personal.length + zines.length} pages into ./${OUT}`);
