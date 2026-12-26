// El panel escribe la elección en <html>; los estilos centrales del sitio lo muestran en cada página. La página sólo escucha para decir lo que cambió. En este marco de ejemplo el navegador no guarda nada: la elección dura hasta que la página se recarga.
const names = {scheme: 'esquema de colores', textScale: 'tamaño del texto', textSpacing: 'intervalos', images: 'imágenes', motion: 'movimiento', font: 'fuente', links: 'enlaces'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? 'Versión normal devuelta.'
    : `Modificado: ${names[setting] ?? setting}. Texto ${settings.textScale} %.`;
});
