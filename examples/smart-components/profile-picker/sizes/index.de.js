// Die Seite übergibt jeder Auswahl dieselbe Profilliste.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Standard', shared: true, builtin: true},
      {id: 'mine', label: 'Mein Profil', shared: false},
    ];
  });
});
