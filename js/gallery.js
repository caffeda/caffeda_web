(() => {
  // ---------- Visor de fotos ----------
  const d = crea('dialog', 'visor');
  d.setAttribute('aria-label', 'Foto ampliada');
  d.innerHTML = '<i class="sombra"></i><button class="x" type="button" aria-label="Cerrar">×</button><button class="prev" type="button" aria-label="Anterior">‹</button><img alt="" draggable="false"><p class="leyenda"><span class="titulo"></span><span class="cuenta"></span></p><button class="next" type="button" aria-label="Siguiente">›</button>';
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
    $('.sombra', d).animate({ opacity: [0, 1] }, { duration: 320 });
    const t = hacia(minis[i]);
    img.animate(t ? [{ transformOrigin: '0 0', transform: t }, { transformOrigin: '0 0', transform: 'none' }] : { opacity: [0, 1], scale: [.92, 1] }, { duration: 460, easing: SUAVE });
  }
  async function cerrar() {
    if (cerrando || !d.open) return;
    cerrando = true;
    if (k !== inicial) alCerrar?.(k); // la galería queda en la última foto vista
    if (!calma) {
      const t = hacia(minis[k]);
      $('.sombra', d).animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' });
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

  // Cada proyecto es una tira de fotos grandes que se desliza de lado: con el dedo, el trackpad,
  // arrastrando con el mouse o con las flechas. El scroll vertical no las mueve: sigue al siguiente proyecto.
  const tira = (g, nombre, todas) => {
    const s = crea('section', 'proyecto'), carrusel = crea('div', 'carrusel'), cinta = crea('div', 'tira');
    const tit = g.previousElementSibling?.matches('header.tit') ? g.previousElementSibling : null;
    const titulo = g.dataset.rotulo || tit?.querySelector('h2')?.textContent || nombre;
    s.setAttribute('aria-label', titulo);
    cinta.setAttribute('role', 'group');
    cinta.setAttribute('aria-label', 'Fotos de ' + titulo + ', se desliza de lado');
    cinta.tabIndex = 0;
    if (tit) { s.id = tit.id; tit.removeAttribute('id'); s.append(tit); }
    else s.classList.add('sin-titulo');
    if (todas.some(o => o?.titulo)) s.classList.add('con-pies');

    const tomas = [], minis = [];
    const toma = o => {
      const i = tomas.length, ar = o?.w ? o.w / o.h : 1.5;
      const f = figura(o, nombre + ' ' + (i + 1), `(max-aspect-ratio: 1/1) 92vw, min(92vw, ${Math.round(ar * 84)}vh)`);
      const mini = $('img', f);
      f.className = 'toma';
      f.style.setProperty('--ar', ar);
      f.style.setProperty('--n', Math.min(i, 3));
      if (o) {
        mini.draggable = false;
        $('button', f).onclick = () => abrir(todas, minis, i, irA);
        if (!o.w) mini.addEventListener('load', () => { o.w = mini.naturalWidth; o.h = mini.naturalHeight; f.style.setProperty('--ar', o.w / o.h); });
      }
      tomas.push(f);
      minis.push(mini);
      return f;
    };
    // En celular, dos horizontales seguidas se ven una encima de otra para llenar la pantalla
    const apaisada = o => o?.w && o.w / o.h > 1.2;
    for (let i = 0; i < todas.length; i++) {
      if (apaisada(todas[i]) && apaisada(todas[i + 1])) {
        const par = crea('div', 'par');
        par.append(toma(todas[i]), toma(todas[++i]));
        cinta.append(par);
      } else cinta.append(toma(todas[i]));
    }

    const flecha = (clase, signo, texto) => {
      const b = crea('button', 'flecha ' + clase, signo);
      b.type = 'button';
      b.setAttribute('aria-label', texto);
      return b;
    };
    const ant = flecha('ant', '‹', 'Fotos anteriores'), sig = flecha('sig', '›', 'Fotos siguientes');
    carrusel.append(cinta, ant, sig);
    s.append(carrusel);
    g.replaceWith(s);
    // así cada proyecto cabe entero en la pantalla, con el título que tenga
    if (tit) new ResizeObserver(() => s.style.setProperty('--tit', tit.offsetHeight + 'px')).observe(tit);

    const suave = () => calma ? 'instant' : 'smooth';
    const margen = () => parseFloat(getComputedStyle(cinta).paddingLeft);
    const paradas = () => tomas.map(t => t.offsetLeft - margen());
    const irA = i => cinta.scrollTo({ left: tomas[i].offsetLeft - margen(), behavior: 'instant' });
    const mover = dir => {
      const x = cinta.scrollLeft, p = paradas();
      const meta = dir > 0 ? p.find(v => v > x + 10) : p.reverse().find(v => v < x - 10);
      cinta.scrollTo({ left: meta ?? (dir > 0 ? cinta.scrollWidth : 0), behavior: suave() });
    };
    ant.onclick = () => mover(-1);
    sig.onclick = () => mover(1);
    cinta.addEventListener('keydown', e => { // con el teclado, cada flecha pasa una foto
      const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (dir) { e.preventDefault(); mover(dir); }
    });
    const extremos = () => {
      ant.classList.toggle('fin', cinta.scrollLeft < 10);
      sig.classList.toggle('fin', cinta.scrollLeft > cinta.scrollWidth - cinta.clientWidth - 10);
    };
    cinta.addEventListener('scroll', extremos, { passive: true });
    new ResizeObserver(extremos).observe(cinta);

    // Arrastrar con el mouse (con el dedo y el trackpad ya lo hace el navegador)
    let agarre = null, arrastro = false, espera = 0;
    cinta.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button) return;
      clearTimeout(espera);
      agarre = { x: e.clientX, izq: cinta.scrollLeft, antes: e.clientX, v: 0 };
      arrastro = false;
    });
    addEventListener('pointermove', e => {
      if (!agarre) return;
      if (!arrastro && Math.abs(e.clientX - agarre.x) < 6) return;
      arrastro = true;
      cinta.classList.add('arrastrando');
      agarre.v = e.clientX - agarre.antes;
      agarre.antes = e.clientX;
      cinta.scrollLeft = agarre.izq - (e.clientX - agarre.x);
    }, { passive: true });
    addEventListener('pointerup', () => {
      if (!agarre) return;
      const meta = cinta.scrollLeft - agarre.v * 14; // conserva el impulso
      agarre = null;
      if (!arrastro) return;
      const cerca = paradas().reduce((a, b) => Math.abs(b - meta) < Math.abs(a - meta) ? b : a);
      cinta.scrollTo({ left: cerca, behavior: suave() });
      espera = setTimeout(() => { cinta.classList.remove('arrastrando'); arrastro = false; }, 600);
    });
    // soltar después de arrastrar no debe abrir la foto
    cinta.addEventListener('click', e => { if (arrastro) { e.preventDefault(); e.stopPropagation(); arrastro = false; } }, true);
    cinta.addEventListener('dragstart', e => e.preventDefault());

    // al acercarse, se cargan todas para que no aparezcan de golpe; al llegar, entran una tras otra
    new IntersectionObserver((es, obs) => { if (es.some(e => e.isIntersecting)) { minis.forEach(i => i.loading = 'eager'); obs.disconnect(); } }, { rootMargin: '150% 0px' }).observe(s);
    revelar(s, 'rv-tira');
  };

  $$('[data-galeria]').forEach(g => {
    const nombre = g.dataset.galeria, datos = C.galerias[nombre] || [];
    tira(g, nombre, (datos.length ? datos : [null, null, null]).flat().map(dato));
  });
  // Si se entra con #ancla, se vuelve a ubicar cuando las galerías ya tienen su altura
  if (location.hash) addEventListener('load', () => { const t = document.getElementById(location.hash.slice(1)); if (t) scrollTo({ top: destinoY(t), behavior: 'instant' }); });
})();
