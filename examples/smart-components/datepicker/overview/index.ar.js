// `change` يحمل التاريخ المحدد مرتين: كما هو موضح في الحقل (formattedValue) وكما YYYY-MM-DD (value)، النموذج الذي يأخذه الخادم.
const initializeMeetingDate = async () => {
  const picker = document.getElementById('meeting-date');
  const output = document.getElementById('meeting-date-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-input-date');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    const {value, formattedValue} = event.detail;
    output.value = value ? `العناصر المختارة: ${formattedValue} (${value})` : 'لم يتم تحديد تاريخ';
  });
};

initializeMeetingDate();
