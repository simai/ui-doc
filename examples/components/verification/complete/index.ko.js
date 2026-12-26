const result = document.querySelector('#verification-complete-result');

// 컴포넌트는 코드 입력 완료를 알리고 페이지가 코드를 확인합니다.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `코드 ${value} 확인됨.`
    : `코드 ${value} 일치하지 않습니다. 메시지를 확인하세요.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
