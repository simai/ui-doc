// في وضع وقت التاريخ value هو yyyy-mm-ddThh:mm ؛ change يحمل أيضا الوضع والوقت وحده.
const initializeDatetime = async () => {
  const picker = document.getElementById('datepicker-datetime');
  const output = document.getElementById('datepicker-datetime-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, time} = event.detail;
    output.value = value ? `القيمة: ${value} (الوقت ${time || 'لم يتم اختيار'})` : 'لا قيمة مُنتقى';
  });
};

initializeDatetime();
