// 查询为空时，宿主返回最近选择。输入文本后，它会模拟服务器延迟，并搜索员工列表。
const PEOPLE = [
  {value: 'u1', label: '安宁', caption: '设计', avatar: {initials: '安'}},
  {value: 'u2', label: '白宇', caption: '开发', avatar: {initials: '白'}},
  {value: 'u3', label: '王敏', caption: '支持', avatar: {initials: '王'}},
  {value: 'u4', label: '高远', caption: '销售', avatar: {initials: '高'}},
  {value: 'u5', label: '杜欣', caption: '会计', avatar: {initials: '杜'}},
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
