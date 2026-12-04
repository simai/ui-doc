const word = (n) => n === 1 ? 'noche' : 'noches';
customElements.whenDefined('sf-input-date').then(() => {
  const checkIn = document.getElementById('check-in');
  const checkOut = document.getElementById('check-out');
  const nights = document.getElementById('nights');
  const count = () => {
    const a = checkIn.value, b = checkOut.value;
    if (!a || !b) { nights.textContent = ''; return; }
    const n = Math.round((new Date(b) - new Date(a)) / 864e5);
    nights.textContent = n > 0 ? `${n} ${word(n)}` : 'La salida debe ser posterior a la llegada';
  };
  checkIn.addEventListener('sf-input-date-change', () => {
    if (!checkIn.value) return;
    const next = new Date(checkIn.value); next.setDate(next.getDate() + 1);
    checkOut.setAttribute('min-date', next.toISOString().slice(0, 10));
    count();
  });
  checkOut.addEventListener('sf-input-date-change', count);
});
