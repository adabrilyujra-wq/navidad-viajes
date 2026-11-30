document.addEventListener('DOMContentLoaded', () => {
  // Menú móvil
  const burger = document.getElementById('burger');
  const menu = document.getElementById('menu');
  if (burger) {
    burger.addEventListener('click', () => {
      const abierto = menu.classList.toggle('abierto');
      burger.setAttribute('aria-expanded', abierto);
    });
  }

  // Nieve en el hero (solo en index)
  const hero = document.querySelector('.hero');
  if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 40; i++) {
      const copo = document.createElement('span');
      copo.className = 'copo';
      copo.textContent = '❄';
      copo.style.left = Math.random() * 100 + '%';
      copo.style.fontSize = 10 + Math.random() * 18 + 'px';
      copo.style.animationDuration = 8 + Math.random() * 10 + 's';
      copo.style.animationDelay = -Math.random() * 12 + 's';
      hero.appendChild(copo);
    }
  }
});