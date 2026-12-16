// يجيب المضيف على query فارغ مع خيارات الشخص الأخيرة ، وواحد مكتوب مع بحث على الموظفين ، بعد توقف مؤقت مثل الخادم.
const PEOPLE = [
  {value: 'u1', label: 'ليلى صالح', caption: 'التصميم', avatar: {initials: 'ل ص'}},
  {value: 'u2', label: 'باسل إبراهيم', caption: 'التطوير', avatar: {initials: 'ب إ'}},
  {value: 'u3', label: 'هدى سمير', caption: 'الدعم', avatar: {initials: 'هـ س'}},
  {value: 'u4', label: 'غيث عثمان', caption: 'المبيعات', avatar: {initials: 'غ ع'}},
  {value: 'u5', label: 'داريا كوزنيتسوفا', caption: 'المحاسبة', avatar: {initials: 'د ك'}},
];
const RECENT = ['u3', 'u1'];

const initializeSuggestExample = async () => {
  await customElements.whenDefined('sf-input-lookup');
  const field = document.getElementById('lookup-suggest');
  if (!field || field.dataset.exampleReady === 'true') return;
  field.dataset.exampleReady = 'true';
  field.provider = (query, {signal}) => new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const text = query.trim().toLowerCase();
      resolve({items: text
        ? PEOPLE.filter((person) => person.label.toLowerCase().includes(text))
        : RECENT.map((id) => PEOPLE.find((person) => person.value === id))});
    }, 300);
    signal?.addEventListener('abort', () => { clearTimeout(timer); reject(new DOMException('aborted', 'AbortError')); });
  });
};

initializeSuggestExample();
