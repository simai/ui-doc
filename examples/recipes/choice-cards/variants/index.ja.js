// D22の資料セットの写真が、例の横にあります。
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: 'ショップ', caption: 'カタログ、カート、支払い', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: 'コーポレートサイト', caption: 'サービス、事例、お問い合わせ', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: 'ドキュメント', caption: '検索・目次付きの記事', image: 'assets/document-06-16x9.svg'}]));
});
