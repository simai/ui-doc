// La pagina calcola la percentuale e il testo. La barra sceglie il colore confrontando il valore con
// warning-at (80) ed error-at (95). Il cursore simula il riempimento dello spazio.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('it-IT', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent}%, ${gb(used)} di ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} di ${LIMIT} GB · ${gb(left)} GB gratis` : 'Lo spazio di archiviazione è pieno. I nuovi file non possono essere salvati.';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} di ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
