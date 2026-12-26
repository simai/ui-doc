(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'El disco está al 98 % de su capacidad: los sitios dejarán de guardar archivos y bases de datos.', source: 'Servidor', action: {label: 'Liberar espacio', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
