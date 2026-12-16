// 선택기가 비활성 상태여도 현재 프로필은 계속 표시됩니다.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: '일반', shared: true, builtin: true},
      {id: 'mine', label: '내 프로필', shared: false},
    ];
  });
});
