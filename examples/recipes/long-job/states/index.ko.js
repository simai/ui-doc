(async () => {
  await customElements.whenDefined('sf-progress-run');
  const run = (state) => document.querySelector(`[data-state="${state}"]`);
  run('queued').steps = [
    {id: 'dump', title: '기지 배송', state: 'waiting'},
    {id: 'pack', title: '파일 포장', state: 'waiting'},
    {id: 'send', title: '저장소로 보내기', state: 'waiting'},
  ];
  run('partial').counters = [
    {id: 'added', label: '추가됨', value: 9227},
    {id: 'updated', label: '업데이트됨', value: 2755},
    {id: 'errors', label: '{n} 오류|{n} 개 오류|{n} 개 오류', value: 18, status: 'error'},
  ];
  run('partial').errors = [
    {where: '라인 218', key: 'TV-55-QL', text: '가격 없음'},
    {where: '라인 1 042', key: 'HD-200', text: '문서가 반복되는'},
  ];
  run('failed').steps = [
    {id: 'dns', title: '사이트 주소', state: 'done', duration: 1200},
    {id: 'files', title: '사이트 파일', state: 'failed', text: '디스크에 공간이 부족합니다.'},
    {id: 'ssl', title: '인증서', state: 'skipped'},
  ];
  run('done').steps = [
    {id: 'dump', title: '기지 배송', state: 'done', duration: 8200},
    {id: 'pack', title: '파일 포장', state: 'done', duration: 61000},
    {id: 'send', title: '저장소로 보내기', state: 'done', duration: 12400},
  ];
})();
