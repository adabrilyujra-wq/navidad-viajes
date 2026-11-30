document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('grid');
  const orden = document.getElementById('orden');
  const original = Array.from(grid.children);

  // Ordena las tarjetas por precio con el selector
  orden.addEventListener('change', () => {
    let tarjetas = original.slice();
    if (orden.value) {
      tarjetas.sort((a, b) => {
        const dif = a.dataset.precio - b.dataset.precio;
        return orden.value === 'asc' ? dif : -dif;
      });
    }
    tarjetas.forEach(t => grid.appendChild(t));
  });
});