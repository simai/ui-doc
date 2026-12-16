const delivery = {kazan: 'demain', moscow: 'dans deux jours', ufa: 'dans trois jours'};
const result = document.querySelector('#dropdown-change');

// La liste fournit la valeur, le libellé et toutes les valeurs sélectionnées.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label} : livraison ${delivery[value]}` : 'Aucune ville sélectionnée';
});
