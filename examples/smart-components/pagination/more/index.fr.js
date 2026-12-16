// Chaque clic ajoute un lot. La page le charge et le composant compte les lots.
document.querySelectorAll('[data-pagination-more-demo]').forEach((pagination) => {
  pagination.addEventListener('sf-pagination-load-more', () => {
    pagination.setAttribute('show-more-busy', '');
    setTimeout(() => pagination.removeAttribute('show-more-busy'), 600);
  });
});
