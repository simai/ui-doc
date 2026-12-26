const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', () => {
  const field = document.querySelector('textarea[name="comment"]');
  const result = document.querySelector('#textarea-result');
  const hint = '배송 기사님께 전할 내용';

  // 페이지가 텍스트를 검사하고 컴포넌트가 안내 영역에 오류를 표시합니다.
  const check = () => {
    const short = field.value.trim().length < 10;
    SF.Textarea.setState(field, short
      ? {error: true, errorMessage: '열 글자 이상 입력하세요'}
      : {error: false, errorMessage: hint});
    return !short;
  };

  document.querySelector('#textarea-check').addEventListener('click', () => {
    result.textContent = check() ? '댓글을 등록했습니다.' : '';
  });
  field.addEventListener('input', () => {
    if (field.closest('.sf-textarea').classList.contains('error')) check();
  });
}));
