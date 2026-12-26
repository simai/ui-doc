document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-time').then(() => {
  SF.language.register('sf-time', 'zh-Hans', {
    "date-at": "{date} {time}",
    "just-now": "刚刚",
    "yesterday-at": "{day} {time}",
    "zone-europe-moscow": "莫斯科"
  });
});
