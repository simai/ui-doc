const result = document.querySelector('#breadcrumbs-hidden');

// As reticências indicam os níveis ocultos. Em seguida, o caminho se expande.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `Níveis ocultos: ${hidden.join(', ')}`;
});
