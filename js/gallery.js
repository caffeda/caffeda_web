(() => {
  const d = document.createElement('dialog');
  d.setAttribute('aria-label', 'Foto ampliada');
  d.innerHTML = '<button class="x" aria-label="Cerrar">×</button><button class="prev" aria-label="Anterior">‹</button><img alt=""><p></p><button class="next" aria-label="Siguiente">›</button>';
  document.body.append(d);
  let lista = [], k = 0;
  const ver = n => { k = (n + lista.length) % lista.length; const i = $('img', d); i.src = lista[k].src; i.alt = lista[k].alt || ''; $('p', d).textContent = lista[k].titulo || ''; };
  $$('[data-galeria]').forEach(g => {
    const nombre = g.dataset.galeria, datos = C.galerias[nombre] || [];
    const filas = (datos.length ? datos : [[null, null, null]]).map(x => [].concat(x).map(dato)), todas = filas.flat();
    let n = 0;
    filas.forEach(fila => {
      const r = document.createElement('div'), figs = [];
      r.className = 'fila';
      // Reparte el ancho según la proporción de cada foto para que la fila quede a la misma altura
      const ajustar = () => {
        const p = fila.map(o => o && o.w ? o.w / o.h : 1.5), suma = p.reduce((a, b) => a + b);
        figs.forEach((f, j) => f.style.flex = p[j] + ' 1 0%');
        r.style.maxWidth = `calc(92vh * ${suma} + ${16 * (fila.length - 1)}px)`;
        return p.map(x => Math.round(92 * x / suma));
      };
      const anchos = ajustar();
      fila.forEach((o, j) => {
        const i = n++, f = document.createElement('figure'), img = foto(o, nombre + ' ' + (i + 1), `(max-width:760px) 92vw, ${anchos[j]}vw`);
        if (o) {
          const b = document.createElement('button');
          b.setAttribute('aria-label', 'Ampliar: ' + (o.titulo ? o.titulo + '. ' : '') + img.alt);
          b.onclick = () => { lista = todas; ver(i); d.showModal(); };
          b.append(img); f.append(b);
          if (o.titulo) f.append(Object.assign(document.createElement('figcaption'), { textContent: o.titulo }));
          if (!o.w) img.addEventListener('load', () => { o.w = img.naturalWidth; o.h = img.naturalHeight; ajustar(); });
        } else f.append(img);
        figs.push(f); r.append(f); revelar(f);
      });
      ajustar();
      g.append(r);
    });
  });
  d.onclick = e => {
    if (e.target === d || e.target.matches('.x')) d.close();
    else if (e.target.matches('.prev')) ver(k - 1);
    else if (e.target.matches('.next')) ver(k + 1);
  };
  d.onkeydown = e => { if (e.key === 'ArrowLeft') ver(k - 1); if (e.key === 'ArrowRight') ver(k + 1); };
})();
