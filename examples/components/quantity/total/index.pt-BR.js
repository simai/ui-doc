const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// Tanto os botões quanto a digitação disparam change no campo.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
