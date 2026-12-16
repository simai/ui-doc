(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const admin = document.querySelector('#phone-admin');
  const site = document.querySelector('#phone-site');
  admin.items = [
    {id: 'disk', level: 'error', text: 'El disco está al 98 % de su capacidad: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', action: {label: 'Liberar espacio', href: '#disk'}},
    {id: 'licence', level: 'warning', text: 'La licencia de SIMAI Pro caduca el 30 de noviembre.', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Leído'}},
  ];
  site.items = [{id: 'site', level: 'info', text: 'De las 02:00 a las 03:00 (hora de Madrid) se actualizará el sitio. Volveremos a aceptar pedidos después de las 03:00.'}];
  [admin, site].forEach((bar) => bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault()));
})();
