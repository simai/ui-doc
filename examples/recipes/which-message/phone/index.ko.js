(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: '디스크 사용률 98 %: 사이트에서 파일과 데이터베이스를 더 이상 저장할 수 없습니다.', source: '서버', action: {label: '공간 확보', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
