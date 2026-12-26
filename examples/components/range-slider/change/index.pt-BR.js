// Orçamentos dos projetos, em milhares de reais. O controle filtra esta lista.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `Projetos compatíveis: ${count} de ${budgets.length}`;
};

// A interação da pessoa dispara change. O método setValue não dispara esse evento.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
