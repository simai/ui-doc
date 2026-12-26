const price = 1500;
const total = document.querySelector('#quantity-total');
const money = new Intl.NumberFormat('fr-FR', {style: 'currency', currency: 'RUB', currencyDisplay: 'code', maximumFractionDigits: 0});

const updateTotal = (value) => {
  total.textContent = money.format(Number(value) * price);
};

// Les boutons et la saisie au clavier déclenchent tous deux change sur le champ.
document.querySelector('input[name="places"]').addEventListener('change', (event) => {
  updateTotal(event.target.value);
});
