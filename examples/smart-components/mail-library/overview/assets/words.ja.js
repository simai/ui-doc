// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-mail-library": {
    "add-text": "追加",
    "addText": "追加",
    "all-text": "すべて",
    "allText": "すべて",
    "category-label": "カテゴリ",
    "categoryLabel": "カテゴリ",
    "change-variant-text": "バリエーションを変更：",
    "changeVariantText": "バリエーションを変更：",
    "current-text": "現在のメールで使用中",
    "currentText": "現在のメールで使用中",
    "nothing-found-heading": "該当する項目はありません",
    "nothingFoundHeading": "該当する項目はありません",
    "nothing-found-text": "別の単語を試してみてください。「ブロック」は、その名前と、それが何であるかによって見つけられます。",
    "nothingFoundText": "別の単語を試してみてください。「ブロック」は、その名前と、それが何であるかによって見つけられます。",
    "search-label": "ブロックを見つける。",
    "searchLabel": "ブロックを見つける。"
  },
  "sf-empty-state": {
    "create": "作成",
    "error-text": "再試行",
    "error-title": "読み込めませんでした",
    "first-use-text": "最初のレコードを作成すると、ここに表示されます",
    "first-use-title": "まだ何もありません",
    "no-access-text": "管理者にアクセス権を依頼してください",
    "no-access-title": "アクセス権がありません",
    "no-data-text": "追加されるとここに表示されます",
    "no-data-title": "レコードはまだありません",
    "nothing-found-text": "別のキーワードやフィルターをお試しください",
    "nothing-found-title": "見つかりませんでした",
    "offline-text": "接続を確認してください。回復したら再試行します",
    "offline-title": "接続されていません",
    "processing-share": "完了",
    "processing-text": "数分かかる場合があります。結果はここに表示されます。ページを閉じてもかまいません",
    "processing-title": "準備中",
    "retry": "再試行"
  }
};
  const register = () => SF.language.registerAll('ja', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
