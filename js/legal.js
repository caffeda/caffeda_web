(() => {
  const ind = $('.indice'), lista = $('nav', ind), enlaces = $$('a', ind), chico = matchMedia('(max-width:960px)');
  const abrir = () => ind.open = !chico.matches; // en celular el índice arranca cerrado
  abrir(); chico.addEventListener('change', abrir);
  const titulos = enlaces.map(a => document.getElementById(a.hash.slice(1)));
  let actual;
  const marcar = () => {
    let k = titulos.findLastIndex(t => t.getBoundingClientRect().top < 140);
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) k = titulos.length - 1;
    const a = enlaces[Math.max(k, 0)];
    if (a === actual) return;
    if (actual) actual.removeAttribute('aria-current');
    actual = a; a.setAttribute('aria-current', 'true');
    if (!chico.matches) lista.scrollTop = a.offsetTop - lista.clientHeight / 2;
  };
  addEventListener('scroll', marcar, { passive: true }); marcar();
  lista.addEventListener('click', e => { if (chico.matches && e.target.closest('a')) ind.open = false; });
})();
