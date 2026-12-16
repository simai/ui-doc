(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: '디자인 선택', supporting: '완료', icon: 'check_circle'},
    {id: 'logo', text: '로고 추가', supporting: '완료', icon: 'check_circle'},
    {id: 'page', text: '첫 페이지 만들기', supporting: '완료', icon: 'check_circle'},
    {id: 'domain', text: '도메인 사이트에 연결하기', supporting: '5 분', icon: 'radio_button_unchecked'},
    {id: 'team', text: '동료 초대', supporting: '1 분', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
