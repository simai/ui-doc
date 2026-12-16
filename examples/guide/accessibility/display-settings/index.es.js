// El panel guarda las preferencias en <html>; los estilos del núcleo lo consultan
// en todas las páginas, tengan panel o no. La página escucha los cambios para mostrarlos.
// En este marco de ejemplo, el navegador no guarda los cambios. La selección dura hasta
// que se recarga la página.

const names = {scheme: 'esquema de color', textScale: 'tamaño del texto', textSpacing: 'espaciado', images: 'imágenes', motion: 'movimiento', font: 'fuente', links: 'enlaces', reset: 'versión normal'};
const state = document.querySelector('#display-settings-state');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail ?? {};
  state.textContent = setting === 'reset'
    ? 'Se ha restablecido la versión normal'
    : `Cambio: ${names[setting] ?? setting}; texto al ${settings?.textScale ?? 100} %`;
});

// Solo en este ejemplo: el marco copia el tamaño de la fuente raíz de la página
// en <html> como estilo en línea, que prevalece sobre la regla de escalado
// del texto. Al elegir una escala, el marco permite que se aplique la regla del núcleo.
// En un sitio web se puede omitir este paso.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
