(async () => {
  // 숨겨진 요소는 표시할 때 로드하고, 화면에 나타난 뒤 데이터를 전달합니다.
  await customElements.whenDefined('sf-button');
  const fill = {
    bar: async () => {
      await customElements.whenDefined('sf-alert-bar');
      const bar = document.querySelector('#msg-bar');
      bar.items = [{id: 'disk', level: 'error', text: '디스크 사용률 98 %: 사이트에서 파일과 데이터베이스를 더 이상 저장할 수 없습니다.', source: '서버', action: {label: '공간 확보', href: '#disk'}}];
    },
    centre: async () => {
      await customElements.whenDefined('sf-list');
      document.querySelector('#msg-centre').items = [
        {id: 'n1', icon: 'cloud_done', text: '백업 복사본 shop.example.ru 준비가 되었습니다', supporting: '서버 · 03:10'},
        {id: 'n2', icon: 'person_add', text: '앤 코토바 에 추가 된 편집자', supporting: '사용자 · 10:42'},
        {id: 'n3', icon: 'warning', text: 'demo.example.ru 인증서가 6일 후 만료됩니다', supporting: '사이트 · 11:05'},
        {id: 'n4', icon: 'shopping_cart', text: '새 주문 № 48 215 대상 12,400 RUB', supporting: '상점 · 12:30'},
      ];
    },
  };
  // sf-button은 data 속성을 내부 버튼에 전달합니다. 위치 값은 내부 버튼에서 읽습니다.
  const what = document.querySelector('#what');
  const choose = (place) => {
    what.querySelectorAll('sf-button').forEach((host) => host.toggleAttribute('pressed', host.querySelector('button')?.dataset.place === place));
    document.querySelectorAll('[data-for]').forEach((part) => { part.hidden = part.dataset.for !== place; });
    fill[place]?.();
  };
  what.addEventListener('click', (event) => {
    const place = event.target.closest('button[data-place]')?.dataset.place;
    if (place) choose(place);
  });

  document.querySelector('#msg-bar').addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());

  document.querySelector('#msg-save').addEventListener('click', () => {
    SF.notify({status: 'success', title: '레코드를 저장했습니다', text: '«WEB 봄 판매 » 웹사이트에 게시.', action: {label: '취소', onSelect: () => {}}});
  });
  document.querySelector('#msg-offline').addEventListener('click', () => {
    SF.notify({status: 'error', title: '연결이 끊겨 저장하지 못했습니다', text: '입력한 내용은 양식에 남아 있습니다.', duration: 0, action: {label: '다시 시도', onSelect: () => {}}});
  });
  document.querySelector('[data-for="form"] sf-alert').addEventListener('sf-alert-action', () => {
    document.querySelector('#msg-slug input')?.focus();
  });
})();
