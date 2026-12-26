const delivery = {kazan: '내일', moscow: '소요 기간 2 일', ufa: '소요 기간 3 일'};
const result = document.querySelector('#dropdown-change');

// 선택된 항목의 값과 레이블, 전체 선택값을 확인합니다.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: 배송 ${delivery[value]}` : '선택한 도시 없음';
});
