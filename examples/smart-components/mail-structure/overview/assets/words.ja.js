// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-mail-structure": {
    "actions-label": "ブロック「{title}」の操作",
    "actionsLabel": "ブロック「{title}」の操作",
    "add-text": "ブロックを追加",
    "addText": "ブロックを追加",
    "delete-text": "取り除く",
    "deleteText": "取り除く",
    "down-text": "下に移動する",
    "downText": "下に移動する",
    "duplicate-text": "複製",
    "duplicateText": "複製",
    "empty-heading": "最初のブロックを追加してください。",
    "emptyHeading": "最初のブロックを追加してください。",
    "empty-text": "見出し、テキスト、ボタン、商品などのブロックはライブラリから追加できます。",
    "emptyText": "見出し、テキスト、ボタン、商品などのブロックはライブラリから追加できます。",
    "list-label": "メールの構造",
    "listLabel": "メールの構造",
    "pinned-text": "ヘッダーとフッターは固定されています。移動、削除、または複製することはできません。ただし、入れ替えは可能です。",
    "pinnedText": "ヘッダーとフッターは固定されています。移動、削除、または複製することはできません。ただし、入れ替えは可能です。",
    "replace-text": "バリエーションを変更…",
    "replaceText": "バリエーションを変更…",
    "settings-text": "メール設定",
    "settingsText": "メール設定",
    "up-text": "上に進む",
    "upText": "上に進む"
  },
  "sf-list": {
    "actions-label": "操作: {text}",
    "count-label": {
      "other": "未読 {n} 件"
    },
    "empty-text": "まだ何もありません",
    "files-drop-text": "離すと「{target}」にアップロードします",
    "label": "リスト",
    "loading-more-text": "読み込み中…",
    "loading-text": "リストを読み込み中",
    "more-text": "さらに表示",
    "pick-label": "{text} を選択",
    "pinned-text": "固定済み",
    "rename-label": "新しい名前",
    "rename-text": "名前を変更",
    "undated-text": "日付なし",
    "ungrouped-text": "その他",
    "unread-text": "未読",
    "untitled-text": "無題"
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
