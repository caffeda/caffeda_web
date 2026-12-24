(() => {
  // ---------- Visor de fotos ----------
  const d = crea('dialog', 'visor');
  d.setAttribute('aria-label', 'Foto ampliada');
  d.innerHTML = '<button class="x" type="button" aria-label="Cerrar">×</button><button class="prev" type="button" aria-label="Anterior">‹</button><img alt="" draggable="false"><p class="leyenda"><span class="titulo"></span><span class="cuenta"></span></p><button class="next" type="button" aria-label="Siguiente">›</button>';
  document.body.append(d);
  const img = $('img', d), SUAVE = 'cubic-bezier(.2,.8,.2,1)';
  let lista = [], minis = [], k = 0, inicial = 0, alCerrar, cerrando = false;
  const pintar = n => {
    k = (n + lista.length) % lista.length;
    const o = lista[k], mini = minis[k];
    d.style.setProperty('--ar', o.w && o.h ? o.w / o.h : mini?.naturalWidth ? mini.naturalWidth / mini.naturalHeight : 1.5);
    img.alt = o.alt || mini?.alt || '';
    img.src = mini?.currentSrc || o.src; // se ve al instante y luego entra la grande
    const grande = new Image();
    grande.src = o.src;
    grande.decode().then(() => { if (lista[k] === o) img.src = o.src; }, () => { });
    $('.titulo', d).textContent = o.titulo || '';
    $('.cuenta', d).textContent = `${k + 1} / ${lista.length}`;
    [k - 1, k + 1].forEach(j => { const v = lista[(j + lista.length) % lista.length]; if (v) new Image().src = v.src; });
  };
  const pasar = async dir => {
    if (lista.length < 2) return;
    if (calma) return pintar(k + dir);
    await img.animate({ opacity: [1, 0], transform: ['none', `translateX(${-dir * 60}px)`] }, { duration: 130, easing: 'ease-in' }).finished;
    pintar(k + dir);
    img.animate({ opacity: [0, 1], transform: [`translateX(${dir * 60}px)`, 'none'] }, { duration: 320, easing: SUAVE });
  };
  // La foto crece desde su miniatura y al cerrar vuelve a ella
  const hacia = mini => {
    const a = mini?.getBoundingClientRect(), b = img.getBoundingClientRect();
    if (!a?.width || a.bottom < 0 || a.top > innerHeight || a.right < 0 || a.left > innerWidth) return null;
    return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
  };
  function abrir(fotos, miniaturas, i, cierre) {
    lista = fotos; minis = miniaturas; alCerrar = cierre; inicial = i; cerrando = false;
    pintar(i);
    H.classList.add('bloqueado');
    d.showModal();
    if (calma) return d.animate({ opacity: [0, 1] }, 220);
    d.animate({ backgroundColor: ['#29262600', '#292626f7'] }, { duration: 320 });
    const t = hacia(minis[i]);
    img.animate(t ? [{ transformOrigin: '0 0', transform: t }, { transformOrigin: '0 0', transform: 'none' }] : { opacity: [0, 1], scale: [.92, 1] }, { duration: 460, easing: SUAVE });
  }
  async function cerrar() {
    if (cerrando || !d.open) return;
    cerrando = true;
    if (k !== inicial) alCerrar?.(k); // la galería queda en la última foto vista
    if (!calma) {
      const t = hacia(minis[k]);
      d.animate({ backgroundColor: ['#292626f7', '#29262600'] }, { duration: 300, fill: 'forwards' });
      $$('button, .leyenda', d).forEach(e => e.animate({ opacity: [1, 0] }, { duration: 140, fill: 'forwards' }));
      await img.animate(t ? [{ transformOrigin: '0 0', transform: 'none' }, { transformOrigin: '0 0', transform: t }] : { opacity: [1, 0], scale: [1, .94] }, { duration: 320, easing: SUAVE, fill: 'forwards' }).finished;
    }
    d.close();
    d.getAnimations({ subtree: true }).forEach(a => a.cancel());
    H.classList.remove('bloqueado');
    minis[k]?.closest('button')?.focus({ preventScroll: true });
    cerrando = false;
  }
  d.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
  $('.x', d).onclick = cerrar;
  $('.prev', d).onclick = () => pasar(-1);
  $('.next', d).onclick = () => pasar(1);
  d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') pasar(-1); if (e.key === 'ArrowRight') pasar(1); });
  // Gestos: deslizar a los lados cambia de foto; hacia abajo o tocar fuera, cierra
  let x0 = null, y0 = 0, fuera = false;
  d.addEventListener('pointerdown', e => { if (e.target.closest('button') || e.button) return; x0 = e.clientX; y0 = e.clientY; fuera = e.target !== img; });
  d.addEventListener('pointermove', e => {
    if (x0 === null || e.pointerType === 'mouse') return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    img.style.transform = Math.abs(dx) > Math.abs(dy) ? `translateX(${dx}px)` : `translateY(${Math.max(dy, 0)}px)`;
  });
  const soltar = e => {
    if (x0 === null) return;
    const dx = e.clientX - x0, dy = e.clientY - y0;
    x0 = null;
    img.style.transform = '';
    if (e.type === 'pointercancel') return;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) pasar(dx < 0 ? 1 : -1);
    else if (dy > 90) cerrar();
    else if (fuera && Math.hypot(dx, dy) < 8) cerrar();
  };
  d.addEventListener('pointerup', soltar);
  d.addEventListener('pointercancel', soltar);

  // ---------- Galerías ----------
  const figura = (o, etiqueta, sizes) => {
    const f = crea('figure'), img = foto(o, etiqueta, sizes);
    if (!o) { f.append(img); return f; }
    const b = crea('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Ampliar: ' + (o.titulo ? o.titulo + '. ' : '') + img.alt);
    b.append(img);
    f.append(b);
    if (o.titulo) f.append(crea('figcaption', '', o.titulo));
    return f;
  };

  // Cinta: la sección se queda fija y las fotos avanzan de lado con el scroll.
  // Cada fila de config.js es un bloque; dos horizontales seguidas van una encima de otra.
  const cinta = (g, nombre, filas, todas) => {
    const s = crea('section', 'cinta escena'), fija = crea('div', 'fija'), riel = crea('div', 'riel');
    const tit = g.previousElementSibling?.matches('header.tit') ? g.previousElementSibling : null;
    s.setAttribute('aria-label', g.dataset.rotulo || tit?.querySelector('h2')?.textContent || nombre);
    if (tit) { // el encabezado de la galería pasa a ser la primera tarjeta
      s.id = tit.id;
      tit.removeAttribute('id');
      tit.classList.add('rotulo');
      riel.append(tit);
    }
    if (todas.some(o => o?.titulo)) s.classList.add('con-titulos');
    const tomas = [], minis = [];
    let recorrido = 0, centros = [], ancho = 0, marcada = -1, escena;
    filas.forEach(fila => {
      const pila = fila.length === 2 && fila.every(o => o?.w && o.w / o.h > 1.2);
      const bloque = crea('div', 'bloque' + (pila ? ' pila' : ''));
      fila.forEach(o => {
        const i = tomas.length, ar = o?.w ? o.w / o.h : 1.5;
        const f = figura(o, nombre + ' ' + (i + 1), `(max-width:760px) 88vw, ${Math.round(ar * (pila ? 36 : 74))}vh`);
        const mini = $('img', f);
        f.className = 'toma';
        f.style.setProperty('--ar', ar);
        if (o) $('button', f).onclick = () => abrir(todas, minis, i, irA);
        if (o && !o.w) mini.addEventListener('load', () => { o.w = mini.naturalWidth; o.h = mini.naturalHeight; f.style.setProperty('--ar', o.w / o.h); medir(); });
        tomas.push(f);
        minis.push(mini);
        bloque.append(f);
      });
      riel.append(bloque);
    });
    const avance = crea('div', 'avance');
    avance.setAttribute('aria-hidden', 'true');
    avance.innerHTML = '<span class="cuenta"></span><i><b></b></i><span>Desliza</span>';
    if (g.dataset.rotulo) fija.append(crea('p', 'etiqueta', g.dataset.rotulo));
    fija.append(riel, avance);
    s.append(fija);
    g.replaceWith(s);

    const cuenta = $('.cuenta', avance), barra = $('b', avance), dos = n => String(n).padStart(2, '0');
    const pintar = p => {
      const x = p * recorrido, punto = x + ancho * (.2 + .6 * p);
      riel.style.transform = `translate3d(${-x}px, 0, 0)`;
      barra.style.transform = `scaleX(${p})`;
      let cual = 0, cerca = Infinity;
      centros.forEach((c, i) => {
        if (Math.abs(c - punto) < cerca) { cerca = Math.abs(c - punto); cual = i; }
        // las fotos que se alejan del centro bajan un poco la luz
        tomas[i].style.opacity = 1 - Math.min(Math.max(Math.abs(c - x - ancho / 2) / ancho - .4, 0) * 1.2, .6);
      });
      if (cual !== marcada) { marcada = cual; cuenta.textContent = `${dos(cual + 1)} / ${dos(tomas.length)}`; }
    };
    const medir = () => {
      ancho = fija.clientWidth;
      recorrido = Math.max(0, riel.scrollWidth - ancho);
      const alto = `${Math.round(fija.offsetHeight + recorrido * .85)}px`;
      if (s.style.height !== alto) s.style.height = alto;
      centros = tomas.map(t => t.offsetLeft + t.offsetWidth / 2);
      marcada = -1;
      Escenas.medir();
    };
    escena = Escenas.crear(s, pintar);
    new ResizeObserver(medir).observe(riel);
    new ResizeObserver(medir).observe(fija);
    medir();
    // al acercarse, se cargan todas para que no aparezcan de golpe
    new IntersectionObserver((es, obs) => { if (es.some(e => e.isIntersecting)) { minis.forEach(i => i.loading = 'eager'); obs.disconnect(); } }, { rootMargin: '120% 0px' }).observe(s);

    // Lleva la cinta hasta una foto (teclado y cierre del visor)
    function irA(i, suave = false) {
      const x = Math.min(Math.max(centros[i] - ancho / 2, 0), recorrido);
      scrollTo({ top: escena.inicio + (recorrido ? x / recorrido : 0) * escena.tramo, behavior: suave ? 'smooth' : 'instant' });
      if (!suave) Escenas.ya(escena);
    }
    riel.addEventListener('focusin', e => { const t = e.target.closest('.toma'); if (t && e.target.matches(':focus-visible')) irA(tomas.indexOf(t), true); });

    // El trackpad en horizontal y el arrastre con el dedo también mueven la cinta
    const correr = dx => scrollBy({ top: dx * (recorrido ? escena.tramo / recorrido : 1), behavior: 'instant' });
    fija.addEventListener('wheel', e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { e.preventDefault(); correr(e.deltaX); } }, { passive: false });
    let ini = null, xa = 0, vel = 0, inercia = 0, lateral = false;
    fija.addEventListener('pointerdown', e => { cancelAnimationFrame(inercia); ini = e.pointerType === 'mouse' ? null : { x: e.clientX, y: e.clientY }; lateral = false; vel = 0; });
    fija.addEventListener('pointermove', e => {
      if (!ini) return;
      if (!lateral) {
        const dx = Math.abs(e.clientX - ini.x);
        if (dx < 8 || dx < Math.abs(e.clientY - ini.y)) return;
        lateral = true; xa = e.clientX;
      }
      vel = xa - e.clientX; xa = e.clientX; correr(vel);
    });
    fija.addEventListener('pointerup', () => {
      if (ini && lateral) (function rodar() { if (Math.abs(vel) < 1) return; correr(vel); vel *= .92; inercia = requestAnimationFrame(rodar); })();
      ini = null;
    });
    fija.addEventListener('pointercancel', () => ini = null);
  };

  // Cuadrícula por filas: se usa cuando el sistema pide menos movimiento
  const rejilla = (g, nombre, filas, todas) => {
    const minis = [];
    let n = 0;
    filas.forEach(fila => {
      const r = crea('div', 'fila'), figs = [];
      // Reparte el ancho según la proporción de cada foto para que la fila quede a la misma altura
      const ajustar = () => {
        const p = fila.map(o => o && o.w ? o.w / o.h : 1.5), suma = p.reduce((a, b) => a + b);
        figs.forEach((f, j) => f.style.flex = p[j] + ' 1 0%');
        r.style.maxWidth = `calc(92vh * ${suma} + ${16 * (fila.length - 1)}px)`;
        return p.map(x => Math.round(92 * x / suma));
      };
      const anchos = ajustar();
      fila.forEach((o, j) => {
        const i = n++, f = figura(o, nombre + ' ' + (i + 1), `(max-width:760px) 92vw, ${anchos[j]}vw`), mini = $('img', f);
        minis[i] = mini;
        if (o) {
          $('button', f).onclick = () => abrir(todas, minis, i);
          if (!o.w) mini.addEventListener('load', () => { o.w = mini.naturalWidth; o.h = mini.naturalHeight; ajustar(); });
        }
        figs.push(f); r.append(f); revelar(f);
      });
      ajustar();
      g.append(r);
    });
  };

  $$('[data-galeria]').forEach(g => {
    const nombre = g.dataset.galeria, datos = C.galerias[nombre] || [];
    const filas = (datos.length ? datos : [[null, null, null]]).map(x => [].concat(x).map(dato));
    (calma ? rejilla : cinta)(g, nombre, filas, filas.flat());
  });
  // Si se entra con #ancla, se vuelve a ubicar cuando las cintas ya tienen su altura
  if (location.hash) addEventListener('load', () => { const t = document.getElementById(location.hash.slice(1)); if (t) scrollTo({ top: destinoY(t), behavior: 'instant' }); });
})();
