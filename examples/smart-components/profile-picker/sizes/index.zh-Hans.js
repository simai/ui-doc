// 页面充当宿主，向各个选择器提供相同的配置方案列表。
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: '默认', shared: true, builtin: true},
      {id: 'mine', label: '我的方案', shared: false},
    ];
  });
});
