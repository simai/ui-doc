// La página registra los textos en árabe, que no vienen con los componentes.
// Para las claves que faltan se usa el inglés.
const registerArabic = () => {
  SF.language.registerAll('ar', {
    'sf-pagination': {
      'pages-label': 'الصفحات:',
      'total-label': 'المجموع:',
      'previous-label': 'الصفحة السابقة',
      'next-label': 'الصفحة التالية',
      'last-label': 'الأخيرة',
    },
    'sf-tag': {remove: 'إزالة', 'remove-named': 'إزالة {label}'},
  });
};

const initializeLanguageSwitch = async () => {
  const root = document.querySelector('[data-language-demo]');
  if (!root || root.dataset.exampleReady === 'true') return;
  await Promise.all([customElements.whenDefined('sf-pagination'), customElements.whenDefined('sf-tag')]);
  root.dataset.exampleReady = 'true';
  registerArabic();
  // La página elige «Eliminar» para el botón de sus etiquetas.
  SF.language.register('sf-tag', 'es', {remove: 'Eliminar', 'remove-named': 'Eliminar {label}'});

  const result = root.querySelector('[data-language-result]');
  // El atributo prevalece sobre los diccionarios. Por eso la página vuelve
  // a establecer sus etiquetas después de cada cambio.
  const pagination = root.querySelector('sf-pagination');
  const pageLabels = {es: 'Páginas de pedidos', en: 'Order pages', ar: 'صفحات الطلبات'};
  const tag = root.querySelector('sf-tag');
  const report = () => {
    const label = tag.isConnected ? tag.closeLabel : '—';
    result.textContent = `Idioma: ${SF.language.current()} · nombre del botón de eliminación: «${label}»`;
  };

  // El componente actualiza el nombre accesible después del cambio de idioma.
  new MutationObserver(report).observe(tag, {
    subtree: true, childList: true, attributes: true, attributeFilter: ['aria-label'],
  });

  // El selector elige el idioma de los componentes y establece lang y dir
  // en el documento. La elección explícita prevalece sobre el atributo.
  // Las tecnologías de asistencia, :lang() y la disposición utilizan esos atributos.
  const switchLanguage = (code, direction) => {
    SF.language.use(code);
    pagination.setAttribute('aria-label', pageLabels[code] ?? pageLabels.en);
    document.documentElement.lang = code;
    document.documentElement.dir = direction;
    // El marco de documentación tiene su propio dir en body. En este ejemplo
    // también asignamos lang y dir a la raíz. En una página independiente
    // basta con establecerlos en el documento.
    root.lang = code;
    root.dir = direction;
    root.querySelectorAll('[data-language]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.language === code));
    });
    requestAnimationFrame(report);
  };

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-language]');
    if (button) switchLanguage(button.dataset.language, button.dataset.direction);
  });
  // La página elimina la etiqueta cuando el componente lo solicita.
  tag.addEventListener('sf-tag-close', () => {
    tag.remove();
    report();
  });
  switchLanguage('es', 'ltr');
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeLanguageSwitch, {once: true});
} else {
  initializeLanguageSwitch();
}
