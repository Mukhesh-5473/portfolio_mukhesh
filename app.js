(function () {
  const D = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const tags = (list) => list && list.length
    ? `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : '';

  const empty = (msg) => `<div class="empty">${msg}</div>`;

  /* ---------- HOME ---------- */
  function renderHome() {
    const p = D.profile;
    $('#hero-name').innerHTML = p.headline.map((w) => `<span>${esc(w)}</span>`).join('');
    $('#hero-tag').textContent = p.tagline;
    $('#hero-bio').textContent = p.bio;
    $('#socials').innerHTML = D.socials.map((s) => {
      const ext = /^https?:/.test(s.url) ? ' target="_blank" rel="noopener"' : '';
      return `<li><a href="${esc(s.url)}"${ext}>${esc(s.label)}</a></li>`;
    }).join('');

    const count = (n) => `${n} ${n === 1 ? 'item' : 'items'}`;
    $('#entries').innerHTML = [
      ['blender', 'Blender', D.blender.length],
      ['code', 'Code', D.code.length],
      ['certificates', 'Certificates', D.certificates.length]
    ].map(([id, label, n]) =>
      `<a href="#${id}"><strong>${label}</strong><span>${count(n)}</span></a>`).join('');
  }

  /* ---------- BLENDER ---------- */
  function renderBlender() {
    const grid = $('#blender-grid');
    if (!D.blender.length) {
      grid.innerHTML = empty('No renders yet. Add one in <code>data/content.js</code>.');
      return;
    }
    grid.innerHTML = D.blender.map((b, i) => `
      <button class="tile" data-i="${i}" aria-label="Open ${esc(b.title)}">
        <img src="${esc(b.image)}" alt="${esc(b.title)}" loading="lazy">
        <span class="cap">${esc(b.title)}${b.video ? ' <span class="kind">(video)</span>' : ''}</span>
      </button>`).join('');
    grid.addEventListener('click', (e) => {
      const t = e.target.closest('.tile');
      if (t) openViewer(D.blender[+t.dataset.i]);
    });
  }

  /* ---------- CODE ---------- */
  function renderCode() {
    const list = $('#code-list');
    if (!D.code.length) {
      list.innerHTML = empty('No projects yet. Add one in <code>data/content.js</code>.');
      return;
    }
    list.innerHTML = D.code.map((p) => {
      const links = [
        p.github && `<a href="${esc(p.github)}" target="_blank" rel="noopener">Source on GitHub</a>`,
        p.live && `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live site</a>`
      ].filter(Boolean).join('');
      return `
        <article class="row">
          <div><h2>${esc(p.title)}</h2><p class="when">${esc(p.year)}</p></div>
          <div>
            <p>${esc(p.description)}</p>
            ${tags(p.tags)}
            ${links ? `<p class="links">${links}</p>` : ''}
          </div>
        </article>`;
    }).join('');
  }

  /* ---------- CERTIFICATES ---------- */
  function renderCerts() {
    const grid = $('#cert-grid');
    if (!D.certificates.length) {
      grid.innerHTML = empty('No certificates yet. Add one in <code>data/content.js</code> and it will appear here.');
      return;
    }
    grid.innerHTML = D.certificates.map((c) => {
      const img = c.image
        ? `<img src="${esc(c.image)}" alt="Certificate: ${esc(c.title)}" loading="lazy">`
        : `<div class="ph" aria-hidden="true">${esc(c.title.charAt(0))}</div>`;
      const inner = `${img}<div class="meta"><h2>${esc(c.title)}</h2><p>${esc([c.issuer, c.date].filter(Boolean).join(', '))}</p></div>`;
      return c.link
        ? `<a class="cert" href="${esc(c.link)}" target="_blank" rel="noopener">${inner}</a>`
        : `<div class="cert">${inner}</div>`;
    }).join('');
  }

  /* ---------- Missing images become a neutral placeholder ---------- */
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (img.tagName !== 'IMG') return;
    const ph = document.createElement('div');
    ph.className = 'ph';
    ph.setAttribute('aria-hidden', 'true');
    ph.textContent = (img.alt || '?').replace(/^Certificate: /, '').charAt(0);
    img.replaceWith(ph);
  }, true);

  /* ---------- VIEWER ---------- */
  const viewer = $('#viewer');
  function openViewer(item) {
    const media = item.video
      ? `<video src="${esc(item.video)}" controls autoplay loop muted playsinline></video>`
      : `<img src="${esc(item.image)}" alt="${esc(item.title)}">`;
    viewer.innerHTML = `
      <button class="close" type="button">Close</button>
      ${media}
      <div class="meta">
        <h2>${esc(item.title)}</h2>
        <p>${esc(item.description)}</p>
        ${tags(item.tags)}
      </div>`;
    viewer.showModal();
  }
  viewer.addEventListener('click', (e) => {
    if (e.target === viewer || e.target.closest('.close')) viewer.close();
  });
  viewer.addEventListener('close', () => { viewer.innerHTML = ''; });

  /* ---------- ROUTING (#home, #blender, #code, #certificates) ---------- */
  const routes = { home: null, blender: 'Blender', code: 'Code', certificates: 'Certificates' };
  const siteName = 'Mukhesh Kumar';
  let first = true;

  function route() {
    const r = Object.keys(routes).includes(location.hash.slice(1)) ? location.hash.slice(1) : 'home';
    Object.keys(routes).forEach((id) => { $('#' + id).hidden = id !== r; });
    document.querySelectorAll('#nav a').forEach((a) => {
      if (a.dataset.route === r) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = routes[r] ? `${routes[r]} | ${siteName}` : siteName;
    window.scrollTo(0, 0);
    if (!first && routes[r]) $(`#${r} h1`).focus({ preventScroll: true });
    first = false;
  }

  /* ---------- STARFIELD ---------- */
  const canvas = $('#sky');
  const ctx = canvas.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, stars = [], mx = 0, my = 0;

  function sizeSky() {
    const d = window.devicePixelRatio || 1;
    w = innerWidth; h = innerHeight;
    canvas.width = w * d; canvas.height = h * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
    stars = Array.from({ length: Math.round((w * h) / 9000) }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: Math.random() * 1.2 + 0.25,
      p: Math.random() * 6.28, s: Math.random() * 0.5 + 0.2,
      z: Math.random() * 0.9 + 0.1
    }));
    if (reduce) drawSky(0);
  }

  function drawSky(t) {
    ctx.clearRect(0, 0, w, h);
    for (const s of stars) {
      const a = reduce ? 0.7 : 0.35 + 0.45 * Math.sin((t / 1000) * s.s + s.p);
      ctx.globalAlpha = Math.max(0.1, a);
      ctx.fillStyle = s.z > 0.88 ? '#f2a950' : '#ece8dd';
      ctx.beginPath();
      ctx.arc(s.x - mx * 22 * s.z, s.y - my * 22 * s.z, s.r, 0, 6.283);
      ctx.fill();
    }
  }
  function loop(t) { drawSky(t); requestAnimationFrame(loop); }

  addEventListener('pointermove', (e) => { mx = e.clientX / w - 0.5; my = e.clientY / h - 0.5; });
  addEventListener('resize', sizeSky);

  /* ---------- BOOT ---------- */
  renderHome(); renderBlender(); renderCode(); renderCerts();
  addEventListener('hashchange', route);
  route();
  sizeSky();
  if (!reduce) requestAnimationFrame(loop);
})();
