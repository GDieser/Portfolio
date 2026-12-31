/* Contenido de Game Dev. Lo común (idioma, menú, fondo) está en sitio.js */
{
/* ---------- Demos ----------
   Para sumar una: guardá el juego en demos/mi-juego.html y agregá una línea acá.
   La primera de la lista es la que se abre al entrar. */
const demos = [
  { file: 'snake', es: ['Snake', 'Comé manzanas sin chocar. Cada 5 se acelera.'], en: ['Snake', 'Eat apples without crashing. It speeds up every 5.'], tech: 'JavaScript, Canvas' },
  { file: 'tres-en-raya', es: ['3 en raya', 'De a dos o contra la máquina.'], en: ['Tic-Tac-Toe', 'Two players or against the computer.'], tech: 'HTML, CSS, JavaScript' },
];

/* ---------- Juegos en Unity ---------- */
const games = [
  { t: 'Mollitiam', yt: 'Itcx17NpBfM', es: 'Top down shooter 2D de ambientación zombie, desarrollado con Unity.', en: '2D top-down shooter with a zombie setting, developed in Unity.',
    links: [['https://mollitiam-topdown.netlify.app/', 'Jugar', 'Play'], ['https://github.com/GDieser/Talento-Tech---Unity-2D', 'Código', 'Code']] },
  { t: 'Mneme', yt: '0zbzo6q-vso', es: 'Terror ambiental y psicológico con mecánicas de walking simulator, inspirado en LSD: Dream Emulator.', en: 'Atmospheric, psychological horror with walking simulator mechanics, inspired by LSD: Dream Emulator.',
    links: [['https://docs.google.com/document/d/1OWYI4Rdo80X_b-XS04SyWCtT4NbfvqUx1Gngo1sIK28/edit?tab=t.0', 'Documento', 'Document']], soon: 1 },
];
$('#games').innerHTML = games.map(p => `<article>${video(p.yt, p.t)}<h3>${p.t}</h3><p>${two(p.es, p.en)}</p>
  <div class="meta">${p.links.map(([u, es, en]) => `<a href="${u}" target="_blank" rel="noopener">${two(es, en)}</a>`).join('')}${p.soon ? `<span>${two('Demo próximamente', 'Demo coming soon')}</span>` : ''}</div></article>`).join('');

/* ---------- Modelos 3D (copias livianas en images/3D/web) ---------- */
$('#shots').innerHTML = [['Img6', 'Faro sobre una isla'], ['Img5', 'Radio retro'], ['Img3', 'Oso de peluche'], ['Img1', 'Personaje flor'], ['Img2', 'Papá Noel y reno'], ['Img4', 'Tripulante']]
  .map(([f, a]) => `<button type="button"><img loading="lazy" src="images/3D/web/${f}.jpg" alt="${a}"></button>`).join('');
$('#clips').innerHTML = ['vid1.mp4#t=4', 'vid2.mp4', 'vid3.mp4', 'vid4.mkv', 'vid5.mkv'].map(f => `<video controls muted playsinline preload="metadata" src="images/3D/${f.includes('#') ? f : f + '#t=0.5'}"></video>`).join('');
const zoom = $('#zoom');
$('#shots').onclick = e => { const i = e.target.closest('button')?.firstElementChild; if (!i) return; $('img', zoom).src = i.src; $('img', zoom).alt = i.alt; zoom.showModal(); };
zoom.onclick = () => zoom.close();

/* ---------- Visor de demos ---------- */
const frame = $('#demo-frame'), list = $('#demo-list');
list.innerHTML = demos.map((d, i) => `<button type="button" data-i="${i}"><strong>${two(d.es[0], d.en[0])}</strong><small>${two(d.es[1], d.en[1])}</small></button>`).join('');
let now = 0;
const url = () => `demos/${demos[now].file}.html?lang=${root.dataset.lang}`;
/* No llamarla "open": pisa window.open y con algunas extensiones de Chrome corta el script */
function verDemo(i) {
  now = i; frame.style.height = ''; frame.src = url(); frame.title = 'Demo: ' + demos[i].es[0];
  $('#demo-tech').textContent = demos[i].tech; $('#demo-link').href = url();
  $$('button', list).forEach((b, n) => b.setAttribute('aria-pressed', n === i));
}
list.onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.i !== now) verDemo(+b.dataset.i); };
/* La demo avisa su alto y acá se ajusta el visor */
addEventListener('message', e => { if (e.source === frame.contentWindow && e.data?.alto > 0) frame.style.height = Math.min(1400, Math.ceil(e.data.alto)) + 'px'; });
/* Cambiar el idioma no corta la partida */
addEventListener('idioma', e => { frame.contentWindow?.postMessage({ idioma: e.detail }, '*'); $('#demo-link').href = url(); });
verDemo(0);
}
