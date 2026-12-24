// Portada del inicio: la foto llena la pantalla y al bajar aparecen el nombre y los datos
(() => {
  const h = $('.portada'); if (!h) return;
  const cont = $('.fotos', h), frase = $('.frase', h);
  frase.textContent = C.frase || 'David Cárdenas';
  letras(frase);
  const P = C.hero, { segundos = 4, azar = true, siempre = [] } = P, alto = matchMedia('(max-aspect-ratio: 1/1)');
  const barajar = l => { l = [...l]; for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const estudio = P.estudio ? barajar(P.estudio.de).slice(0, P.estudio.cuantas) : [];
  const base = (P.fotos || []).length ? P.fotos : Object.keys(C.fotos), todas = [...base, ...estudio, ...siempre];
  let mazo = [], actual, ultima, siguiente, reloj, turno = 0, quieta = false, lista;
  window.portadaLista = new Promise(r => lista = r); // la intro espera a la primera foto
  // Verticales en celular y horizontales en computador, para no recortar de más
  const armar = () => {
    const m = base.filter(n => { const o = dato(n); return !o.w || (o.h > o.w) === alto.matches; });
    mazo = [...new Set([...(m.length ? m : base), ...estudio, ...siempre])];
    if (azar) mazo = barajar(mazo);
    if (mazo.length > 1 && mazo[0] === ultima) mazo.push(mazo.shift());
  };
  // Mueve el nombre a la derecha cuando la foto lo pide
  const texto = $('.datos', h);
  const ubicar = (n, ya) => {
    const der = !alto.matches && (P.textoDerecha || []).includes(n);
    if (der === h.classList.contains('der')) return;
    if (ya) return h.classList.toggle('der', der);
    texto.animate({ opacity: [1, 0] }, { duration: 260, fill: 'forwards' }).finished.then(a => {
      h.classList.toggle('der', der);
      a.cancel();
      texto.animate({ opacity: [0, 1] }, { duration: 420 });
    });
  };
  const crear = () => {
    if (!mazo.length) armar();
    const n = mazo.shift(), o = dato(n), i = foto(n, '', o.w ? `max(100vw, ${Math.round(100 * o.w / o.h)}vh)` : '100vw');
    i.loading = 'eager'; i.className = 'slide'; i.style.objectPosition = (alto.matches ? P.encuadreCelular : P.encuadre)?.[n] || '50% 15%'; i.dataset.n = ultima = n;
    return i;
  };
  const pasar = async () => {
    const t = ++turno;
    clearTimeout(reloj);
    if ((document.hidden || quieta) && actual) return; // se retoma al volver a la pestaña o al subir
    const nueva = siguiente || crear(); siguiente = null;
    try { await nueva.decode(); } catch { if (t === turno) reloj = setTimeout(pasar, 1000); return; }
    if (t !== turno) return;
    if (quieta && actual) { siguiente = nueva; return; }
    const vieja = actual;
    if (vieja) vieja.after(nueva); else { nueva.style.transition = 'none'; cont.prepend(nueva); }
    nueva.offsetWidth; // aplica el estado inicial antes de la transición
    nueva.classList.add('on');
    ubicar(nueva.dataset.n, !vieja);
    actual = nueva;
    lista();
    if (vieja) setTimeout(() => vieja.remove(), 1300);
    if (todas.length < 2) return;
    siguiente = crear(); // queda precargada
    reloj = setTimeout(pasar, segundos * 1000);
  };
  h.classList.add('arriba');
  if (scrollY < 10) H.classList.add('en-portada');
  const escena = Escenas.crear(h, p => {
    h.classList.toggle('arriba', p < .02);
    H.classList.toggle('en-portada', p < .04);
    h.classList.toggle('lista', p > .5);
    if (quieta === p > .03) return;
    quieta = p > .03; // al bajar, la foto se queda
    if (quieta) clearTimeout(reloj); else reloj = setTimeout(pasar, 1500);
  });
  // con teclado, se muestran los datos antes de enfocar los botones
  h.addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && escena.p < .55) scrollTo({ top: escena.inicio + escena.tramo * .66, behavior: 'smooth' }); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clearTimeout(reloj); reloj = setTimeout(pasar, segundos * 1000); } });
  alto.addEventListener('change', () => { mazo = []; siguiente = null; pasar(); });
  pasar();
})();
