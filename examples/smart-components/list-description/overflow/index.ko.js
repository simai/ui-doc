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
