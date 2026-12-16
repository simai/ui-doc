// يؤدّي إطار المثال دور الصفحة باستخدام منطقة التقرير القابلة للتمرير، ومنها يقرأ موضع التمرير وأحداثه. في الموقع يتتبّع Fab الصفحة مباشرة.
const page = document.querySelector('#fab-example-page');
Object.defineProperty(window, 'scrollY', {get: () => page.scrollTop});
window.scrollTo = (options) => page.scrollTo(options);
page.addEventListener('scroll', () => window.dispatchEvent(new Event('scroll')));

// يظهر الزرّ بعد تمرير 200 بكسل ويعيد المستخدم إلى الأعلى عند الضغط عليه.
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Fab', (Fab) => {
  if (document.querySelector('.sf-fab')) return;
  const fab = new Fab({attrs: {'aria-label': 'العودة إلى أعلى الصفحة'}});
  document.body.append(fab.render());
}));
