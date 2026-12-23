(() => {
  const h = $('.hero'); if (!h) return;
  $('.frase').textContent = C.frase || 'David Cárdenas';
  const H = C.hero, { segundos = 4, azar = true, siempre = [] } = H, alto = matchMedia('(max-aspect-ratio: 1/1)');
  const barajar = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const estudio = H.estudio ? barajar(H.estudio.de).slice(0, H.estudio.cuantas) : [];
  const base = (H.fotos || []).length ? H.fotos : Object.keys(C.fotos), todas = [...base, ...estudio, ...siempre];
  let mazo = [], actual, ultima, siguiente, reloj, turno = 0;
  // Verticales en celular y horizontales en computador, para no recortar de más
  const armar = () => {
    const m = base.filter(n => { const o = dato(n); return !o.w || (o.h > o.w) === alto.matches; });
    mazo = [...new Set([...(m.length ? m : base), ...estudio, ...siempre])];
    if (azar) mazo = barajar(mazo);
    if (mazo.length > 1 && mazo[0] === ultima) mazo.push(mazo.shift());
  };
  // Mueve el nombre a la derecha cuando la foto lo pide
  const texto = [$('.frase', h), $('.botones', h)];
  const ubicar = (n, ya) => {
    const der = !alto.matches && (H.textoDerecha || []).includes(n);
    if (der === h.classList.contains('der')) return;
    if (ya) return h.classList.toggle('der', der);
    Promise.all(texto.map(t => t.animate({ opacity: [1, 0] }, { duration: 260, fill: 'forwards' }).finished)).then(() => {
      h.classList.toggle('der', der);
      texto.forEach(t => { t.getAnimations().forEach(a => a.cancel()); t.animate({ opacity: [0, 1] }, { duration: 420 }); });
    });
  };
  const crear = () => {
    if (!mazo.length) armar();
    const n = mazo.shift(), o = dato(n), i = foto(n, '', o.w ? `max(100vw, ${Math.round(100 * o.w / o.h)}vh)` : '100vw');
    i.loading = 'eager'; i.className = 'slide'; i.style.objectPosition = (alto.matches ? H.encuadreCelular : H.encuadre)?.[n] || '50% 15%'; i.dataset.n = ultima = n;
    return i;
  };
  const pasar = async () => {
    const t = ++turno;
    clearTimeout(reloj);
    if (document.hidden && actual) return; // se retoma al volver a la pestaña
    const nueva = siguiente || crear(); siguiente = null;
    try { await nueva.decode(); } catch { if (t === turno) reloj = setTimeout(pasar, 1000); return; }
    if (t !== turno) return;
    const vieja = actual;
    if (vieja) vieja.after(nueva); else h.prepend(nueva);
    nueva.offsetWidth; // aplica el estado inicial antes de la transición
    nueva.classList.add('on');
    ubicar(nueva.dataset.n, !vieja);
    actual = nueva;
    if (vieja) setTimeout(() => vieja.remove(), 1300);
    if (todas.length < 2) return;
    siguiente = crear(); // queda precargada
    reloj = setTimeout(pasar, segundos * 1000);
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clearTimeout(reloj); reloj = setTimeout(pasar, segundos * 1000); } });
  alto.addEventListener('change', () => { mazo = []; siguiente = null; pasar(); });
  pasar();
})();
