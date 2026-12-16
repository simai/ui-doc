(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelectorAll('[data-demo="density-start"]').forEach((list) => list.setItems({items: [
    {id: 'theme', text: '选择外观', supporting: '完成', icon: 'check_circle'},
    {id: 'logo', text: '添加徽标', supporting: '2 分钟', icon: 'radio_button_unchecked'},
    {id: 'domain', text: '绑定域名', supporting: '5 分钟', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}}));
})();
