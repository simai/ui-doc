// Cada prensa añade una porción; la página la carga y el elemento cuenta las porciones.
document.querySelectorAll('[data-pagination-more-demo]').forEach((pagination) => {
  pagination.addEventListener('sf-pagination-load-more', () => {
    pagination.setAttribute('show-more-busy', '');
    setTimeout(() => pagination.removeAttribute('show-more-busy'), 600);
  });
});
