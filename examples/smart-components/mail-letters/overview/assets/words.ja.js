// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-mail-letters": {
    "actions-label": "メール「{title}」の操作",
    "actionsLabel": "メール「{title}」の操作",
    "copy-text": "コピー",
    "copyText": "コピー",
    "create-text": "新しいメール",
    "createText": "新しいメール",
    "current-text": "現在編集中",
    "currentText": "現在編集中",
    "delete-text": "削除",
    "deleteText": "削除",
    "empty-heading": "メールはまだありません",
    "emptyHeading": "メールはまだありません",
    "empty-text": "新しいメールを作成するか、ファイルからプロジェクトを開く。",
    "emptyText": "新しいメールを作成するか、ファイルからプロジェクトを開く。",
    "nothing-found-heading": "該当する項目はありません",
    "nothingFoundHeading": "該当する項目はありません",
    "nothing-found-text": "このタイトルのメールはありません。",
    "nothingFoundText": "このタイトルのメールはありません。",
    "open-text": "開く",
    "openText": "開く",
    "order-changed-text": "更新順",
    "orderChangedText": "更新順",
    "order-label": "並べ替え順",
    "orderLabel": "並べ替え順",
    "order-title-text": "タイトル順",
    "orderTitleText": "タイトル順",
    "rename-text": "名前を変更",
    "renameText": "名前を変更",
    "search-label": "名前で検索",
    "searchLabel": "名前で検索"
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
  },
  "sf-menu-context": {
    "close": "閉じる",
    "back": "戻る",
    "on": "オン",
    "off": "オフ",
    "selected": "{count} 件選択中"
  }
};
  const register = () => SF.language.registerAll('ja', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
