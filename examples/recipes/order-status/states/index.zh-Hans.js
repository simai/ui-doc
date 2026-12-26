(async () => {
  await customElements.whenDefined('sf-list-timeline');
  document.querySelector('#history-empty').items = [];
  const sergey = {name: '陈明', hue: 'indigo'};
  document.querySelector('#history-many').items = [1, 2, 3, 4, 5, 6].map((i) => ({
    id: 'e' + i, icon: 'edit', actor: sergey, time: `2026-11-12T11:0${i}:00+08:00`, title: '修改了重量',
    change: {label: '重量', before: `${4 + i / 10} 千克`.replace('.', ','), after: `${4.1 + i / 10} 千克`.replace('.', ',')},
  }));
})();
