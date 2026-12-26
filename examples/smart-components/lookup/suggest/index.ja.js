// ホストは、クエリが空の場合はその人の最新の選択を、入力された場合はスタッフを検索して、一時的な遅延（サーバーのような）後に応答します。
const PEOPLE = [
  {value: 'u1', label: '田中 花', caption: 'デザイン', avatar: {initials: '田花'}},
  {value: 'u2', label: '森 健一', caption: '開発', avatar: {initials: '森健'}},
  {value: 'u3', label: '清水 彩', caption: 'サポート', avatar: {initials: '清彩'}},
  {value: 'u4', label: '林 翔太', caption: '販売', avatar: {initials: '林翔'}},
  {value: 'u5', label: '木村 彩', caption: '会計', avatar: {initials: 'デ'}},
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
