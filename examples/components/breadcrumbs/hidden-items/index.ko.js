const result = document.querySelector('#breadcrumbs-hidden');

// 말줄임표를 누르면 숨긴 단계가 전달되고 이어서 경로가 펼쳐집니다.
document.querySelector('.sf-breadcrumbs').addEventListener('sf-breadcrumb-click', (event) => {
  const hidden = event.detail.item.hiddenItems.map((item) => item.textContent.trim());
  result.textContent = `숨겨진 단계: ${hidden.join(', ')}`;
});
