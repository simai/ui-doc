const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('ko-KR', {style: 'currency', currency: 'RUB', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// 버튼과 키보드 입력 모두 입력 요소에서 change 이벤트로 끝납니다.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
