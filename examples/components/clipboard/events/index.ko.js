const result = document.querySelector('#clipboard-events-result');

// 버튼은 결과를 알리고 다음 동작은 페이지가 결정합니다.
document.addEventListener('sf:copy-success', (event) => {
  result.textContent = `복사됨: ${event.detail.text}`;
});
document.addEventListener('sf:copy-error', (event) => {
  result.textContent = `복사 실패, 오류 코드: ${event.detail.code}`;
});
