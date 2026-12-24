const C = window.CONFIG;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const H = document.documentElement;
const calma = H.classList.contains('calma'); // el sistema pide menos movimiento: solo fundidos
const raton = matchMedia('(hover: hover) and (pointer: fine)').matches;
const espera = ms => new Promise(r => setTimeout(r, ms));
const crea = (etiqueta, clase = '', texto) => {
  const e = document.createElement(etiqueta);
  if (clase) e.className = clase;
  if (texto !== undefined) e.textContent = texto;
  return e;
};
H.style.setProperty('--logo', `url("${new URL(C.logo, document.baseURI).href}")`);
// Enlaces viejos con .html: se muestran sin la extensión
if (location.hostname === C.dominio && location.pathname.endsWith('.html')) history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash);

// ---------- Aparición al hacer scroll ----------
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -40px 0px' });
const revelar = (el, tipo = 'rv', orden = 0) => { el.classList.add(tipo); if (orden) el.style.setProperty('--d', orden * 80 + 'ms'); io.observe(el); };

// ---------- Datos de config.js ----------
// Nombre corto o ruta -> datos de la foto
const dato = x => typeof x === 'string' ? (x ? C.fotos[x] || { src: x } : null) : x || null;
// Devuelve la foto o un espacio provisional identificado. sizes = ancho aproximado en pantalla
function foto(x, etiqueta, sizes = '(max-width:760px) 92vw, 56vw') {
  const o = dato(x);
  if (!o || !o.src) return crea('div', 'ph', 'Foto pendiente: ' + etiqueta);
  const i = Object.assign(new Image(), { loading: 'lazy', decoding: 'async', alt: o.alt || etiqueta });
  if (o.w) {
    i.width = o.w; i.height = o.h;
    if (o.min) { i.sizes = sizes; i.srcset = `${o.min} ${Math.round(o.w * 1200 / Math.max(o.w, o.h))}w, ${o.src} ${o.w}w`; }
  }
  i.src = o.src;
  return i;
}
$$('[data-t]').forEach(e => { if (C.textos[e.dataset.t]) e.textContent = C.textos[e.dataset.t]; });
$$('.logo img').forEach(i => i.src = C.logo);
$$('[data-ig]').forEach(a => a.href = C.instagram);
$$('[data-correo]').forEach(a => { a.href = 'mailto:' + C.correo; a.textContent = C.correo; });
$$('[data-tel]').forEach(a => { a.href = 'tel:' + C.telefono.replace(/[^+\d]/g, ''); a.textContent = C.telefono; });
$$('[data-foto]').forEach(e => {
  const nombre = e.dataset.foto, o = dato(C.destacadas[nombre]), ventana = e.closest('.ventana');
  e.append(foto(C.destacadas[nombre], nombre, ventana ? '(max-width:760px) 160vw, 62vw' : undefined));
  if (o && o.w) ventana?.style.setProperty('--ar', o.w / o.h);
  if (o && o.h > o.w) e.closest('.split')?.classList.add('vert');
  if (!ventana) revelar(e, 'rv-foto');
});
$$('.tit, .split > :not([data-foto]), .faq h2, .cta, .doc.contacto > h1, .doc.contacto > p').forEach(e => revelar(e));
$$('.faq details, #cotizacion > label, #cotizacion > .btn').forEach((e, i) => revelar(e, 'rv', i % 6));

// Parte un texto en letras para revelarlas una por una
function letras(el) {
  const texto = el.textContent.trim();
  el.setAttribute('aria-label', texto);
  el.textContent = '';
  let i = 0;
  texto.split(/\s+/).forEach((palabra, k) => {
    if (k) el.append(' ');
    const p = crea('span', 'pal');
    p.setAttribute('aria-hidden', 'true');
    [...palabra].forEach(c => { const s = crea('span', 'le', c); s.style.setProperty('--i', i++); p.append(s); });
    el.append(p);
  });
}

// Copia del título que solo lleva el brillo: así la luz sale pareja aunque las letras se muevan una por una
function conLuz(el) {
  const luz = crea('span', 'luz');
  luz.setAttribute('aria-hidden', 'true');
  luz.append(...[...el.childNodes].map(n => n.cloneNode(true)));
  el.classList.add('con-luz');
  el.append(luz);
  return luz;
}

// Aviso de disponibilidad: lleva a Contacto
const hayAviso = C.disponible && C.disponible.mostrar;
const aviso = () => Object.assign(crea('a', 'estado', C.disponible.texto), { href: 'contacto' });
if (hayAviso) {
  const p = $('.presenta');
  p ? p.prepend(aviso()) : $('.nav .logo').after(aviso()); // en el inicio va en la portada; en las demás, bajo el logo
}

const proy = $('#proyectos');
if (proy) (C.proyectos.length ? C.proyectos : [{}, {}]).forEach((p, i) => {
  const el = crea(p.enlace ? 'a' : 'div'), marco = crea('div', 'marco');
  if (p.enlace) el.href = p.enlace;
  marco.append(foto(p.foto, 'proyecto ' + (i + 1)));
  el.append(marco, crea('h3', '', p.titulo || 'Proyecto por definir'));
  proy.append(el);
  revelar(el, 'rv', i);
});

// ---------- Botones ----------
// El texto rueda, el fondo sube desde abajo y, con ratón, el botón sigue un poco al cursor
function etiquetar(b, texto = b.textContent.trim()) {
  const l = crea('span', 'lbl');
  l.append(crea('span', '', texto));
  b.textContent = '';
  b.append(l);
}
$$('.btn').forEach(b => etiquetar(b));
document.addEventListener('pointerdown', e => {
  const b = e.target.closest?.('.btn, .burger, .cierra');
  if (!b || calma) return;
  const r = b.getBoundingClientRect(), o = crea('i', 'onda');
  o.style.left = e.clientX - r.left + 'px';
  o.style.top = e.clientY - r.top + 'px';
  o.onanimationend = () => o.remove();
  b.append(o);
});
if (raton && !calma) $$('a.btn, button.btn').forEach(b => {
  b.addEventListener('pointermove', e => {
    const r = b.getBoundingClientRect();
    b.style.translate = `${(e.clientX - r.left - r.width / 2) * .14}px ${(e.clientY - r.top - r.height / 2) * .24}px`;
  });
  b.addEventListener('pointerleave', () => b.style.translate = '');
});

// Globo que acompaña al cursor sobre las fotos
if (raton && !calma) {
  const g = crea('div', 'burbuja');
  g.setAttribute('aria-hidden', 'true');
  document.body.append(g);
  H.classList.add('con-burbuja');
  const seguir = e => {
    g.style.translate = `${e.clientX}px ${e.clientY}px`;
    const z = e.target.closest?.('.toma button, .ventana, .proy a');
    if (z) g.textContent = z.matches('.ventana, .proy a') ? 'Entrar' : 'Ampliar';
    g.classList.toggle('on', !!z && !z.closest('.arrastrando'));
  };
  addEventListener('pointermove', seguir, { passive: true });
  addEventListener('pointerover', seguir, { passive: true }); // al hacer scroll cambia la foto bajo el cursor
  H.addEventListener('pointerleave', () => g.classList.remove('on'));
}

// En las páginas con galerías la cabecera se aparta al bajar, para que las fotos llenen la pantalla
if ($('[data-galeria]')) {
  let antes = scrollY;
  addEventListener('scroll', () => {
    const y = scrollY;
    if (Math.abs(y - antes) < 8) return;
    H.classList.toggle('cab-fuera', y > antes && y > 160);
    antes = y;
  }, { passive: true });
}

// ---------- Menú a pantalla completa ----------
const aqui = location.pathname.split('/').pop().replace('.html', '') || 'index';
// [nombre, enlace, página, foto de "destacadas" en config.js]
const PAGINAS = [
  ['Inicio', './', 'index', 'menuInicio'],
  ['Deportes', 'deportes', 'deportes', 'deportes'],
  ['Retratos', 'retratos', 'retratos', 'retratos'],
  ['Perfil', 'perfil', 'perfil', 'perfil'],
  ['Contacto', 'contacto', 'contacto', 'menuContacto']
];
const burger = $('.burger');
const panel = crea('div', 'panel');
panel.id = 'panel';
panel.hidden = true;
panel.setAttribute('role', 'dialog');
panel.setAttribute('aria-modal', 'true');
panel.setAttribute('aria-label', 'Menú');
panel.innerHTML = '<div class="panel-in"><div class="panel-cab"><a class="logo" href="./"><img alt="CAFFEDA, ir al inicio" width="900" height="76"></a><button class="cierra" type="button"><span>Cerrar</span><i aria-hidden="true"></i></button></div><nav aria-label="Menú completo"><ul></ul></nav><div class="vista" aria-hidden="true"></div><div class="panel-pie"><a data-p="correo"></a><a data-p="ig" target="_blank" rel="noopener">Instagram</a><a href="legal">Información legal</a></div><button class="cierra abajo" type="button"><span>Cerrar menú</span><i aria-hidden="true"></i></button></div>';
$('.logo img', panel).src = C.logo;
Object.assign($('[data-p=correo]', panel), { href: 'mailto:' + C.correo, textContent: C.correo });
$('[data-p=ig]', panel).href = C.instagram;
if (hayAviso) $('.panel-pie', panel).prepend(aviso());
const vista = $('.vista', panel);
const actual = Math.max(PAGINAS.findIndex(p => p[2] === aqui), 0);
const mostrarVista = k => [...vista.children].forEach((v, j) => v.classList.toggle('on', j === k));
PAGINAS.forEach(([nombre, href, id, clave], i) => {
  const li = crea('li'), a = crea('a'), nom = crea('span', 'nom'), x = C.destacadas[clave];
  li.style.setProperty('--i', i);
  a.href = href;
  if (id === aqui) a.setAttribute('aria-current', 'page');
  nom.append(crea('span', '', nombre));
  const mini = foto(x, nombre, '90px'), grande = foto(x, nombre, '30vw');
  mini.classList.add('mini');
  mini.alt = grande.alt = '';
  a.append(nom, mini);
  a.addEventListener('pointerenter', () => mostrarVista(i));
  a.addEventListener('focus', () => mostrarVista(i));
  li.append(a);
  $('ul', panel).append(li);
  vista.append(grande);
});
$('ul', panel).addEventListener('pointerleave', () => mostrarVista(actual));
document.body.append(panel);

let abierto = false, ocultar = 0;
const detras = () => $$('body > .nav, body > main, body > footer, body > .ig');
const cargarPanel = () => $$('img', panel).forEach(i => i.loading = 'eager');
function abrirMenu() {
  abierto = true;
  clearTimeout(ocultar);
  cargarPanel();
  mostrarVista(actual);
  panel.hidden = false;
  panel.offsetWidth; // aplica el estado inicial antes de animar
  panel.classList.add('abierto');
  H.classList.add('con-menu');
  burger.setAttribute('aria-expanded', 'true');
  detras().forEach(e => e.inert = true);
  $('.cierra', panel).focus({ preventScroll: true });
}
function cerrarMenu(devolverFoco = true) {
  if (!abierto) return;
  abierto = false;
  panel.classList.remove('abierto');
  H.classList.remove('con-menu');
  burger.setAttribute('aria-expanded', 'false');
  detras().forEach(e => e.inert = false);
  ocultar = setTimeout(() => panel.hidden = true, 420);
  if (devolverFoco) burger.focus({ preventScroll: true });
}
burger.onclick = abrirMenu;
['pointerenter', 'touchstart', 'focus'].forEach(ev => burger.addEventListener(ev, cargarPanel, { once: true, passive: true }));
$$('.cierra', panel).forEach(b => b.onclick = () => cerrarMenu());
addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });

// ---------- Transiciones entre secciones ----------
const NOMBRES = { index: '', deportes: 'Deportes', retratos: 'Retratos', perfil: 'Perfil', contacto: 'Contacto', legal: 'Legal' };
const soltarTelon = () => $('.telon').getAnimations({ subtree: true }).forEach(a => a.cancel());
// Sube el telón (franja roja, negro y logo) y luego ejecuta la acción
function telon(palabra, accion) {
  if (H.classList.contains('sale')) return;
  H.classList.remove('intro', 'llega');
  soltarTelon();
  $('.telon .nombre').textContent = palabra;
  try { sessionStorage.setItem('cf-viene', '1'); } catch { /* sin almacenamiento */ }
  H.classList.add('sale');
  setTimeout(accion, calma ? 240 : 450);
}
addEventListener('pageshow', e => { if (e.persisted) { H.classList.remove('sale', 'llega', 'intro'); cerrarMenu(false); } });

// Desplazamiento dentro de la misma página
function destinoY(d) {
  const e = typeof Escenas === 'undefined' ? null : Escenas.de(d);
  const y = e ? e.inicio + e.tramo * (+d.dataset.ancla || 0) : d.getBoundingClientRect().top + scrollY;
  return Math.max(0, Math.min(y, H.scrollHeight - innerHeight));
}
function deslizar(y1) {
  const y0 = scrollY, ir = y => scrollTo({ top: y, behavior: 'instant' });
  if (calma) {
    const m = $('main');
    m.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' }).finished.then(a => { ir(y1); a.cancel(); m.animate({ opacity: [0, 1] }, { duration: 380 }); });
    return;
  }
  const t0 = performance.now(), dur = Math.min(1400, 700 + Math.abs(y1 - y0) * .1);
  let parar = false; // si la persona hace scroll, manda ella
  ['wheel', 'touchstart'].forEach(ev => addEventListener(ev, () => parar = true, { once: true, passive: true }));
  requestAnimationFrame(function paso(t) {
    const p = Math.min(Math.max((t - t0) / dur, 0), 1), e = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
    if (parar) return;
    ir(y0 + (y1 - y0) * e);
    if (p < 1) requestAnimationFrame(paso);
  });
}
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.closest('.indice')) return;
  const u = new URL(a.href);
  if (u.protocol !== location.protocol || u.host !== location.host) return;
  if (u.pathname === location.pathname) {
    const d = u.hash && document.getElementById(u.hash.slice(1));
    if (d) { e.preventDefault(); cerrarMenu(false); history.pushState(null, '', u.hash); deslizar(destinoY(d)); }
    else if (!u.hash) { e.preventDefault(); cerrarMenu(false); deslizar(0); }
    return;
  }
  const n = NOMBRES[u.pathname.split('/').pop().replace('.html', '') || 'index'];
  if (n !== undefined) { e.preventDefault(); telon(n, () => location.href = u.href); }
});
// Va trayendo la página antes del clic para que el cambio sea más rápido
const traidas = new Set();
const adelantar = e => {
  const a = e.target.closest?.('a[href]');
  if (!a || a.target) return;
  const u = new URL(a.href);
  if (u.origin !== location.origin || u.pathname === location.pathname || traidas.has(u.pathname)) return;
  traidas.add(u.pathname);
  document.head.append(Object.assign(crea('link'), { rel: 'prefetch', href: u.pathname }));
};
document.addEventListener('pointerover', adelantar, { passive: true });
document.addEventListener('touchstart', adelantar, { passive: true });

// ---------- Entrada: el logo brilla en el centro y sube a su sitio ----------
function volar(duracion, retraso = 0) {
  const halo = $('.telon .halo'), a = halo.getBoundingClientRect(), b = $('.nav .logo img').getBoundingClientRect();
  if (!a.width || !b.width) return Promise.resolve();
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const como = { duration: duracion, delay: retraso, easing: 'cubic-bezier(.76,0,.24,1)', fill: 'forwards' };
  halo.animate({ opacity: [1, 0] }, { ...como, pseudoElement: '::before' }); // el resplandor se apaga en el camino
  return halo.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${b.width / a.width})` }], como).finished;
}
function terminarEntrada() {
  if (!H.matches('.intro, .llega')) return;
  H.classList.add('entrando');
  H.classList.remove('intro', 'llega');
  soltarTelon();
  history.scrollRestoration = 'auto';
  setTimeout(() => H.classList.remove('entrando'), 1400);
}
async function intro() {
  const t = $('.telon'), gestos = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
  let saltada = false;
  // cualquier gesto se salta la intro
  const saltar = () => {
    if (saltada) return;
    saltada = true;
    t.animate({ opacity: [1, 0] }, { duration: 250, fill: 'forwards' }).finished.then(terminarEntrada);
  };
  gestos.forEach(g => addEventListener(g, saltar, { passive: true }));
  // al recargar, la intro siempre termina en la portada
  const arriba = () => { if (!saltada && H.classList.contains('intro')) scrollTo({ top: 0, behavior: 'instant' }); };
  arriba();
  addEventListener('load', arriba, { once: true });
  await Promise.race([Promise.all([window.portadaLista, espera(1650 - performance.now())]), espera(3400)]);
  gestos.forEach(g => removeEventListener(g, saltar));
  if (saltada || !H.classList.contains('intro')) return;
  if (calma) { await t.animate({ opacity: [1, 0] }, { duration: 450, fill: 'forwards' }).finished; return terminarEntrada(); }
  $('.telon .fondo').animate({ opacity: [1, 0] }, { duration: 850, delay: 200, easing: 'ease-in-out', fill: 'forwards' });
  $('.portada .lente')?.animate([{ transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 1600, delay: 200, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
  setTimeout(() => H.classList.add('entrando'), 550);
  await volar(950);
  terminarEntrada();
}
async function llegada() {
  if (calma) { await espera(440); return terminarEntrada(); }
  setTimeout(() => H.classList.add('entrando'), 360);
  await volar(600, 60);
  terminarEntrada();
}
// Las fotos de las secciones del inicio se dejan listas de una vez: así no se traba al aparecer
addEventListener('load', () => $$('.ventana img').forEach(i => { i.loading = 'eager'; i.decode().catch(() => { }); }));
addEventListener('DOMContentLoaded', () => {
  if (H.classList.contains('intro')) intro();
  else if (H.classList.contains('llega')) llegada();
});
