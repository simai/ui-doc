(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#cancelled-steps').items = [
    {label: '注文受付済み', text: '11月12日 10:14'},
    {label: '梱包完了', text: '在庫切れのためキャンセル', state: 'error'},
    {label: '配送業者に引き渡し済み', state: 'skipped'},
    {label: '受取済み', state: 'skipped'},
  ];
})();
