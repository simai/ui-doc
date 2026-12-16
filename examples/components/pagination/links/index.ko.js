// 예제는 프레임에 머물면서 페이지 번호를 누른 결과를 표시합니다.
// 실제 사이트에서 브라우저가 ?page=N으로 이동한 것과 같은 결과입니다.
// 끝에 도달한 화살표는 sf-pagination처럼 주소 없이 aria-disabled를 지정합니다.
document.querySelectorAll('.sf-pagination').forEach((pagination) => {
  if (pagination.dataset.exampleReady === 'true') return;
  pagination.dataset.exampleReady = 'true';
  const numbers = [...pagination.querySelectorAll('.sf-page-number[aria-label^="페이지"]')];
  const previous = pagination.querySelector('[rel="prev"]');
  const next = pagination.querySelector('[rel="next"]');
  const last = numbers.length;

  const point = (arrow, page, off) => {
    if (off) {
      arrow.removeAttribute('href');
      arrow.setAttribute('aria-disabled', 'true');
    } else {
      arrow.setAttribute('href', `?page=${page}`);
      arrow.removeAttribute('aria-disabled');
    }
  };

  const show = (page) => {
    numbers.forEach((link, index) => {
      const current = index + 1 === page;
      link.classList.toggle('selected', current);
      if (current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    point(previous, page - 1, page <= 1);
    point(next, page + 1, page >= last);
  };

  pagination.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    event.preventDefault();
    const page = Number(new URLSearchParams(link.getAttribute('href').slice(1)).get('page'));
    if (page >= 1 && page <= last) show(page);
  });
});
