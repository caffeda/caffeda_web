const C = window.CONFIG;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
document.documentElement.classList.add('js');
// Enlaces viejos con .html: se muestran sin la extensión
if (location.hostname === C.dominio && location.pathname.endsWith('.html')) history.replaceState(null, '', location.pathname.replace(/(index)?\.html$/, '') + location.search + location.hash);
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('ok'); io.unobserve(e.target); }
}));
const revelar = el => { el.classList.add('rv'); io.observe(el); };
// Nombre corto o ruta -> datos de la foto
const dato = x => typeof x === 'string' ? (x ? C.fotos[x] || { src: x } : null) : x || null;
// Devuelve la foto o un espacio provisional identificado. sizes = ancho aproximado en pantalla
function foto(x, etiqueta, sizes = '(max-width:760px) 92vw, 56vw') {
  const o = dato(x);
  if (!o || !o.src) return Object.assign(document.createElement('div'), { className: 'ph', textContent: 'Foto pendiente: ' + etiqueta });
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
$$('[data-foto]').forEach(e => { const cat = e.closest('.cat'); e.append(foto(C.destacadas[e.dataset.foto], e.dataset.foto, cat ? '(max-width:760px) 160vw, 80vw' : undefined)); if (!cat) revelar(e); const o = dato(C.destacadas[e.dataset.foto]); if (o && o.h > o.w && e.closest('.split')) e.closest('.split').classList.add('vert'); });
$$('.tit, .split > :not([data-foto]), .faq h2, .cta h2').forEach(revelar);
// Aviso de disponibilidad: lleva a Contacto
if (C.disponible && C.disponible.mostrar) {
  const e = Object.assign(document.createElement('a'), { className: 'estado', href: 'contacto', textContent: C.disponible.texto }), p = $('.presenta');
  p ? p.prepend(e) : $('.nav .logo').after(e); // en el inicio va en la portada; en las demás, bajo el logo
}
const burger = $('.burger');
burger.onclick = () => burger.setAttribute('aria-expanded', $('.menu').classList.toggle('abierto'));
const proy = $('#proyectos');
if (proy) (C.proyectos.length ? C.proyectos : [{}, {}]).forEach((p, i) => {
  const el = document.createElement(p.enlace ? 'a' : 'div');
  if (p.enlace) el.href = p.enlace;
  el.append(foto(p.foto, 'proyecto ' + (i + 1)), Object.assign(document.createElement('h3'), { textContent: p.titulo || 'Proyecto por definir' }));
  proy.append(el);
});

// ---------- Transiciones entre secciones ----------
const suave = matchMedia('(prefers-reduced-motion: reduce)'); // si el sistema pide menos movimiento, solo fundidos
$$('.cat').forEach(e => io.observe(e));
const NOMBRES = { index: 'CAFFEDA', deportes: 'Deportes', retratos: 'Retratos', perfil: 'Perfil', contacto: 'Contacto', legal: 'Legal' };
// Sube el telón con una palabra y luego ejecuta la acción
function telon(palabra, accion) {
  if ($('.telon')) return;
  const t = Object.assign(document.createElement('div'), { className: 'telon' });
  t.append(Object.assign(document.createElement('span'), { textContent: palabra }));
  document.body.append(t);
  setTimeout(accion, suave.matches ? 260 : 440);
}
addEventListener('pageshow', e => { if (e.persisted) $$('.telon').forEach(t => t.remove()); });
// Desplazamiento dentro de la misma página
function deslizar(destino) {
  const y0 = scrollY, y1 = Math.min(destino.getBoundingClientRect().top + y0, document.documentElement.scrollHeight - innerHeight);
  const cats = $$('.cat', destino), ir = y => scrollTo({ top: y, behavior: 'instant' });
  cats.forEach(c => c.classList.remove('ok'));
  if (suave.matches) {
    const m = $('main');
    m.animate({ opacity: [1, 0] }, { duration: 200, fill: 'forwards' }).finished.then(a => { ir(y1); a.cancel(); m.animate({ opacity: [0, 1] }, { duration: 380 }); cats.forEach(c => c.classList.add('ok')); });
    return;
  }
  const t0 = performance.now(), dur = 800;
  let abierto = false;
  requestAnimationFrame(function paso(t) {
    const p = Math.min(Math.max((t - t0) / dur, 0), 1), e = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
    ir(y0 + (y1 - y0) * e);
    if (p > .45 && !abierto) { abierto = true; cats.forEach((c, i) => setTimeout(() => c.classList.add('ok'), i * 110)); }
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
    if (d) { e.preventDefault(); history.pushState(null, '', u.hash); deslizar(d); }
    return;
  }
  const n = NOMBRES[u.pathname.split('/').pop().replace('.html', '') || 'index'];
  if (n) { e.preventDefault(); telon(n, () => location.href = u.href); }
});
