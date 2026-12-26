// —  يسرد ما يقرأه قارئ الشاشة لكل زر.
const showNames = async () => {
  await customElements.whenDefined('sf-button-copy');
  requestAnimationFrame(() => {
    const names = [...document.querySelectorAll('sf-button-copy')].map((host) => host.querySelector('button')?.getAttribute('aria-label') || host.getAttribute('label') || 'نسخ');
    document.querySelector('[data-names]').textContent = names.map((name) => `«${name}»`).join(', ');
  });
};

showNames();
