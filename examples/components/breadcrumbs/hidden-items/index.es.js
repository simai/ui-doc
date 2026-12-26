const result = document.querySelector('#breadcrumbs-hidden');

// Los puntos suspensivos indican qué niveles están ocultos. Después se expande la ruta.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `Niveles ocultos: ${hidden.join(', ')}`;
});
