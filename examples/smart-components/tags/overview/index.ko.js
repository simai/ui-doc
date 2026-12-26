// 닫기 버튼은 close 이벤트만 보냅니다. 페이지가 태그를 제거한 뒤 키보드 포커스를 인접 태그로 옮깁니다.
const initializeTagRemoval = () => {
  const values = document.getElementById('tag-values');
  if (!values || values.dataset.exampleReady === 'true') return;
  values.dataset.exampleReady = 'true';

  values.addEventListener('close', (event) => {
    const tag = event.detail?.component;
    if (!tag || tag.localName !== 'sf-tag' || !values.contains(tag)) return;

    // 남은 태그 중 다음 버튼으로 이동합니다. 없으면 이전 버튼을 사용합니다. 정적 태그는 포커스를 받을 수 없습니다.
    const tags = [...values.querySelectorAll('sf-tag')];
    const index = tags.indexOf(tag);
    const target = [...tags.slice(index + 1), ...tags.slice(0, index).reverse()]
      .map((item) => item.querySelector('button'))
      .find(Boolean);
    tag.remove();
    target?.focus();
  });
};

initializeTagRemoval();
