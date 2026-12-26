// مع href ، يرسم الزر <a>: المثال يحتفظ بالإطار في مكانه ويطبع حيث سيذهب كل رابط ؛ قدم: بقي واحد <button>.
const initialize = async () => {
  await customElements.whenDefined('sf-button');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.addEventListener('click', (event) => {
    const host = event.target.closest('sf-button');
    if (!host) return;
    const link = event.target.closest('a[href]');
    if (link) {
      event.preventDefault();
      docara.example.log('<a>', link.getAttribute('href'));
    } else {
      docara.example.log('<button>', 'لا رابط: مخطط ftp: غير مدعوم');
    }
  });
};

initialize();
