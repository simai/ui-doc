// Projektbudgets in Tausend Euro. Der Schieberegler filtert diese Liste.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `Passende Projekte: ${count} von ${budgets.length}`;
};

// Die Benutzereingabe löst change aus. Ein Aufruf von setValue löst es nicht aus.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
