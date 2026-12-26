// 패널이 <html>에 선택을 기록하면 코어 스타일이 각 페이지에 적용합니다.
// 이 예제는 변경 내용을 안내하며 프레임을 새로 고치면 선택을 초기화합니다.
const names = {scheme: '배색', textScale: '글자 크기', textSpacing: '간격', images: '이미지', motion: '움직임', font: '글꼴', links: '링크'};
const said = document.querySelector('#display-settings-said');

document.addEventListener('sf-display-settings-change', (event) => {
  const {setting, settings} = event.detail;
  said.textContent = setting === 'reset'
    ? '기본 보기로 복원했습니다.'
    : `변경된 설정: ${names[setting] ?? setting}. 텍스트 ${settings.textScale} %.`;
});
