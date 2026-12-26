// デモで使用するコンポーネントの日本語表示。
(() => {
  const labels = {
  "sf-chat-interlocutor": {
    "assistant-text": "アシスタント",
    "button-label": "アシスタント：{title}",
    "change-text": "アシスタントを切り替えると新しい会話が始まります。",
    "group-knowledge-text": "ナレッジベースのアシスタント",
    "group-own-text": "私のアシスタント",
    "menu-label": "アシスタントを選択",
    "search-empty-text": "該当する項目はありません",
    "search-placeholder": "アシスタントを検索"
  },
  "sf-menu-context": {
    "close": "閉じる",
    "back": "戻る",
    "on": "オン",
    "off": "オフ",
    "selected": "{count} 件選択中"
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
