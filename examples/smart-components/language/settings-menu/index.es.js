// El lenguaje como una fila de la configuración de lectura: sf-settings informa la elección con sf-settings-changed, y el sitio abre la página en ese idioma en sí. Aquí la línea abajo dice a dónde iría el lector.

const WHERE = {
  es: 'La página seguiría en español: /es/…',
  en: 'Se abriría la versión en inglés: /en/…',
};

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  const result = document.querySelector('#language-settings-result');
  if (!result || result.dataset.exampleReady === 'true') return;
  result.dataset.exampleReady = 'true';
  document.addEventListener('sf-settings-changed', (event) => {
    if (event.detail?.id !== 'language') return;
    result.textContent = WHERE[event.detail.value] ?? '';
  });
};

initialize();
