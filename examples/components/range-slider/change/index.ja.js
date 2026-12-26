// プロジェクトごとの予算（千円）。この一覧をスライダーで絞り込みます。
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `条件に合うプロジェクト：${budgets.length} 件中 ${count} 件`;
};

// 利用者が値を確定すると change が発生します。setValue では発生しません。
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
