(async () => {
  await customElements.whenDefined('sf-steps');
  document.querySelector('#request-steps').items = [
    {label: '주어진', text: '11월 10일'},
    {label: '관리자에 의해 합의', text: '11월 11일'},
    {label: '사진들', text: '고려에 따라'},
    {label: '해결 방법'},
  ];
})();
