// The page counts the share and the words; the bar compares it with its
// thresholds (warning-at 80, error-at 95) and takes the colour itself. The
// slider only plays the storage filling up.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('en-US', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent}%, ${gb(used)} of ${LIMIT} GB`;
  const help = left > 0 ? `${gb(used)} of ${LIMIT} GB · ${gb(left)} GB free` : 'Storage is full. New files can’t be saved.';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} of ${LIMIT} GB`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
