// Die Liste zeigt die zugänglichen Namen der Schaltflächen.
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || 'Kopieren');
    document.querySelector('[data-names]').textContent = names.map((name) => `„${name}“`).join(', ');
  });
};

showNames();
