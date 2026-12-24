// ---------- Escenas: la sección se queda fija y el scroll va revelando su contenido ----------
// Cada escena tiene un "guion" hecho solo de posición y transparencia. Los navegadores actuales
// lo ejecutan en la tarjeta gráfica, pegado al dedo o a la rueda, sin recalcular la página;
// en los más viejos, el mismo guion se mueve con un poco de código.
const CURVA = { suave: 'cubic-bezier(.33,1,.68,1)', corta: 'cubic-bezier(.5,1,.89,1)' };
// Aparece entre a y b (de 0 a 1 dentro de la escena)
const funde = (el, a, b) => [el, [[a, { opacity: 0 }], [b, { opacity: 1 }]]];
// Igual, subiendo desde un poco más abajo
const surge = (el, a, b, desde, curva) => calma ? funde(el, a, b) : [el, [[a, { opacity: 0, transform: `translate3d(0,${desde},0)` }, curva], [b, { opacity: 1, transform: 'translate3d(0,0,0)' }]]];

const Escenas = (() => {
  const todas = [];
  const nativo = 'ViewTimeline' in window;
  const limitar = v => Math.min(Math.max(v, 0), 1);
  let ancho = innerWidth, alto = innerHeight, cuadro = 0;

  // guion: [[elemento, [[momento, valores, curva hasta el siguiente], ...]], ...]
  const construir = e => {
    e.anims.forEach(a => a.cancel());
    // momento de la escena -> avance de la sección por la pantalla, que es lo que mide el navegador
    const en = p => limitar((p * e.tramo + alto * (1 - e.entra)) / (e.alto + alto));
    const linea = nativo && new ViewTimeline({ subject: e.el, axis: 'block' });
    e.anims = e.guion(e).map(([el, pasos]) => {
      const claves = pasos.map(([p, valores, curva = 'linear']) => ({ ...valores, offset: en(p), easing: curva }));
      claves.unshift({ ...pasos[0][1], offset: 0 });
      claves.push({ ...pasos[pasos.length - 1][1], offset: 1 });
      const a = el.animate(claves, linea ? { fill: 'both', timeline: linea } : { fill: 'both', duration: 1000 });
      if (!linea) a.pause();
      return a;
    });
  };
  const paso = () => {
    cuadro = 0;
    todas.forEach(e => {
      if (!nativo) {
        const t = limitar((scrollY - e.top + alto) / (e.alto + alto)) * 1000;
        e.anims.forEach(a => a.currentTime = t);
      }
      const p = limitar((scrollY - e.inicio) / e.tramo);
      if (p !== e.p) { e.p = p; e.al?.(p); }
    });
  };
  const pedir = () => { cuadro ||= requestAnimationFrame(paso); };
  const medir = () => {
    // la barra del navegador del celular cambia un poco el alto al bajar: eso no obliga a rehacer nada
    const cambio = innerWidth !== ancho || Math.abs(innerHeight - alto) > 150;
    if (cambio) { ancho = innerWidth; alto = innerHeight; }
    todas.forEach(e => {
      const r = e.el.getBoundingClientRect(), fija = e.fija.offsetHeight;
      const rehacer = cambio || r.height !== e.alto || fija !== e.fijaAlto;
      Object.assign(e, { top: r.top + scrollY, alto: r.height, fijaAlto: fija });
      e.inicio = e.top - alto * e.entra;
      e.tramo = Math.max(1, r.height - fija + alto * e.entra);
      if (rehacer) construir(e);
    });
    paso();
  };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', medir);
  addEventListener('load', medir);
  new ResizeObserver(() => requestAnimationFrame(medir)).observe(document.body);
  return {
    crear(el, guion, al) {
      // data-entra: cuánto antes de quedar fija empieza a moverse (en pantallas)
      const e = { el, guion, al, fija: $('.fija', el), entra: +el.dataset.entra || 0, anims: [], p: -1, top: 0, alto: -1, fijaAlto: -1, inicio: 0, tramo: 1 };
      todas.push(e);
      medir();
      return e;
    },
    medir,
    de: el => todas.find(e => e.el === el)
  };
})();

// Capítulos del inicio: la palabra gigante y luego la foto de la sección
$$('.capitulo').forEach(c => {
  const titulo = $('.gigante', c), ventana = $('.ventana', c), foto = $('.foto', c), boton = $('.btn', c);
  letras(titulo);
  const luz = conLuz(titulo);
  // la foto se abre como una persiana: la tapa sube mientras la foto se queda quieta
  const persiana = crea('span', 'persiana'), lona = crea('span', 'lona');
  lona.append(...ventana.childNodes);
  persiana.append(lona);
  ventana.append(persiana);
  const pos = (y, escala = 1) => ({ transform: `translate3d(0,${y}px,0) scale(${escala})` });
  const e = Escenas.crear(c, e => {
    const sube = e.fijaAlto / 2 - parseFloat(getComputedStyle(c).getPropertyValue('--cab')) - titulo.offsetHeight / 2;
    const h = ventana.offsetHeight, abre = (el, desde, hasta) => [el, [[.46, desde, CURVA.suave], [.77, hasta]]];
    const letra = $$(':scope > .pal > .le', titulo), puestas = (letra.length - 1) * .018 + .11; // cuándo cae la última
    return [
      ...letra.map((l, i) => surge(l, i * .018, i * .018 + .11, '.9em', CURVA.corta)),
      funde(luz, puestas - .02, puestas + .16), // la luz se enciende con la palabra ya armada
      ...(calma ? [funde(titulo, 0, .33), funde(ventana, .46, .77)] : [
        [titulo, [[0, pos(0, 2.4), CURVA.corta], [.33, pos(0)], [.42, pos(0), CURVA.suave], [.7, pos(-sube)]]],
        abre(ventana, pos(e.fijaAlto * .14, .9), pos(0)),
        abre(persiana, pos(h), pos(0)),
        abre(lona, pos(-h), pos(0)),
        abre(foto, pos(0, 1.3), pos(0))
      ]),
      funde(boton, .68, .82)
    ];
  }, p => c.classList.toggle('lista', p > .66));
  // con teclado, se lleva la pantalla a donde se ve el enlace
  c.addEventListener('focusin', ev => { if (ev.target.matches(':focus-visible') && e.p < .8) scrollTo({ top: e.inicio + e.tramo * .9, behavior: 'smooth' }); });
});
