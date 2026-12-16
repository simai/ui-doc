// —  لديه منطقة: "كتالوج": يفتح مساحة واسعة مثل الرأس ، عمود لكل قسم فرعي. بدون <template slot="region-catalog"> داخل القائمة ، يتم رسم المنطقة من أطفال العنصر. لإظهارها بدون click ، يفتحها المثال من الكود ؛ يغلقه الصف عندما يتحرك الأقسام داخل أو خارج  —  ، ويفتح المثال مرة أخرى حتى يفتح القارئ أو يغلق فرعًا.
const showOpen = async () => {
  await customElements.whenDefined('sf-menu');
  const menu = document.getElementById('row-region');
  if (!menu || menu.dataset.exampleReady === 'true') return;
  menu.dataset.exampleReady = 'true';
  let touched = false;
  const open = async () => {
    if (touched) return;
    for (const id of ['catalog']) await menu.open(id);
  };
  menu.addEventListener('sf-menu-toggle', (event) => {
    if (event.detail.source === 'user') touched = true;
  });
  menu.addEventListener('sf-menu-overflow', open);
  await menu.updateComplete;
  await open();
};

showOpen();
