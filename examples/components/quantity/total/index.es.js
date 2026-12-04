const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('es-ES', {style: 'currency', currency: 'RUB', currencyDisplay: 'code', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// Tanto los botones como la entrada manual emiten el evento change en el campo.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
