const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer', 'input-textarea']);
  const drawer = document.querySelector('#drawer-example-note');
  // يظهر الدرج محتواه في لوحته الخاصة ، لذلك تم العثور على الحقل بواسطة معرف.
  const note = document.querySelector('#drawer-note-text');
  const warning = document.querySelector('#drawer-note-warning');
  const saved = document.querySelector('#drawer-note-saved');
  let savedText = note.value;

  // الدرج يحمل العلم فقط، الصفحة تقرر ما هو غير محفوظ.
  note.addEventListener('input', () => {
    drawer.unsaved = note.value !== savedText;
    if (!drawer.unsaved) warning.textContent = '';
  });

  // يطلب المكوّن تأكيد الإغلاق سواء استُخدم زر الإغلاق أو Escape أو الخلفية أو close().
  drawer.onBeforeClose((event) => {
    if (!event.detail.unsaved) return;
    event.preventDefault();
    warning.textContent = 'لديك تغييرات غير محفوظة. احفظها أو اختر «عدم الحفظ».';
  });

  const finish = () => {
    drawer.unsaved = false;
    warning.textContent = '';
    drawer.close();
  };
  document.querySelector('#drawer-note-save').addEventListener('click', () => {
    savedText = note.value;
    saved.textContent = `ملاحظة: «${savedText}».`;
    finish();
  });
  document.querySelector('#drawer-note-discard').addEventListener('click', () => {
    note.value = savedText;
    finish();
  });
};

start();
