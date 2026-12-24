// ---------- Escenas: la sección se queda fija y el scroll va revelando su contenido ----------
// Cada escena recibe --p (de 0 a 1) según cuánto se ha bajado dentro de ella.
const Escenas = (() => {
  const todas = [];
  let cuadro = 0, antes = 0;
  const limitar = v => Math.min(Math.max(v, 0), 1);
  const aplicar = e => {
    if (e.p === e.visto) return;
    e.visto = e.p;
    e.el.style.setProperty('--p', e.p.toFixed(4));
    e.al?.(e.p);
  };
  const meta = e => limitar((scrollY - e.inicio) / e.tramo);
  const paso = t => {
    cuadro = 0;
    // suavizado igual en pantallas de 60 o 120 Hz
    const k = calma ? 1 : 1 - Math.pow(.83, antes ? Math.min((t - antes) / 16.7, 5) : 1);
    antes = t;
    let sigue = false;
    todas.forEach(e => {
      const m = meta(e), lejos = scrollY + innerHeight < e.top || scrollY > e.top + e.alto;
      e.p = lejos || e.p < 0 ? m : e.p + (m - e.p) * k;
      if (Math.abs(m - e.p) < .0005) e.p = m; else sigue = true;
      aplicar(e);
    });
    if (sigue) pedir(); else antes = 0;
  };
  const pedir = () => { cuadro ||= requestAnimationFrame(paso); };
  const medir = () => {
    todas.forEach(e => {
      const r = e.el.getBoundingClientRect(), fija = e.fija.offsetHeight;
      e.top = r.top + scrollY;
      e.alto = r.height;
      e.inicio = e.top - innerHeight * e.entra;
      e.tramo = Math.max(1, r.height - fija + innerHeight * e.entra);
      e.visto = -1;
    });
    pedir();
  };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', medir);
  addEventListener('load', medir);
  new ResizeObserver(() => requestAnimationFrame(medir)).observe(document.body);
  return {
    crear(el, al) {
      // data-entra: cuánto antes de quedar fija empieza a moverse (en pantallas)
      const e = { el, al, fija: $('.fija', el), entra: +el.dataset.entra || 0, p: -1, visto: -1, top: 0, alto: 0, inicio: 0, tramo: 1 };
      todas.push(e);
      medir();
      return e;
    },
    // coloca una escena de inmediato, sin suavizado
    ya(e) { e.p = meta(e); aplicar(e); },
    medir,
    de: el => todas.find(e => e.el === el)
  };
})();

// Capítulos del inicio: la palabra gigante y luego la foto de la sección
$$('.capitulo').forEach(c => {
  letras($('.gigante', c));
  const e = Escenas.crear(c, p => c.classList.toggle('lista', p > .66));
  // con teclado, se lleva la pantalla a donde se ve el enlace
  c.addEventListener('focusin', ev => { if (ev.target.matches(':focus-visible') && e.p < .8) scrollTo({ top: e.inicio + e.tramo * .9, behavior: 'smooth' }); });
});
