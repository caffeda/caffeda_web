// Se ejecuta antes de pintar la página: decide qué entrada mostrar y si hay movimiento
(() => {
  const h = document.documentElement;
  const leer = k => { try { return sessionStorage.getItem(k); } catch { return null; } };
  const poner = (k, v) => { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch { /* sin almacenamiento */ } };
  // ?animaciones=si muestra todo el movimiento aunque el sistema lo tenga apagado (sirve para revisar)
  const pedido = location.search.match(/[?&]animaciones=(si|no)/);
  if (pedido) poner('cf-forzar', pedido[1] === 'si' ? '1' : '');
  const calma = leer('cf-forzar') !== '1' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  h.classList.add('js', calma ? 'calma' : 'mueve');
  const viene = leer('cf-viene');
  poner('cf-viene', '');
  const tipo = performance.getEntriesByType?.('navigation')[0]?.type;
  if (tipo === 'back_forward') return;
  // La intro con el logo sale al abrir o recargar el inicio; entre secciones, el telón
  if (!viene && 'inicio' in h.dataset && !location.hash) {
    h.classList.add('intro');
    history.scrollRestoration = 'manual';
  } else h.classList.add('llega');
  setTimeout(() => h.classList.remove('intro', 'llega'), 7000); // red de seguridad: el telón nunca se queda puesto
})();
