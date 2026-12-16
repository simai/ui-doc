// La page calcule la proportion et son libellé. La jauge compare cette valeur à warning-at (80) et error-at (95) et choisit la couleur. Le curseur simule le remplissage du stockage.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('fr-FR', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent} %, ${gb(used)} Sortie de ${LIMIT} Go`;
  const help = left > 0 ? `${gb(used)} Sortie de ${LIMIT} Go · Libre. ${gb(left)} Go` : 'Espace épuisé : impossible d’enregistrer de nouveaux fichiers';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} Sortie de ${LIMIT} Go`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
