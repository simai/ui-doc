document.querySelector('#many').addEventListener('click', () => {
  ['편지가 보내진', '편지가 보내진', '연락처 추가', '파일이 충전', '템플릿이 보존']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
