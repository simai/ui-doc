// Budget dei progetti in migliaia di euro. Il cursore filtra questo elenco.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `Progetti corrispondenti: ${count} di ${budgets.length}`;
};

// Il componente emette change quando l’utente imposta il valore. setValue non genera questo evento.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
