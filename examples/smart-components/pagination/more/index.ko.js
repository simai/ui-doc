// 누를 때마다 데이터를 한 묶음씩 추가합니다. 페이지가 데이터를 로드하고 요소는 묶음 수를 셉니다.
document.querySelectorAll('[data-pagination-more-demo]').forEach((pagination) => {
  pagination.addEventListener('sf-pagination-load-more', () => {
    pagination.setAttribute('show-more-busy', '');
    setTimeout(() => pagination.removeAttribute('show-more-busy'), 600);
  });
});
