// タグは自身を削除しないです。その場合、クロスは `close` を送信します。値を所有するページがタグを奪い、フォーカスを隣の要素に移すため、キーボードがページの上部に落ちることはありません。
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // ボタンを持つ最も近いタグ：次のタグが存在しない場合は、前のタグ。静的タグはフォーカスを取得できません。
    const tags = [...values.querySelectorAll('sf-tag')];
    const index = tags.indexOf(tag);
    const target = [...tags.slice(index + 1), ...tags.slice(0, index).reverse()]
      .map((item) => item.querySelector('button'))
      .find(Boolean);
    tag.remove();
    target?.focus();
  });
};

initializeTagRemoval();
