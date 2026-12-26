// Le curseur filtre cette liste de budgets exprimés en milliers de roubles.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `Projets correspondants : ${count} sur ${budgets.length}`;
};

// Le composant émet change lorsque l’utilisateur fixe la valeur. setValue ne l’émet pas.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
