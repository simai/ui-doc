// La lista muestra el nombre que anuncia el lector de pantalla para cada botón.
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || 'Copiar');
    document.querySelector('[data-names]').textContent = names.map((name) => `“${name}”`).join(', ');
  });
};

showNames();
