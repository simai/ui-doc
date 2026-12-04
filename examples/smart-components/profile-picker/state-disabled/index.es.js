// La página reproduce el host: el selector desactivado todavía muestra su perfil actual.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Normal', shared: true, builtin: true},
      {id: 'mine', label: 'Mi', shared: false},
    ];
  });
});
