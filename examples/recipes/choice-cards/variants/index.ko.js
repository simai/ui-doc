// 문서 이미지 세트(D22)의 파일은 예제와 같은 위치에 보관합니다.
customElements.whenDefined('sf-input-choice').then(() => {
  document.getElementById('template').setAttribute('items', JSON.stringify([
    {value: 'shop', label: '상점', caption: '카탈로그, 장바구니, 결제', image: 'assets/document-07-16x9.svg'},
    {value: 'corp', label: '기업 사이트', caption: '서비스, 프로젝트, 연락처', image: 'assets/document-08-16x9.svg'},
    {value: 'docs', label: '문서', caption: '검색과 목차가 포함된 게시글', image: 'assets/document-06-16x9.svg'}]));
});
