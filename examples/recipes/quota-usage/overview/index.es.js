// La página calcula el uso y su descripción. La barra compara el valor
// con los umbrales (warning-at 80 y error-at 95) y aplica el color.
// El control deslizante simula la ocupación del almacenamiento.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('es-ES', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent} %, ${gb(used)} de ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} de ${LIMIT} GB · disponible ${gb(left)} GB` : 'Sin espacio: los archivos nuevos no se guardarán';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} de ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
