const delivery = {kazan: 'tomorrow', moscow: 'in 2 days', ufa: 'in 3 days'};
const result = document.querySelector('#dropdown-change');

// The list says what was chosen: value, label and all selected values.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: delivery ${delivery[value]}` : 'No city selected';
});
