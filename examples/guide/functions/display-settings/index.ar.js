const log = (name, data) => (window.docara?.example?.log ? window.docara.example.log(name, data) : console.log(name, data));
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

// لا يمكن لإطار المثال استخدام مساحة تخزين المتصفّح، لذا يدوم الاختيار حتى
// إعادة تحميل الصفحة. أمّا في الموقع فيُحفظ الاختيار لكلّ الصفحات.
const show = () => {
  const now = SF.displaySettings.current();
  document.getElementById('display-current').textContent = `مقياس النص ${now.textScale}، مخطّط الألوان «${now.scheme}»، تباعد النص ${now.textSpacing}`;
};

const start = async () => {
  await sfReady();
  SF.displaySettings.subscribe((settings) => {
    log('subscribe', {textScale: settings.textScale, scheme: settings.scheme, textSpacing: settings.textSpacing});
    show();
  });
  show();
  const press = (id, run) => document.getElementById(id).addEventListener('click', () => { run(); show(); });
  press('display-large', () => SF.displaySettings.write({textScale: 150}));
  press('display-contrast', () => SF.displaySettings.write({scheme: 'black-on-white'}));
  press('display-wide', () => SF.displaySettings.write({textSpacing: 'wide'}));
  press('display-reset', () => SF.displaySettings.reset());
};

start();

// ينسخ إطار التوثيق حجم خط العنصر الجذر في الصفحة
// إلى <html> بتنسيق مضمن يتقدّم على قاعدة النواة التي تغيّر حجم
// النص. عند اختيار مقياس للنص، يتيح الإطار لقاعدة النواة أن تسري.
// لا يحتاج الموقع الفعلي إلى هذه الخطوة.
let docaraRootSize = document.documentElement.style.fontSize;
const letTextScaleWork = () => {
  const root = document.documentElement;
  const scaled = root.hasAttribute('data-sf-text-scale');
  if (!scaled && root.style.fontSize) docaraRootSize = root.style.fontSize;
  if (scaled && root.style.fontSize) root.style.removeProperty('font-size');
  else if (!scaled && docaraRootSize && root.style.fontSize !== docaraRootSize) root.style.fontSize = docaraRootSize;
};
new MutationObserver(letTextScaleWork).observe(document.documentElement, {attributes: true, attributeFilter: ['data-sf-text-scale', 'style']});
