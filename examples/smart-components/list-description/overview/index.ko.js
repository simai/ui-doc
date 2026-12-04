document.documentElement.lang = 'ko';

customElements.whenDefined('sf-list-description').then(() => {
  SF.language.register('sf-list-description', 'ko', {
    'empty-text': '설정되지 않음',
    copy: '{label} 복사',
    action: '{action}: {label}',
    help: '{label} 도움말',
    'status-success': '정상',
    'status-warning': '주의',
    'status-error': '오류',
    'status-info': '정보'
  });
});

// 페이지 라우터가 처리하는 링크 요청을 취소하고 로그에 기록합니다.
const initialize = async () => {
  await customElements.whenDefined('sf-list-description');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  document.querySelector('sf-list-description').addEventListener('sf-list-description-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-description-navigate', event.detail);
  });
};

initialize();
