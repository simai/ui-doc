// Anche quando è disabilitato, il selettore mostra il profilo corrente.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Standard', shared: true, builtin: true},
      {id: 'mine', label: 'Personale', shared: false},
    ];
  });
});
