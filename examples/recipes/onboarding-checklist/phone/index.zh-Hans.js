(async () => {
  await customElements.whenDefined('sf-list');
  document.querySelector('#phone-start').setItems({items: [
    {id: 'theme', text: '选择外观', supporting: '完成', icon: 'check_circle'},
    {id: 'logo', text: '添加徽标', supporting: '完成', icon: 'check_circle'},
    {id: 'page', text: '创建第一个页面', supporting: '完成', icon: 'check_circle'},
    {id: 'domain', text: '为商店网站绑定域名', supporting: '5 分钟', icon: 'radio_button_unchecked'},
    {id: 'team', text: '邀请同事', supporting: '1 分钟', icon: 'radio_button_unchecked'},
  ], options: {hasMore: false}});
})();
