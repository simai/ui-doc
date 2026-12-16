// La página reproduce el host y da a cada selector la misma lista de perfiles.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Normal', shared: true, builtin: true},
      {id: 'mine', label: 'Mi', shared: false},
    ];
  });
});
