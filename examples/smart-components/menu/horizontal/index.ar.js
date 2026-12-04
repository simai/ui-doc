// يفتح فرع من الصف من السهم بجانب القسم name. لإظهار اللوحات بدون click ، يفتح المثال المسار إلى الصفحة الحالية من الكود:  —  أسفل الصف ،  —   —  بجانبه. يغلق الصف لوحاته عندما يتحرك الأقسام داخل أو خارج  —  ؛ حتى يفتح القارئ أو يغلق فرعًا ، يفتح المثال المسار مرة أخرى بعد ذلك.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-panels');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog', 'pumps']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
