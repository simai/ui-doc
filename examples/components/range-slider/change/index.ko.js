// 슬라이더가 필터링할 프로젝트 예산입니다. 단위는 천 루블입니다.
const budgets = [8, 15, 22, 30, 35, 41, 48, 52, 57, 64, 75, 90];
const result = document.querySelector('#range-slider-result');

const applyFilter = ([from, to]) => {
  const count = budgets.filter((budget) => budget >= from && budget <= to).length;
  result.textContent = `조건에 맞는 프로젝트 수: ${count} 중 ${budgets.length}`;
};

// 사용자가 값을 설정하면 change가 발생합니다. setValue는 발생시키지 않습니다.
document.querySelector('#range-slider-budget').addEventListener('change', (event) => {
  applyFilter(event.detail.value);
});
