// 페이지에서 모든 선택기에 같은 프로필 목록을 전달합니다.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: '일반', shared: true, builtin: true},
      {id: 'mine', label: '내 프로필', shared: false},
    ];
  });
});
