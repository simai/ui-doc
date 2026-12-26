// A página atua como anfitrião e entrega para cada um dos selecionadores a mesma lista de perfis.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Normal', shared: true, builtin: true},
      {id: 'mine', label: 'Meu', shared: false},
    ];
  });
});
