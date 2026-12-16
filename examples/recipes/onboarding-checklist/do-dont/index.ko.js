(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('[data-demo="do"]').setItems({items: [
    {id: 'theme', text: '디자인 선택', supporting: '완료', icon: 'check_circle'},
    {id: 'logo', text: '로고 추가', supporting: '2 분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분분', icon: 'radio_button_unchecked'},
    {id: 'domain', text: '도메인 연결', supporting: '5 분', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
