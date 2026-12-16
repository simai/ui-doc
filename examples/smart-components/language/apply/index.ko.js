// 기본값 apply="page"는 선택 시 SF.language.use를 호출하고 이 예제 프레임의 <html>에 lang과 dir을 지정합니다. 아래 페이지 탐색의 언어가 바뀌며 바깥 문서는 기존 언어를 유지합니다.

const initialize = async () => {
  await customElements.whenDefined('sf-language');
  const picker = document.querySelector('#language-apply');
  const root = document.querySelector('#language-apply-root');
  if (!picker || !root || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const html = document.documentElement;
  const show = () => {
    root.textContent = `<html lang="${html.getAttribute('lang') ?? ''}" dir="${html.getAttribute('dir') ?? 'ltr'}">`;
  };
  new MutationObserver(show).observe(html, {attributes: true, attributeFilter: ['lang', 'dir']});
  show();
};

initialize();
