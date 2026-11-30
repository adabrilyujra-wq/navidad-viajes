document.addEventListener('DOMContentLoaded', () => {
  // Formulario de contacto
  const form = document.getElementById('formContacto');
  if (!form) return;

  const reglas = {
    nombre: v => v.trim().length >= 3 || 'Escribe tu nombre completo (mínimo 3 letras).',
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Escribe un correo válido, por ejemplo nombre@correo.com.',
    telefono: v => /^[0-9+\s-]{7,15}$/.test(v.trim()) || 'Escribe un teléfono de 7 a 15 dígitos.',
    destino: v => v !== '' || 'Elige un destino.',
    mensaje: v => v.trim().length >= 10 || 'Cuéntanos tu viaje en al menos 10 caracteres.'
  };

  function validar(campo) {
    const input = form.elements[campo];
    const resultado = reglas[campo](input.value);
    const caja = input.closest('.campo');
    caja.classList.toggle('error', resultado !== true);
    caja.querySelector('.msg-error').textContent = resultado === true ? '' : resultado;
    return resultado === true;
  }

  Object.keys(reglas).forEach(c => {
    form.elements[c].addEventListener('blur', () => validar(c));
    form.elements[c].addEventListener('input', () => {
      if (form.elements[c].closest('.campo').classList.contains('error')) validar(c);
    });
  });

  // Rellena el destino si llega desde un botón Reservar
  const destino = new URLSearchParams(location.search).get('destino');
  if (destino) form.elements.destino.value = destino;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const exito = document.getElementById('exito');
    exito.classList.remove('visible');
    const todoOk = Object.keys(reglas).map(validar).every(Boolean);
    if (!todoOk) return;
    exito.textContent = `¡Gracias, ${form.elements.nombre.value.trim()}! Recibimos tu solicitud para ${form.elements.destino.value} y te escribiremos pronto.`;
    exito.classList.add('visible');
    form.reset();
  });
});