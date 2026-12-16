// أزرار الانقسام: يقوم جزء التسمية بالعمل المتكرر (الصحافة) ، يفتح السهم أكثر ندرة ؛ لا يتكرر الإجراء الرئيسي في القائمة.
const initializeSplitButtons = async () => {
  await customElements.whenDefined('sf-button');
  const add = document.querySelector('#button-split-add');
  const save = document.querySelector('#button-split-save');
  if (!add || add.dataset.exampleReady === 'true') return;
  add.dataset.exampleReady = 'true';
  add.menu = [
    {id: 'section', text: 'إضافة قسم', icon: 'create_new_folder'},
    {id: 'import', text: 'تحميل من ملف', icon: 'upload_file'},
  ];
  save.menu = [
    {id: 'save-copy', text: 'احفظ نسخة', icon: 'file_copy'},
    {id: 'save-draft', text: 'حفظ المسوّدة', icon: 'draft'},
  ];
};

initializeSplitButtons();
