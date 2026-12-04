const result = document.querySelector('#breadcrumbs-hidden');

// Les points de suspension indiquent quels niveaux sont masqués, puis le chemin se déplie.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `Niveaux masqués : ${hidden.join(', ')}`;
});
