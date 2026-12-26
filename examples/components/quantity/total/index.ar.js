const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('ar', {style: 'currency', currency: 'RUB', currencyDisplay: 'code', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// يُطلق حقل الإدخال الحدث change عند استخدام الأزرار أو الكتابة.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
