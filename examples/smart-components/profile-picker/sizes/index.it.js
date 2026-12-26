// La pagina passa a ciascun selettore lo stesso elenco di profili.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Standard', shared: true, builtin: true},
      {id: 'mine', label: 'Personale', shared: false},
    ];
  });
});
