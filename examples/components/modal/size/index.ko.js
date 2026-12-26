const startModalSize = (Modal) => {
  const variants = {
    'question': ['‘확인서’ 폴더 삭제?', '<p class="m-0">확인 대화상자 — 28rem.</p>', {size: 'question'}],
    'form': ['폴더 이름 바꾸기', '<p class="m-0">기본 대화상자: 양식, 36rem: 필드 5~7개 정도의 짧은 작업.</p>', {}],
    'wide': ['요금제 비교', '<p class="m-0">넓은 대화상자 — 48rem: 문서 읽기, 표, 비교.</p>', {size: 'wide'}],
    'full': ['계약서_2026.pdf', '<p class="m-0">문서를 전체 화면으로 열었습니다.</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
