document.documentElement.lang = 'zh-Hans';

customElements.whenDefined('sf-avatar-group').then(() => {
  SF.language.register('sf-avatar-group', 'zh-Hans', {
    "group-label": "成员：{n} 人",
    "more-label": {
      "one": "另有 {n} 位成员",
      "other": "另有 {n} 位成员"
    }
  });
});
