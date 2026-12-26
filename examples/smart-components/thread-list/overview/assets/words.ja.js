// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-chat-threads": {
    "activity-done": "準備できました。",
    "activity-failed": "失敗",
    "activity-running": "実行中",
    "activity-stopped": "停止",
    "activity-waiting": "返信が必要です",
    "archive-empty-text": "アーカイブは空です。",
    "archive-text": "アーカイブ",
    "archive-view": "アーカイブ",
    "back-text": "会話に戻る",
    "create-text": "新しい会話",
    "empty-text": "まだ会話はしていません。",
    "label": "会話",
    "unarchive-text": "アーカイブから復元する"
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
  "sf-dropdown": {
    "inherited": "継承",
    "reset": "継承値に戻す",
    "described": "継承値：{value}",
    "search": "検索",
    "empty": "未選択",
    "value-missing": "選択してください",
    "help": "詳細: {label}",
    "nothing-found": "見つかりませんでした"
  }
};
  const register = () => SF.language.registerAll('ja', labels);
  if (window.SF?.language) register();
  else window.addEventListener('sf-loader-init', register, {once: true});
})();
