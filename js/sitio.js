/* Común a todas las páginas: videos, idioma, menú y fondo de cubos */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement, params = new URLSearchParams(location.search);
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
const two = (es, en) => `<span class="es">${es}</span><span class="en">${en}</span>`;

/* El video real se carga recién al hacer clic: la página abre mucho más rápido */
const video = (id, name) => `<button type="button" class="media" data-yt="${id}" aria-label="Video: ${name}"><img loading="lazy" src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt=""><span class="play"></span></button>`;
$$('.arrows').forEach(a => {
  a.innerHTML = '<button type="button" aria-label="Anterior / Previous">←</button><button type="button" aria-label="Siguiente / Next">→</button>';
  const s = document.getElementById(a.dataset.for);
  [...a.children].forEach((b, i) => b.onclick = () => s.scrollBy({ left: (i ? 1 : -1) * (s.firstElementChild.offsetWidth + 18), behavior: 'smooth' }));
});
document.addEventListener('click', e => {
  const b = e.target.closest('[data-yt]'); if (!b) return;
  const id = b.dataset.yt;
  /* YouTube no reproduce videos embebidos si el HTML se abre como archivo */
  if (location.protocol === 'file:') { window.open('https://www.youtube.com/watch?v=' + id, '_blank', 'noopener'); return; }
  const d = document.createElement('div'); d.className = 'media';
  d.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
  b.replaceWith(d);
});
$('#year').textContent = new Date().getFullYear();
$('#copy').onclick = async () => {
  const b = $('#copy'), old = b.innerHTML;
  try { await navigator.clipboard.writeText('germandieser@gmail.com'); b.innerHTML = two('Copiado', 'Copied'); setTimeout(() => b.innerHTML = old, 1600); } catch {}
};

/* ---------- Idioma ---------- */
const tips = { es: 'Mové el cursor para levantar los bloques. Hacé clic para lanzar una onda.', en: 'Move the pointer to raise the blocks. Click to send a wave.' };
const tip = () => $('#tip').textContent = tips[root.dataset.lang];
function setLang(l) {
  root.lang = root.dataset.lang = l; store.set('lang', l);
  $$('.langs button').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === l)); tip();
  dispatchEvent(new CustomEvent('idioma', { detail: l }));
}
$$('.langs button').forEach(b => b.onclick = () => setLang(b.dataset.set));

/* ---------- Menú hamburguesa ---------- */
const menu = $('#menu'), burger = $('.burger');
function toggle(open) {
  menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
burger.onclick = () => toggle(!menu.classList.contains('open'));
menu.onclick = e => { if (e.target.closest('a')) toggle(false); };
addEventListener('keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { toggle(false); burger.focus(); } });
matchMedia('(min-width:1001px)').addEventListener('change', () => toggle(false));
const spy = new IntersectionObserver(es => es.forEach(e => {
  const a = $(`nav a[href="#${e.target.id}"]`); if (!a) return;
  e.isIntersecting ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
}), { rootMargin: '-45% 0px -54%' });
$$('main section').forEach(s => spy.observe(s));

/* ---------- Fondo interactivo de cubos ---------- */
const cv = $('#scene'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion: reduce)');
let W, H, scene, last = 0; const P = { x: 0, y: 0, t: -1e9 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const poly = (c, ...p) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.fill(); };
const idle = t => t - P.t > 3500;

/* Grilla isométrica con resortes */
/* Colores de los cubos, de abajo hacia arriba, y color de las líneas */
const [pal, gap] = root.dataset.page === 'gamedev'
  ? [[[34, 21, 23], [168, 24, 38], [255, 77, 77], [255, 212, 194]], '#3d2427']
  : [[[24, 26, 31], [0, 175, 219], [150, 232, 250], [255, 77, 77]], '#2a2d34'];
/* Zonas con texto: ahí los cubos se mueven igual, pero apagados, para que se lea bien */
const texts = $$('.txt'), CALM = .8;
function bloques() {
    const w = W < 760 ? 44 : 60, h = w / 2, cells = [], waves = [];
    for (let r = -1; r * h / 2 < H + 90; r++) for (let c = -1; c * w < W + w; c++) cells.push({ x: c * w + (r & 1 ? w / 2 : 0), y: r * h / 2, z: 0, v: 0 });
    const mix = (z, m, q) => { const n = pal.length - 1, i = Math.min(n - 1, Math.floor(z * n)), a = pal[i], b = pal[i + 1], u = z * n - i; return `rgb(${a.map((v, j) => Math.round((v + (b[j] - v) * u + (pal[0][j] - v - (b[j] - v) * u) * q) * m))})`; };
    return {
      click(x, y, t) { waves.push({ x, y, t }); if (waves.length > 5) waves.shift(); },
      draw(t, dt) {
        const auto = idle(t), px = auto ? W * (.74 + .16 * Math.cos(t / 2300)) : P.x, py = auto ? H * (W < 760 ? .8 + .06 * Math.sin(t / 1700) : .55 + .25 * Math.sin(t / 1700)) : P.y, R = W < 760 ? 130 : 230;
        g.fillStyle = gap; g.fillRect(0, 0, W, H); const step = Math.min(dt, .033);
        const FADE = W < 760 ? 36 : 110, zones = texts.map(e => e.getBoundingClientRect()).filter(r => r.bottom > -FADE && r.top < H + FADE);
        for (const c of cells) {
          const d = Math.hypot(c.x - px, (c.y - py) * 1.7); let goal = d < R ? (Math.cos(d / R * Math.PI) + 1) / 2 : 0;
          for (const q of waves) { const f = Math.hypot(c.x - q.x, (c.y - q.y) * 1.7) - (t - q.t) * .55; if (Math.abs(f) < 80) goal = Math.max(goal, (1 - Math.abs(f) / 80) * clamp(1 - (t - q.t) / 2600, 0, 1)); }
          c.v += ((goal - c.z) * 90 - c.v * 11) * step; c.z += c.v * step;
          const z = clamp(c.z, 0, 1), u = z * w * 1.15, x = c.x, y = c.y - u, a = w / 2 - 1, b = h / 2 - .5;
          let q = 0;
          for (const r of zones) { const s = 1 - Math.hypot(Math.max(r.left - x - a, x - a - r.right, 0), Math.max(r.top - c.y - b, y - b - r.bottom, 0)) / FADE; if (s > 0) q = Math.max(q, CALM * Math.min(1, s * 1.4)); }
          if (u > .6) { poly(mix(z, .82, q), x - a, y, x, y + b, x, y + b + u, x - a, y + u); poly(mix(z, .66, q), x + a, y, x, y + b, x, y + b + u, x + a, y + u); }
          poly(mix(z, 1, q), x - a, y, x, y - b, x + a, y, x, y + b);
        }
      }
    };
}
function build() {
  const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  scene = bloques(); if (still.matches) freeze();
}
const freeze = () => { for (let i = 0; i < 30; i++) scene.draw(performance.now(), .033); };
function loop(t) { const dt = Math.min(.05, (t - last) / 1000); last = t; if (!still.matches) scene.draw(t, dt); requestAnimationFrame(loop); }
const point = e => { P.x = e.clientX; P.y = e.clientY; P.t = performance.now(); };
addEventListener('pointermove', point, { passive: true });
addEventListener('pointerdown', e => {
  point(e); if (e.target.closest('main, footer') && !e.target.closest('a,button')) { scene.click(e.clientX, e.clientY, performance.now()); if (still.matches) freeze(); }
}, { passive: true });
addEventListener('scroll', () => { if (still.matches) scene.draw(performance.now(), 0); }, { passive: true });
let wait, oldW = innerWidth, oldH = innerHeight;
addEventListener('resize', () => { /* ignora la barra del navegador móvil al hacer scroll */
  if (innerWidth === oldW && Math.abs(innerHeight - oldH) < 130) return; oldW = innerWidth; oldH = innerHeight; clearTimeout(wait); wait = setTimeout(build, 120);
});

const wantLang = params.get('lang') || store.get('lang') || (navigator.language || 'es').slice(0, 2);
build();
setLang(wantLang === 'es' ? 'es' : 'en');
requestAnimationFrame(loop);
