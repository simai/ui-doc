const NAMES = ['이바노프 A.', '로마스카 로마스카’', '피터는.', '시드니 K.', 'IP 흰색', 'M. 쿠즈네초바.'];
const rows = (from, n) => Array.from({length: n}, (_, i) => {
  const k = from + i;
  return {id: 'o' + k, text: `주문 № ${10230 + k} · ${NAMES[k % NAMES.length]}`, supporting: `${(1200 + (k * 37) % 9000).toLocaleString('ko-KR')} ₽ · ${k % 3 ? '지불한' : '지불을 기다리고 있습니다.'}`, icon: 'receipt_long'};
});
Promise.all(['sf-list', 'sf-pagination', 'sf-button', 'sf-segmented'].map((t) => customElements.whenDefined(t))).then(() => {
  const $ = (id) => document.getElementById(id);
  const list = $('orders'), pages = $('orders-pages'), range = $('orders-range'), size = $('orders-size'), foot = $('orders-foot'), scope = $('bottom-scope');
  const total = 340;
  let kind = 'field', per = 20, page = 1, shown = 20;
  const draw = () => {
    if (kind === 'more') { list.items = rows(0, 5); return; }
    const from = (page - 1) * per;
    list.items = rows(from, 5);
    range.textContent = `${from + 1}–${Math.min(from + per, total)} / ${total}`;
  };
  $('bottom-kind').addEventListener('change', (event) => {
    kind = event.detail.value; page = 1; shown = 20;
    const admin = kind === 'field';
    scope.toggleAttribute('data-sf-density', admin);
    if (admin) scope.setAttribute('data-sf-density', 'compact');
    pages.setAttribute('appearance', kind);
    pages.setAttribute('size', admin ? '1/2' : '1');
    pages.setAttribute('current', '1');
    pages.setAttribute('total', kind === 'numbers' ? '1240' : String(total));
    size.hidden = !admin; range.hidden = !admin;
    foot.classList.toggle('is-center', !admin);
    draw();
  });
  pages.addEventListener('sf-pagination-change', (event) => { page = event.detail.current; pages.setAttribute('current', String(page)); draw(); });
  pages.addEventListener('sf-pagination-load-more', () => {
    pages.setAttribute('show-more-busy', '');
    setTimeout(() => { pages.removeAttribute('show-more-busy'); shown = Math.min(total, shown + per); pages.setAttribute('current', String(Math.ceil(shown / per))); }, 700);
  });
  size.addEventListener('sf-button-select', (event) => {
    const id = event.detail?.id; if (!id) return;
    per = Number(id); page = 1;
    size.setAttribute('text', '은행 앱의 ' + id);
    pages.setAttribute('page-size', id); pages.setAttribute('current', '1');
    draw();
  });
  draw();
});
