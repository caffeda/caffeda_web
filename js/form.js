(() => {
  const f = $('#cotizacion'); if (!f) return;
  const usar = C.formulario.activo && C.correo, b = $('button', f);
  if (usar) {
    f.action = 'https://formsubmit.co/' + (C.formulario.alias || C.correo);
    f.elements._subject.value = C.formulario.asunto;
    f.elements._next.value = new URL('gracias.html', location.href).href;
  }
  f.onsubmit = e => {
    e.preventDefault();
    if (usar) { b.textContent = 'Enviando…'; b.disabled = true; return telon('Enviando', () => f.submit()); }
    // alternativa: abre el correo del visitante, sin simular envío
    const texto = [...new FormData(f)].filter(([n]) => n[0] !== '_').map(([n, v]) => n + ': ' + v).join('\n');
    location.href = `mailto:${C.correo}?subject=Solicitud de cobertura&body=${encodeURIComponent(texto)}`;
  };
  addEventListener('pageshow', () => { b.disabled = false; b.textContent = 'Enviar consulta'; });
})();
