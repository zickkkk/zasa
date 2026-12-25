'use strict';
/* =========================================================================
   Zasa Launcher · web (JS vanilla, sin dependencias)

   Para actualizar la página normalmente solo hay que tocar este bloque:
   - CONFIG.github       repositorio de GitHub de la web (vacío = se detecta solo)
   - CONFIG.version      versión de reserva (la real se lee de GitHub Releases)
   - MODPACKS            tarjetas de "Modpacks destacados"
   - AUTOS               tarjetas del garaje (fotos en assets/auto-<id>.webp)
   ========================================================================= */

const CONFIG = {
  // El botón "Descargar" baja el instalador de GitHub Releases (lo sube Zasa Admin al publicar):
  // https://github.com/<github>/releases/latest/download/ZasaLauncher-Setup.exe → siempre la última versión.
  // Vacío = se detecta solo desde la dirección de la web (usuario.github.io/repositorio).
  github: '',
  assetName: 'ZasaLauncher-Setup.exe',
  // Se muestran mientras carga y si GitHub no responde; si no, se leen de la última release.
  version: '1.1.0',
  downloadSize: '118 MB',
  // Solo si la web no está en GitHub Pages ni tiene "github" puesto (por ejemplo, al abrirla en tu PC).
  fallbackUrl: 'https://drive.google.com/drive/folders/14axG-eKlNqOF4PnKuOZTcfgrOJM5hFl5',
  // Huecos totales de la sección de modpacks (los libres salen como PRÓXIMAMENTE).
  modpackSlots: 4,
};

const MODS = [
  { id: 'autos-realistas', name: 'Autos Realistas', version: '1.0.0', desc: 'Los 13 autos: física, sonidos, luces y cámara cinematográfica.', abbr: 'AR', required: true },
  { id: 'fabric-api', name: 'Fabric API', version: '0.116.19', desc: 'La base que necesitan los mods de Fabric.', abbr: 'FA', required: true },
  { id: 'sodium', name: 'Sodium', version: '0.8.13', desc: 'Más FPS y menos tirones.', abbr: 'So' },
  { id: 'iris', name: 'Iris Shaders', version: '1.8.14', desc: 'Carga packs de shaders.', abbr: 'Ir' },
  { id: 'distant-horizons', name: 'Distant Horizons', version: '3.4.1', desc: 'Horizonte mucho más lejano con poco costo.', abbr: 'DH' },
  { id: 'journeymap', name: 'JourneyMap', version: '6.0.11', desc: 'Minimapa y mapa completo del mundo.', abbr: 'JM' },
  { id: 'chunky', name: 'Chunky', version: '1.4.23', desc: 'Genera el mundo por adelantado para manejar sin cortes.', abbr: 'Ch' },
];

const MODPACKS = [
  {
    id: 'zasa',
    name: 'Zasa Autos',
    edition: 'Edición estándar',
    status: 'disponible',
    version: '1.0.0',
    mc: '1.21.1',
    loader: 'Fabric 0.20.1',
    tags: ['autos', 'optimizacion'],
    cover: 'assets/bg-autos-std.webp',
    icon: 'assets/logo.png',
    description: 'Los 13 autos realistas con física, caja manual o automática, luces, sonidos y cámara cinematográfica. Con Sodium, Distant Horizons y JourneyMap.',
    ram: '4 GB',
    size: '118 MB',
    mods: ['autos-realistas', 'fabric-api', 'sodium', 'iris', 'distant-horizons', 'journeymap', 'chunky'],
  },
  {
    id: 'zasa-rtx',
    name: 'Zasa Autos RTX',
    edition: 'Edición RTX',
    status: 'proximamente',
    version: '',
    mc: '1.21.1',
    loader: 'Fabric',
    tags: ['autos', 'rtx'],
    cover: 'assets/bg-autos-rtx.webp',
    icon: 'assets/logo.png',
    description: 'Zasa Autos con shaders, luces y reflejos en tiempo real, pensado para PCs con una tarjeta gráfica potente (RTX2000 o RX6000).',
    ram: '',
    size: '',
    mods: [],
  },
];

const CATS = { carreras: 'Carreras', deportivos: 'Deportivos', muscle: 'Muscle', jdm: 'JDM', todoterreno: 'Todoterreno' };

const AUTOS = [
  { id: 'gt3', name: 'Mercedes-AMG GT3', year: '2020', cv: 550, traction: 'Trasera', seats: 1, cat: 'carreras', detail: 'Secuencial de 6 · neumáticos slicks' },
  { id: 'amgone', name: 'Mercedes-AMG ONE', year: '', cv: 1063, traction: 'Total (híbrido)', seats: 2, cat: 'deportivos', detail: '7 marchas · 352 km/h' },
  { id: 'g63', name: 'Mercedes-AMG G 63', year: '2020', cv: 585, traction: 'Total', seats: 5, cat: 'todoterreno', detail: '9G-TRONIC · todoterreno' },
  { id: 'm4', name: 'BMW M4 Competition G82', year: 'kit ADRO', cv: 510, traction: 'Trasera', seats: 4, cat: 'deportivos', detail: '8 marchas · 290 km/h' },
  { id: 'c63dtm', name: 'Mercedes-AMG C 63 DTM', year: '2017', cv: 500, traction: 'Trasera', seats: 1, cat: 'carreras', detail: 'Secuencial de 6 · slicks · 9000 rpm' },
  { id: '911', name: 'Porsche 911 Carrera 4S', year: '', cv: 420, traction: 'Total', seats: 4, cat: 'deportivos', detail: 'PDK de 7 · 305 km/h' },
  { id: 'demon', name: 'Dodge Challenger SRT Demon 170', year: '', cv: 1025, traction: 'Trasera', seats: 4, cat: 'muscle', detail: '8 marchas · 0 a 100 en 3,1 s' },
  { id: 'diablo', name: 'Lamborghini Diablo GT', year: '2000', cv: 575, traction: 'Trasera', seats: 2, cat: 'deportivos', detail: 'V12 de 6.0 · 338 km/h' },
  { id: 'supra', name: 'Toyota Supra Mk IV Bomex', year: '1994', cv: 550, traction: 'Trasera', seats: 2, cat: 'jdm', detail: '2JZ con turbo grande · 6 marchas', star: true },
  { id: 'r34', name: 'Nissan Skyline GT-R R34 C-West', year: '1999', cv: 507, traction: 'Total', seats: 4, cat: 'jdm', detail: 'RB26 · volante a la derecha', star: true },
  { id: 'mustang', name: 'Ford Mustang GT', year: '2024', cv: 487, traction: 'Trasera', seats: 4, cat: 'muscle', detail: '10 marchas · 250 km/h' },
  { id: 'mustangdrift', name: 'Ford Mustang GT Drift Spec', year: '2018', cv: 710, traction: 'Trasera', seats: 4, cat: 'muscle', detail: 'Dirección de 48° · 6 marchas', star: true },
  { id: 'raptor', name: 'Ford F-150 Raptor', year: '', cv: 457, traction: 'Total', seats: 5, cat: 'todoterreno', detail: '10 marchas · todoterreno' },
];

const KEYS = [
  [['W', 'S'], 'Acelerar / frenar'],
  [['A', 'D'], 'Doblar'],
  [['Espacio'], 'Freno de mano'],
  [['F', 'Ratón'], 'Palanca de cambios (y embrague en manual)'],
  [['G'], 'Caja manual ↔ automática'],
  [['H'], 'Luces: bajas, altas, apagadas'],
  [['←', '→'], 'Intermitentes'],
  [['↓'], 'Balizas'],
  [['B'], 'Bocina'],
  [['N'], 'Control de tracción'],
  [['V'], 'Cámara cinematográfica'],
  [['K'], 'Reflejos: básicos, apagados, completos'],
  [['Shift'], 'Bajarse del auto'],
  [['F5'], 'Cámara exterior'],
];

/* ------------------------------- utilidades ------------------------------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = (n) => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const clone = (o) => JSON.parse(JSON.stringify(o));
const reduceMQ = matchMedia('(prefers-reduced-motion: reduce)');
const motionOK = () => !reduceMQ.matches;
const canHover = matchMedia('(hover: hover) and (pointer: fine)').matches;

let toastTimer;
function toast(msg, ms = 2800) {
  const t = $('#toast');
  t.innerHTML = `${icon('check')}<span>${esc(msg)}</span>`;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}

/* Pestañas / segmentos con indicador deslizante */
function setupSeg(root, onChange) {
  const ind = $('.indicator', root);
  const items = $$('[data-value]', root);
  const isTabs = items[0] && items[0].getAttribute('role') === 'tab';
  let current = items.find((i) => i.classList.contains('on')) || items[0];

  const move = (instant) => {
    if (!ind || !current) return;
    if (instant) ind.style.transition = 'none';
    ind.style.width = `${current.offsetWidth}px`;
    ind.style.transform = `translateX(${current.offsetLeft}px)`;
    if (instant) { void ind.offsetWidth; ind.style.transition = ''; }
  };
  const select = (el, silent) => {
    const prev = current;
    current = el;
    items.forEach((i) => {
      const on = i === el;
      i.classList.toggle('on', on);
      if (isTabs) { i.setAttribute('aria-selected', String(on)); i.tabIndex = on ? 0 : -1; }
      else i.setAttribute('aria-pressed', String(on));
    });
    move(false);
    if (isTabs && el.scrollIntoView && root.scrollWidth > root.clientWidth) {
      root.scrollTo({ left: el.offsetLeft - root.clientWidth / 2 + el.offsetWidth / 2, behavior: motionOK() ? 'smooth' : 'auto' });
    }
    if (!silent && onChange) onChange(el.dataset.value, items.indexOf(el), items.indexOf(prev));
  };

  items.forEach((i) => i.addEventListener('click', () => { if (i !== current) select(i); }));
  if (isTabs) {
    root.addEventListener('keydown', (e) => {
      const keys = { ArrowLeft: -1, ArrowRight: 1, Home: 'first', End: 'last' };
      if (!(e.key in keys)) return;
      const idx = items.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      const k = keys[e.key];
      const n = k === 'first' ? 0 : k === 'last' ? items.length - 1 : (idx + k + items.length) % items.length;
      items[n].focus();
      select(items[n]);
    });
  }
  select(current, true);
  requestAnimationFrame(() => move(true));
  if ('ResizeObserver' in window) new ResizeObserver(() => move(true)).observe(root);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => move(true));

  return {
    set(value) { const el = items.find((i) => i.dataset.value === value); if (el && el !== current) select(el, true); },
    get value() { return current && current.dataset.value; },
  };
}

/* Filtrado con transición de salida/entrada */
function applyFilter(cells, test) {
  let shown = 0;
  const delay = motionOK() ? 280 : 0;
  cells.forEach((cell) => {
    const ok = test(cell);
    clearTimeout(cell._t);
    if (ok) {
      shown++;
      if (cell.hidden) {
        cell.hidden = false;
        cell.classList.add('is-out');
        requestAnimationFrame(() => requestAnimationFrame(() => cell.classList.remove('is-out')));
      } else {
        cell.classList.remove('is-out');
      }
    } else if (!cell.hidden) {
      cell.classList.add('is-out');
      cell._t = setTimeout(() => { cell.hidden = true; }, delay);
    }
  });
  return shown;
}

/* --------------------------- entrada al hacer scroll --------------------------- */
let revealIO = null;
function observeReveals(root = document) {
  const els = $$('.reveal:not(.in)', root);
  if (!motionOK() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  if (!revealIO) {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        el.classList.add('in');
        revealIO.unobserve(el);
        // Después de entrar, el retraso escalonado ya no hace falta (para que el hover responda al instante).
        const d = parseFloat(el.style.getPropertyValue('--d')) || 0;
        setTimeout(() => el.style.setProperty('--d', '0ms'), d + 950);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });
  }
  els.forEach((e) => revealIO.observe(e));
}

/* ------------------------------------ navbar ------------------------------------ */
function setupNav() {
  const nav = $('#nav');
  const links = $$('#nav-links a');
  const ind = $('#nav-links .indicator');
  const menuBtn = $('#menu-btn');
  const toTop = $('#to-top');
  let current = null;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle('scrolled', y > 12);
    toTop.classList.toggle('show', y > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const moveInd = () => {
    if (!current || getComputedStyle(ind).display === 'none') return;
    ind.style.width = `${current.offsetWidth - 28}px`;
    ind.style.transform = `translateX(${current.offsetLeft + 14}px)`;
    ind.style.opacity = '1';
  };
  const setActive = (id) => {
    links.forEach((a) => a.classList.toggle('active', a.dataset.spy === id));
    current = links.find((a) => a.dataset.spy === id) || null;
    moveInd();
  };
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main > section[id]').forEach((s) => spy.observe(s));
  }
  addEventListener('resize', moveInd);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveInd);

  const setMenu = (open) => {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    $('use', menuBtn).setAttribute('href', open ? '#i-x' : '#i-menu');
  };
  menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => { if (nav.classList.contains('open') && !nav.contains(e.target)) setMenu(false); });

  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: motionOK() ? 'smooth' : 'auto' }));
}

/* ------------------------------ parallax (rAF) ------------------------------ */
function setupParallax() {
  if (!motionOK()) return;
  const hero = $('#inicio');
  const heroBg = $('[data-hero-bg]');
  const shot = $('[data-hero-shot]');
  const layers = $$('[data-parallax]');
  let mx = 0, my = 0, cx = 0, cy = 0;

  if (canHover) {
    addEventListener('pointermove', (e) => {
      mx = e.clientX / innerWidth - 0.5;
      my = e.clientY / innerHeight - 0.5;
    }, { passive: true });
  }

  const frame = () => {
    cx += (mx - cx) * 0.06;
    cy += (my - cy) * 0.06;
    const vh = innerHeight;
    const sy = window.scrollY;

    if (sy < hero.offsetHeight + 80) {
      heroBg.style.transform = `translate3d(${(-cx * 26).toFixed(2)}px, ${(-cy * 18 + sy * 0.28).toFixed(2)}px, 0)`;
      if (shot && innerWidth > 900) {
        shot.style.setProperty('--ry', `${(-10 + cx * 9).toFixed(2)}deg`);
        shot.style.setProperty('--rx', `${(4 - cy * 7).toFixed(2)}deg`);
        shot.style.setProperty('--tx', `${(cx * 16).toFixed(1)}px`);
        shot.style.setProperty('--ty', `${(cy * 12 - sy * 0.06).toFixed(1)}px`);
      }
    }
    for (const l of layers) {
      const r = l.parentElement.getBoundingClientRect();
      if (r.bottom < -120 || r.top > vh + 120) continue;
      const speed = parseFloat(l.dataset.parallax) || 0.15;
      const y = Math.max(-80, Math.min(80, (r.top + r.height / 2 - vh / 2) * -speed));
      l.style.transform = `translate3d(${(-cx * 12).toFixed(2)}px, ${y.toFixed(1)}px, 0)`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ------------------------------ partículas ------------------------------ */
function setupParticles(canvas) {
  if (!motionOK() || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const soft = canvas.dataset.particles === 'soft';
  const parts = [];
  let w = 0, h = 0, running = false, raf = 0;

  const spawn = (p, initial) => {
    p.x = Math.random() * w;
    p.y = initial ? Math.random() * h : h + 12;
    p.r = 0.5 + Math.random() * (soft ? 1.3 : 1.7);
    p.vy = -(0.12 + Math.random() * 0.38);
    p.vx = (Math.random() - 0.5) * 0.14;
    p.a = (soft ? 0.05 : 0.07) + Math.random() * (soft ? 0.2 : 0.28);
    p.t = Math.random() * Math.PI * 2;
    p.sw = 0.4 + Math.random() * 0.9;
    const k = Math.random();
    p.c = k < 0.55 ? '34,211,238' : k < 0.75 ? '125,232,248' : '255,255,255';
    return p;
  };
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = Math.round(Math.min(soft ? 45 : 85, (w * h) / (soft ? 26000 : 15000)));
    while (parts.length < target) parts.push(spawn({}, true));
    parts.length = target;
  };
  const tick = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.t += 0.016;
      p.x += p.vx + Math.sin(p.t * p.sw) * 0.12;
      p.y += p.vy;
      if (p.y < -12 || p.x < -12 || p.x > w + 12) spawn(p, false);
      const a = p.a * (0.6 + 0.4 * Math.sin(p.t * 1.7));
      if (p.r > 1.3) {
        ctx.fillStyle = `rgba(${p.c},${(a * 0.18).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = `rgba(${p.c},${a.toFixed(3)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
    }
    raf = requestAnimationFrame(tick);
  };
  const start = () => { if (!running) { running = true; raf = requestAnimationFrame(tick); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  resize();
  addEventListener('resize', resize);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop())).observe(canvas);
  } else start();
}

/* ------------------------------- tilt 3D ------------------------------- */
function setupTilt(root = document) {
  if (!canHover || !motionOK()) return;
  $$('.tilt', root).forEach((el) => {
    if (el._tilt) return;
    el._tilt = true;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`);
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
      el.classList.add('is-tilting');
    });
    el.addEventListener('pointerleave', () => {
      el.classList.remove('is-tilting');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    });
  });
}

/* ------------------------------- modpacks ------------------------------- */
function renderModpacks() {
  const html = MODPACKS.map((p, i) => {
    const soon = p.status !== 'disponible';
    const search = norm([p.name, p.edition, p.description, p.loader, p.mc, ...p.tags].join(' '));
    return `
    <div class="cell" data-tags="${p.tags.join(' ')}" data-search="${esc(search)}">
      <div class="reveal" style="--d:${i * 90}ms">
        <article class="card mp-card tilt">
          <div class="mp-cover ph">
            <img class="cover" src="${p.cover}" alt="" loading="lazy" decoding="async" width="640" height="360">
            <div class="mp-badges">
              ${p.version ? `<span class="chip chip-cyan">v${esc(p.version)}</span>` : ''}
              <span class="chip">${esc(p.loader.split(' ')[0])} · ${esc(p.mc)}</span>
            </div>
            ${soon ? '<span class="ribbon">Próximamente</span>' : ''}
            <img class="mp-icon" src="${p.icon}" alt="" loading="lazy" decoding="async" width="72" height="72" onerror="this.hidden=true">
          </div>
          <div class="mp-body">
            <span class="mp-edition">${esc(p.edition)}</span>
            <h3>${esc(p.name)}</h3>
            <p>${esc(p.description)}</p>
            <ul class="mp-meta">
              ${p.mods.length ? `<li>${icon('puzzle')}${p.mods.length} mods</li>` : ''}
              ${p.ram ? `<li>${icon('chip')}${esc(p.ram)} de RAM</li>` : ''}
              ${p.size ? `<li>${icon('download')}${esc(p.size)}</li>` : ''}
              ${p.tags.includes('rtx') ? `<li>${icon('sparkle')}Shaders y reflejos</li>` : ''}
            </ul>
            <div class="mp-actions">
              ${soon
                ? `<span class="btn is-disabled" aria-disabled="true">${icon('lock')}Próximamente</span>`
                : `<a class="btn btn-teal sheen" href="#descargas">${icon('play')}Jugar</a>`}
              <button class="btn btn-icon" type="button" data-details="${p.id}" aria-label="Detalles de ${esc(p.name)}">${icon('info')}</button>
            </div>
          </div>
        </article>
      </div>
    </div>`;
  });
  const free = Math.max(0, CONFIG.modpackSlots - MODPACKS.length);
  for (let i = 0; i < free; i++) {
    const n = MODPACKS.length + i + 1;
    html.push(`
    <div class="cell" data-slot>
      <div class="reveal" style="--d:${(MODPACKS.length + i) * 90}ms">
        <div class="mp-slot">
          <span class="num">#${String(n).padStart(2, '0')}</span>
          <span class="lock">${icon('lock')}</span>
          <b>PRÓXIMAMENTE</b>
          <small>Espacio reservado para un nuevo modpack de Zick.</small>
        </div>
      </div>
    </div>`);
  }
  $('#mp-grid').innerHTML = html.join('');
}

function setupModpackFilters() {
  let filter = 'todos';
  let query = '';
  const run = () => {
    const words = norm(query.trim()).split(/\s+/).filter(Boolean);
    const shown = applyFilter($$('#mp-grid .cell'), (c) => {
      if (c.hasAttribute('data-slot')) return filter === 'todos' && !words.length;
      const tagOk = filter === 'todos' || c.dataset.tags.split(' ').includes(filter);
      return tagOk && words.every((w) => c.dataset.search.includes(w));
    });
    $('#mp-empty').hidden = shown > 0;
  };
  setupSeg($('[data-seg="mp-filter"]'), (v) => { filter = v; run(); });
  $('#mp-search').addEventListener('input', (e) => { query = e.target.value; run(); });
}

/* ------------------------------- modal de detalles ------------------------------- */
function setupModal() {
  const modal = $('#modal');
  const body = $('#modal-body');
  const open = (id) => {
    const p = MODPACKS.find((x) => x.id === id);
    if (!p) return;
    const soon = p.status !== 'disponible';
    const mods = p.mods.map((m) => MODS.find((x) => x.id === m)).filter(Boolean);
    body.innerHTML = `
      <div class="md-hero ph">
        <img src="${p.cover}" alt="" decoding="async">
        <button class="btn btn-icon btn-sm md-close" type="button" data-close aria-label="Cerrar">${icon('x')}</button>
      </div>
      <div class="md-body">
        <span class="mp-edition">${esc(p.edition)}</span>
        <h3 id="modal-title">${esc(p.name)}</h3>
        <div class="md-chips">
          <span class="chip chip-cyan">${p.version ? `v${esc(p.version)}` : 'Próximamente'}</span>
          <span class="chip">Minecraft ${esc(p.mc)}</span>
          <span class="chip">${esc(p.loader)}</span>
          ${p.ram ? `<span class="chip">${esc(p.ram)} de RAM</span>` : ''}
          ${p.size ? `<span class="chip">${esc(p.size)}</span>` : ''}
        </div>
        <p>${esc(p.description)}</p>
        ${mods.length
          ? `<div class="md-sub">Mods incluidos</div>
             <ul class="md-list">${mods.map((m) => `<li><b>${esc(m.name)}</b><span>${esc(m.version)}</span></li>`).join('')}</ul>`
          : '<p class="muted">Todavía no está publicado: aparecerá en el launcher, en Modpacks de Zick, cuando esté listo.</p>'}
        <div class="md-actions">
          ${p.tags.includes('autos') ? `<a class="btn btn-sm" href="#garaje" data-close>${icon('car')}Ver los 13 autos</a>` : ''}
          ${soon ? '' : `<a class="btn btn-sm btn-primary sheen" href="#descargas" data-close>${icon('download')}Descargar launcher</a>`}
        </div>
      </div>`;
    $$('.md-hero img', body).forEach((img) => smartImage(img, 'layers'));
    if (typeof modal.showModal === 'function') modal.showModal();
    else modal.setAttribute('open', '');
  };
  const close = () => { if (typeof modal.close === 'function') modal.close(); else modal.removeAttribute('open'); };
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-details]');
    if (btn) open(btn.dataset.details);
  });
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('[data-close]')) close();
  });
}

/* ------------------------------- garaje ------------------------------- */
function renderCars() {
  const max = Math.max(...AUTOS.map((a) => a.cv));
  $('#car-grid').innerHTML = AUTOS.map((a, i) => `
    <div class="cell" data-cat="${a.cat}">
      <div class="reveal" style="--d:${(i % 4) * 70}ms">
        <article class="car">
          <div class="car-img ph">
            <img src="assets/auto-${a.id}.webp" alt="${esc(a.name)} dentro de Minecraft" data-label="${esc(a.name)}" loading="lazy" decoding="async" width="640" height="400">
            <span class="car-num">#${String(i + 1).padStart(2, '0')}</span>
            <span class="car-cat">${CATS[a.cat]}</span>
          </div>
          <div class="car-body">
            <h3>${esc(a.name)}${a.star ? ' *' : ''}${a.year ? ` <small>${esc(a.year)}</small>` : ''}</h3>
            <p class="car-detail">${esc(a.detail)}</p>
            <div class="power" title="Potencia: ${a.cv} CV">
              <span class="pv"><b>${a.cv}</b> CV</span>
              <span class="bar"><i style="--p:${(a.cv / max).toFixed(3)}"></i></span>
            </div>
            <ul class="specs">
              <li>${icon('wheel')}${esc(a.traction)}</li>
              <li>${icon('seat')}${a.seats} ${a.seats === 1 ? 'asiento' : 'asientos'}</li>
            </ul>
          </div>
        </article>
      </div>
    </div>`).join('');

  // contador en cada pestaña
  $$('[data-seg="car-filter"] .tab').forEach((t) => {
    const v = t.dataset.value;
    if (v === 'todos') return;
    t.insertAdjacentHTML('beforeend', ` <small>${AUTOS.filter((a) => a.cat === v).length}</small>`);
  });
}

function setupGarage() {
  setupSeg($('[data-seg="car-filter"]'), (v) => {
    applyFilter($$('#car-grid .cell'), (c) => v === 'todos' || c.dataset.cat === v);
  });

  const sec = $('#garaje');
  const sw = $('#rtx-switch');
  const sweep = $('.garage .sweep');
  const set = (on) => {
    if ((sw.getAttribute('aria-checked') === 'true') === on) return;
    sw.setAttribute('aria-checked', String(on));
    sec.classList.toggle('is-rtx', on);
    if (motionOK()) { sweep.classList.remove('run'); void sweep.offsetWidth; sweep.classList.add('run'); }
  };
  sw.addEventListener('click', () => set(sw.getAttribute('aria-checked') !== 'true'));
  $$('.rtx-lbl', sec).forEach((l) => l.addEventListener('click', () => set(l.dataset.mode === 'rtx')));
}

/* ------------------------------- configuración ------------------------------- */
const CFG_KEY = 'zasa-web-config';
const CFG_DEFAULTS = {
  account: 'premium', name: '',
  hide: true, updates: true, java: true, ram: 4,
  shaders: false, reflections: 'completos', render: 12, fullscreen: false, vsync: true,
  autoGear: false, traction: true,
  mods: Object.fromEntries(MODS.map((m) => [m.id, true])),
};
const RANGE_FMT = { ram: (v) => `${v} GB`, render: (v) => `${v} chunks` };

function loadCfg() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(CFG_KEY)); } catch (e) { s = null; }
  const cfg = clone(CFG_DEFAULTS);
  if (s && typeof s === 'object') {
    Object.keys(cfg).forEach((k) => { if (k !== 'mods' && typeof s[k] === typeof cfg[k]) cfg[k] = s[k]; });
    if (s.mods && typeof s.mods === 'object') Object.keys(cfg.mods).forEach((k) => { if (typeof s.mods[k] === 'boolean') cfg.mods[k] = s.mods[k]; });
  }
  MODS.forEach((m) => { if (m.required) cfg.mods[m.id] = true; });
  return cfg;
}

function setupConfig() {
  const panel = $('#config');
  let saved = loadCfg();
  let state = clone(saved);

  // teclas
  $('#keys').innerHTML = KEYS.map(([ks, label]) =>
    `<li><span class="k">${ks.map((k) => `<kbd>${esc(k)}</kbd>`).join('')}</span><span>${esc(label)}</span></li>`).join('');

  // mods
  $('#mod-list').innerHTML = MODS.map((m) => `
    <div class="cell mod-row" data-search="${esc(norm(`${m.name} ${m.desc}`))}">
      <span class="mod-ic">${esc(m.abbr)}</span>
      <div class="mod-txt"><b>${esc(m.name)} <span class="chip">${esc(m.version)}</span></b><span>${esc(m.desc)}</span></div>
      ${m.required ? `<span class="req">${icon('lock')}Necesario</span>` : ''}
      <button class="switch" role="switch" data-mod="${m.id}" aria-label="${esc(m.name)}" ${m.required ? 'disabled' : ''}></button>
    </div>`).join('');

  const segs = {
    account: setupSeg($('[data-seg="account"]'), (v) => { state.account = v; sync(); }),
    reflections: setupSeg($('[data-seg="reflections"]'), (v) => { state.reflections = v; sync(); }),
  };

  // pestañas del panel
  setupSeg($('[data-seg="cfg-tabs"]'), (v, idx, prevIdx) => {
    $$('.pane', panel).forEach((p) => {
      const on = p.id === `pane-${v}`;
      p.hidden = !on;
      p.classList.remove('on', 'from-left');
      if (on) {
        if (idx < prevIdx) p.classList.add('from-left');
        void p.offsetWidth;
        p.classList.add('on');
      }
    });
  });

  // interruptores
  $$('.switch[data-key]', panel).forEach((sw) => sw.addEventListener('click', () => {
    state[sw.dataset.key] = !state[sw.dataset.key];
    sync();
  }));
  $$('.switch[data-mod]', panel).forEach((sw) => sw.addEventListener('click', () => {
    if (sw.disabled) return;
    state.mods[sw.dataset.mod] = !state.mods[sw.dataset.mod];
    sync();
  }));
  // deslizadores
  $$('.range[data-key]', panel).forEach((r) => r.addEventListener('input', () => {
    state[r.dataset.key] = Number(r.value);
    sync();
  }));
  // nombre de jugador (modo offline)
  const nameInput = $('#player-name');
  nameInput.addEventListener('input', () => { state.name = nameInput.value.trim(); sync(); });
  // conectar (premium)
  $('#btn-connect').addEventListener('click', () => toast('El inicio de sesión con Microsoft se hace dentro de Zasa Launcher.'));
  // buscador de mods
  $('#mod-search').addEventListener('input', (e) => {
    const words = norm(e.target.value.trim()).split(/\s+/).filter(Boolean);
    const shown = applyFilter($$('#mod-list .mod-row'), (row) => words.every((w) => row.dataset.search.includes(w)));
    $('#mod-empty').hidden = shown > 0;
  });

  $('#cfg-save').addEventListener('click', () => {
    if (state.account === 'offline' && state.name && !/^[A-Za-z0-9_]{3,16}$/.test(state.name)) {
      toast('El nombre de jugador no es válido.');
      return;
    }
    saved = clone(state);
    try { localStorage.setItem(CFG_KEY, JSON.stringify(saved)); } catch (e) { /* navegación privada */ }
    sync();
    toast('Configuración guardada en este navegador.');
  });
  $('#cfg-cancel').addEventListener('click', () => {
    state = clone(saved);
    sync();
    toast('Cambios descartados.');
  });

  function sync() {
    $$('.switch[data-key]', panel).forEach((sw) => sw.setAttribute('aria-checked', String(!!state[sw.dataset.key])));
    $$('.switch[data-mod]', panel).forEach((sw) => sw.setAttribute('aria-checked', String(!!state.mods[sw.dataset.mod])));
    $$('.range[data-key]', panel).forEach((r) => {
      const k = r.dataset.key;
      if (Number(r.value) !== state[k]) r.value = state[k];
      const min = Number(r.min), max = Number(r.max);
      r.style.setProperty('--p', `${((state[k] - min) / (max - min)) * 100}%`);
      const out = $(`[data-out="${k}"]`, panel);
      if (out) out.textContent = RANGE_FMT[k] ? RANGE_FMT[k](state[k]) : state[k];
    });
    segs.account.set(state.account);
    segs.reflections.set(state.reflections);
    $$('.account-box', panel).forEach((b) => { b.hidden = b.dataset.account !== state.account; });
    if (nameInput.value.trim() !== state.name) nameInput.value = state.name;
    const msg = $('#name-msg');
    if (!state.name) { msg.textContent = ''; msg.className = 'field-msg'; }
    else if (/^[A-Za-z0-9_]{3,16}$/.test(state.name)) { msg.textContent = 'Nombre válido.'; msg.className = 'field-msg ok'; }
    else { msg.textContent = 'De 3 a 16 caracteres: letras, números o _.'; msg.className = 'field-msg bad'; }

    const dirty = JSON.stringify(state) !== JSON.stringify(saved);
    const st = $('#cfg-status');
    st.textContent = dirty ? 'Cambios sin guardar' : 'Sin cambios';
    st.classList.toggle('dirty', dirty);
    $('#cfg-save').disabled = !dirty;
    $('#cfg-cancel').disabled = !dirty;
  }
  sync();
}

/* ----------------------------------- imágenes ----------------------------------- */
/* Mientras cargan se ve un esqueleto animado; al cargar aparecen con un fundido.
   Si fallan se reintenta una vez y, si siguen sin cargar, se muestra un recuadro con icono
   en lugar del texto alternativo roto. */
function smartImage(img, iconName = 'car') {
  const frame = img.closest('.ph');
  if (!frame || img.dataset.smart) return;
  img.dataset.smart = '1';
  img.classList.add('ph-img');
  let retried = false;
  const done = () => {
    if (!img.naturalWidth) return;
    frame.classList.remove('is-loading', 'is-failed');
    img.classList.add('is-loaded');
  };
  const fail = () => {
    if (!retried) {
      retried = true;
      const src = img.getAttribute('src').replace(/[?&]r=\d+$/, '');
      setTimeout(() => { img.src = `${src}${src.includes('?') ? '&' : '?'}r=${Date.now()}`; }, 1200);
      return;
    }
    frame.classList.remove('is-loading');
    frame.classList.add('is-failed');
    if (!frame.querySelector('.ph-fallback')) {
      frame.insertAdjacentHTML('afterbegin', `<div class="ph-fallback" aria-hidden="true">${icon(iconName)}<span>${esc(img.dataset.label || 'Zasa Launcher')}</span></div>`);
    }
  };
  img.addEventListener('load', done);
  img.addEventListener('error', fail);
  if (img.complete) {
    if (img.naturalWidth) { done(); return; }
    if (img.getAttribute('src')) { fail(); return; } // ya falló antes de que cargara este script
  }
  frame.classList.add('is-loading');
}

/* Fondos: aparecen con fundido cuando terminan de descargarse (hasta entonces, fondo oscuro) */
function setupBackgrounds() {
  $$('.hero-bg .img, .section-bg .img').forEach((el) => {
    const m = getComputedStyle(el).backgroundImage.match(/url\(["']?([^"')]+)["']?\)/);
    if (!m) { el.classList.add('ready'); return; }
    const probe = new Image();
    probe.decoding = 'async';
    probe.onload = () => el.classList.add('ready');
    probe.onerror = () => {
      // un reintento; si vuelve a fallar se queda el fondo oscuro de la sección
      setTimeout(() => { const p2 = new Image(); p2.onload = () => { el.style.backgroundImage = `url("${p2.src}")`; el.classList.add('ready'); }; p2.src = `${m[1]}?r=${Date.now()}`; }, 1500);
    };
    probe.src = m[1];
  });
}

/* Cuando la portada ya cargó, se descargan en segundo plano las fotos de más abajo,
   así al bajar ya están listas. */
function prefetchLazyImages() {
  const go = () => $$('img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; });
  const later = () => (window.requestIdleCallback ? requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1200));
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
}

/* ---------------------------------- descargas ---------------------------------- */
/** "usuario/repositorio" de GitHub: el de CONFIG o el de la dirección de GitHub Pages */
function repoSlug() {
  const c = String(CONFIG.github || '').trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/i, '').replace(/\/+$/, '');
  if (/^[\w-]+\/[\w.-]+$/.test(c)) return c;
  const m = location.hostname.toLowerCase().match(/^([a-z0-9-]+)\.github\.io$/);
  if (!m) return null;
  const seg = location.pathname.split('/').filter(Boolean)[0];
  return seg && !/\.html?$/i.test(seg) ? `${m[1]}/${seg}` : `${m[1]}/${m[1]}.github.io`;
}

function renderDownloadInfo() {
  $$('[data-version]').forEach((e) => { e.textContent = `v${CONFIG.version}`; });
  $$('[data-download-size]').forEach((e) => { e.textContent = CONFIG.downloadSize; });
}

/** Versión y tamaño de la última release (guardado 10 min para no gastar el límite de la API) */
async function latestRelease(repo) {
  const KEY = 'zasa-web-release';
  try {
    const c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (c && c.repo === repo && Date.now() - c.t < 10 * 60e3) return c.data;
  } catch { /* sin sessionStorage */ }
  const r = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
  let data = null;
  if (r.status === 404) data = { none: true };
  else if (r.ok) {
    const j = await r.json();
    const asset = (j.assets || []).find((a) => a.name === CONFIG.assetName);
    data = asset ? { version: String(j.tag_name || '').replace(/^v/i, ''), size: asset.size } : { none: true };
  }
  if (data) {
    try { sessionStorage.setItem(KEY, JSON.stringify({ repo, t: Date.now(), data })); } catch { /* */ }
  }
  return data;
}

function setupDownloads() {
  const repo = repoSlug();
  const links = $$('[data-download]');
  const setHref = (href) => links.forEach((a) => { a.href = href; });
  links.forEach((a) => {
    // misma pestaña: el navegador guarda el .exe y la página no cambia
    a.removeAttribute('target');
    a.setAttribute('download', '');
    a.addEventListener('click', () => {
      if (a.href.includes('/releases/')) toast(`Descargando Zasa Launcher v${CONFIG.version} (${CONFIG.downloadSize})…`, 4500);
    });
  });
  setHref(repo ? `https://github.com/${repo}/releases/latest/download/${CONFIG.assetName}` : CONFIG.fallbackUrl);
  renderDownloadInfo();
  if (!repo) return;
  latestRelease(repo).then((d) => {
    if (!d) return; // GitHub no respondió: se queda el enlace de GitHub y los valores de CONFIG
    if (d.none) { setHref(CONFIG.fallbackUrl); return; } // todavía no hay instalador en GitHub
    CONFIG.version = d.version;
    CONFIG.downloadSize = `${Math.round(d.size / 1048576)} MB`;
    renderDownloadInfo();
  }).catch(() => {});
}

/* ------------------------------------ inicio ------------------------------------ */
function init() {
  $$('[data-year]').forEach((e) => { e.textContent = String(new Date().getFullYear()); });
  setupDownloads();

  renderModpacks();
  renderCars();
  $$('.car-img img').forEach((img) => smartImage(img, 'car'));
  $$('.mp-cover img.cover').forEach((img) => smartImage(img, 'layers'));
  $$('.window img').forEach((img) => smartImage(img, 'monitor'));
  setupBackgrounds();
  prefetchLazyImages();
  setupNav();
  setupModpackFilters();
  setupGarage();
  setupConfig();
  setupModal();
  observeReveals();
  setupTilt();
  setupParallax();
  $$('canvas[data-particles]').forEach(setupParticles);
}

init();
