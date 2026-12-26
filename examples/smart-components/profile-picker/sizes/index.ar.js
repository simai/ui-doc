// تلعب الصفحة المضيف وترسل كل منتقي قائمة الملفات الشخصية نفسها.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'عادي', shared: true, builtin: true},
      {id: 'mine', label: 'ملفي الشخصي', shared: false},
    ];
  });
});
