// Die gesperrte Auswahl zeigt weiterhin das aktuelle Profil.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Standard', shared: true, builtin: true},
      {id: 'mine', label: 'Mein Profil', shared: false},
    ];
  });
});
