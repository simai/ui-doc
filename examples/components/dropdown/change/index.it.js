const delivery = {kazan: 'domani', moscow: 'fra 2 giorni', ufa: 'fra 3 giorni'};
const result = document.querySelector('#dropdown-change');

// L’elenco comunica il valore, l’etichetta e tutti i valori selezionati.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: consegna ${delivery[value]}` : 'Nessuna città selezionata';
});
