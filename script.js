document.getElementById('anio').textContent = new Date().getFullYear();
const visor = document.getElementById('visor');
if (visor) {
  const vimg = document.getElementById('visor-img');
  document.querySelectorAll('.foto').forEach(b => b.addEventListener('click', () => {
    vimg.src = b.dataset.full; vimg.alt = b.querySelector('img').alt; visor.showModal();
  }));
  document.getElementById('cerrar').addEventListener('click', () => visor.close());
  visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
}
