// ページはホストを担当し、すべてのピッカーに同じプロフィールリストを提供します。
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: '通常', shared: true, builtin: true},
      {id: 'mine', label: '私の', shared: false},
    ];
  });
});
