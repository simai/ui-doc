const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['tag-group', 'tag']);
  const group = document.querySelector('#tag-group-cities');
  const left = document.querySelector('#tag-group-cities-left');

  // الصليب وحذف فقط أسأل: الصفحة يزيل العلامة نفسها.
  group.addEventListener('sf-tag-close', (event) => {
    event.target.remove();
    // فقط العلامات الخاصة بالمجموعة: النسخ في  — N» تنتمي إلى نافذة منبثقة.
    const count = group.querySelectorAll(':scope > sf-tag').length;
    left.textContent = count ? `مدن مختارة: ${count}.` : 'لم يتم اختيار مدن.';
  });
};

start();
