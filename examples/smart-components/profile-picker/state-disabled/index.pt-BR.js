// A página atua como anfitrião: o picker desabilitado continua exibindo seu perfil atual.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Normal', shared: true, builtin: true},
      {id: 'mine', label: 'Meu', shared: false},
    ];
  });
});
