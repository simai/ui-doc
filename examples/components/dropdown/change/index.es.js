const delivery = {kazan: 'mañana', moscow: 'dentro de 2 días', ufa: 'dentro de 3 días'};
const result = document.querySelector('#dropdown-change');

// La lista indica el valor elegido, su etiqueta y el conjunto de valores seleccionados.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: entrega ${delivery[value]}` : 'Ninguna ciudad seleccionada';
});
