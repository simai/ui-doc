// `change` は選択された項目を表します。要素自体は現在選択されている内容を返します。 `value` はマシン値で、 `triggerText` はフィールドが表示するラベルです。読み取られるのはドロップダウン自体のイベントのみです。祖先要素に設置されたリスナーは、その中に含まれるフィールドからのネイティブイベントも検知します。
const initializeViewPicker = async () => {
  const picker = document.getElementById('view-picker');
  const output = document.getElementById('view-picker-output');
  if (!picker || !output || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';

  await customElements.whenDefined('sf-dropdown');
  picker.addEventListener('change', (event) => {
    if (event.target !== picker) return;
    output.value = picker.value
      ? `表現: ${picker.triggerText} (${picker.value})`
      : '選択されていません';
  });
};

initializeViewPicker();
