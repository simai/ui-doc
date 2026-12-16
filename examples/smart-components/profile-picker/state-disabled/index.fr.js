// Le sélecteur désactivé affiche toujours le profil actif.
customElements.whenDefined('sf-profile-picker').then(() => {
  document.querySelectorAll('[data-profile-demo]').forEach((picker) => {
    picker.profiles = [
      {id: 'regular', label: 'Standard', shared: true, builtin: true},
      {id: 'mine', label: 'Mon profil', shared: false},
    ];
  });
});
