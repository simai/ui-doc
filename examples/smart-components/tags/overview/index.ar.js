// لا تزيل العلامة نفسها: يرسل صليبها فقط `close`. الصفحة التي تمتلك القيم تأخذ العلامة بعيدًا وتنتقل focus إلى جار ، لذلك لا يتم إسقاط لوحة المفاتيح في أعلى الصفحة.
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // أقرب علامة لا يزال بها زر: الزر التالي ، وإلا فإن الزر السابق. لا يمكن أن تأخذ العلامة الثابتة focus.
    const tags = [...values.querySelectorAll('sf-tag')];
    const index = tags.indexOf(tag);
    const target = [...tags.slice(index + 1), ...tags.slice(0, index).reverse()]
      .map((item) => item.querySelector('button'))
      .find(Boolean);
    tag.remove();
    target?.focus();
  });
};

initializeTagRemoval();
