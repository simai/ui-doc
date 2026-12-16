const delivery = {kazan: 'amanhã', moscow: 'em 2 dias', ufa: 'em 3 dias'};
const result = document.querySelector('#dropdown-change');

// A lista informa a opção escolhida: valor, rótulo e todos os valores selecionados.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: entrega ${delivery[value]}` : 'Nenhuma cidade selecionada';
});
