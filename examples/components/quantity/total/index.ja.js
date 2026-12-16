const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('ja-JP', {style: 'currency', currency: 'JPY', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// ボタン操作でも直接入力でも、入力欄の change を受けて合計額を更新します。
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
