const delivery = {kazan: 'morgen', moscow: 'durch 2 Tag', ufa: 'durch 3 Tag'};
const result = document.querySelector('#dropdown-change');

// Die Liste meldet Wert und Beschriftung der Auswahl sowie alle ausgewählten Werte.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: Lieferung ${delivery[value]}` : 'Stadt nicht ausgewählt';
});
