// `change` أسماء العنصر المختار ؛ العنصر نفسه يجيب على ما هو selected الآن: `value` هو الجهاز value ، `triggerText` يظهر الحقل. تتم قراءة الحدث الخاص بالاسفل فقط: يستمع المستمع على سلفه أيضًا إلى الأحداث المحلية من الحقول الموجودة داخله.
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `عرض: ${picker.triggerText} (${picker.value})`
      : 'لا عرض مُنتقى';
  });
};

initializeViewPicker();
