// Presupuestos de los proyectos en miles de rublos. El control deslizante filtra esta lista.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `Proyectos que coinciden: ${count} de ${budgets.length}`;
};

// El evento change se emite cuando la persona cambia el valor. setValue no lo emite.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
