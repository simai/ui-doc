(async () => {
  const disk = {id: 'disk', level: 'error', text: 'El disco está al 98 % de su capacidad: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', action: {label: 'Liberar espacio', href: '#disk'}};
  const licence = {id: 'licence', level: 'warning', text: 'La licencia de SIMAI Pro caduca el 30 de noviembre.', source: 'Licencia', action: {label: 'Renovar', href: '#licence'}, acknowledge: {label: 'Leído'}};
  const trial = {id: 'trial', level: 'info', text: 'Período de prueba: quedan 9 días.', source: 'Plan', acknowledge: {label: 'Leído'}};
  const site = {id: 'site', level: 'info', text: 'De las 02:00 a las 03:00 (hora de Madrid) se actualizará el sitio. Volveremos a aceptar pedidos después de las 03:00.'};
  await customElements.whenDefined('sf-alert-bar');
  const put = (id, items) => {
    const bar = document.querySelector(id);
    bar.items = items;
    bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
  };
  put('#st-error', [disk]);
  put('#st-warning', [licence]);
  put('#st-many', [disk, licence, trial]);
  put('#st-site', [site]);
})();
