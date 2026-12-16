// 页面充当宿主。选择器被禁用时仍会显示当前配置方案。
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: '默认', shared: true, builtin: true},
      {id: 'mine', label: '我的方案', shared: false},
    ];
  });
});
