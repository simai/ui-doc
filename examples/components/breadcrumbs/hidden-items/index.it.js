const result = document.querySelector('#breadcrumbs-hidden');

// I puntini indicano quali livelli sono nascosti; il percorso viene quindi espanso.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `Livelli nascosti: ${hidden.join(', ')}`;
});
