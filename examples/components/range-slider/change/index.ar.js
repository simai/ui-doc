// ميزانيات المشاريع بآلاف الروبلات. يرشّح شريط التمرير هذه القائمة.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `المشاريع المطابقة: ${count} من ${budgets.length}`;
};

// يُطلق change عندما يحدّد المستخدم القيمة. لا يطلق setValue هذا الحدث.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
