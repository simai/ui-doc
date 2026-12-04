// 项目预算以千元计，滑块用于筛选此列表。
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `共 ${budgets.length} 个项目，${count} 个符合条件`;
};

// 用户修改值时触发 change，调用 setValue 不会触发该事件。
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
