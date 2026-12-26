const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('de-DE', {style: 'currency', currency: 'EUR', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// Sowohl die Schaltflächen als auch die Texteingabe lösen change am Eingabefeld aus.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
