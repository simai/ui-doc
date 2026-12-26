// Muchos idiomas entran en un menú detrás de un botón. Cada entrada está escrita en su propio idioma (`lang`); la elegida es una fila de radio marcada por su relleno.
const languages = [
  {code: 'es', name: 'Español', dir: 'ltr'},
  {code: 'en', name: 'English', dir: 'ltr'},
  {code: 'ar', name: 'العربية', dir: 'rtl'},
];

const initialize = async () => {
  const root = document.querySelector('[data-solution-language="menu"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-menu-context', 'sf-button-icon', 'sf-pagination'].map((tag) => customElements.whenDefined(tag)));
  // El árabe no se envía con los componentes: la página registra sus palabras.
  SF.language.registerAll('ar', {
    'sf-pagination': {'pages-label': 'الصفحات:', 'total-label': 'المجموع:', 'previous-label': 'الصفحة السابقة', 'next-label': 'الصفحة التالية', 'last-label': 'الأخيرة'},
  });
  const anchor = root.querySelector('[data-language-anchor]');
  const menu = root.querySelector('sf-menu-context');
  const pagination = root.querySelector('sf-pagination');
  const result = root.querySelector('[data-language-result]');
  const labels = {es: 'Páginas de pedidos', en: 'Order pages', ar: 'صفحات الطلبات'};
  let current = 'es';

  const switchLanguage = (code) => {
    const language = languages.find((item) => item.code === code);
    current = code;
    SF.language.use(code);
    document.documentElement.lang = code;
    document.documentElement.dir = language.dir;
    root.lang = code;
    root.dir = language.dir;
    pagination.setAttribute('aria-label', labels[code]);
    anchor.setAttribute('aria-label', `Idioma: ${language.name}`);
    menu.entries = languages.map((item) => ({id: item.code, text: item.name, lang: item.code, kind: 'radio', checked: item.code === code}));
    result.textContent = `Idioma de la página: ${SF.language.current()}`;
  };

  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
  menu.addEventListener('sf-menu-context-select', (event) => {
    if (event.detail.id !== current) switchLanguage(event.detail.id);
  });
  switchLanguage('es');
};

initialize();
