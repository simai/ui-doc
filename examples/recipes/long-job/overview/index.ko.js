(async () => {
  await Promise.all(['sf-progress-run', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const job = document.querySelector('#job');
  const notice = document.querySelector('#job-notice');
  const corner = document.querySelector('#job-corner');
  const place = document.querySelector('#job-place');
  const hiddenNote = document.querySelector('#job-hidden');
  const live = document.querySelector('#job-live');
  const TOTAL = 12000;
  let done = 0;
  let timer = 0;

  const say = (text) => { live.textContent = text; };
  const steps = (read, write, images) => [
    {id: 'read', title: '파일 읽는 중', state: read, ...(read === 'done' ? {duration: 8200} : {})},
    {id: 'write', title: '상품 저장 중', state: write},
    {id: 'images', title: '이미지', state: images},
  ];
  const counters = (added, updated, errors) => [
    {id: 'added', label: '추가됨', value: added},
    {id: 'updated', label: '업데이트됨', value: updated},
    {id: 'errors', label: '{n} 오류|{n} 개 오류|{n} 개 오류', value: errors, status: 'error', zero: '오류 없음'},
  ];
  const stop = () => { clearInterval(timer); timer = 0; };
  const both = (name, value) => [job, notice].forEach((run) => (value === null ? run.removeAttribute(name) : run.setAttribute(name, value)));
  const reset = () => {
    stop();
    corner.hidden = true;
    place.hidden = false;
    hiddenNote.hidden = true;
    job.errors = [];
    ['result-text', 'errors-total', 'remaining'].forEach((name) => both(name, null));
  };
  const tick = () => {
    done = Math.min(TOTAL, done + 240);
    both('value', String(done));
    both('remaining', String(Math.round((TOTAL - done) / 240) * 1000));
    job.counters = counters(Math.round(done * 0.75), done - Math.round(done * 0.75), 0);
    if (done >= TOTAL) finish('done');
  };
  const run = (from) => {
    reset();
    done = from;
    both('total', String(TOTAL));
    both('value', String(done));
    both('run-state', 'running');
    job.steps = steps('done', 'running', 'waiting');
    job.counters = counters(Math.round(done * 0.75), done - Math.round(done * 0.75), 0);
    timer = setInterval(tick, 500);
  };
  const finish = (state) => {
    stop();
    both('remaining', null);
    if (state === 'done') {
      both('value', String(TOTAL));
      both('run-state', 'done');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2773, 0);
      both('result-text', '업로드 완료 12,000 개 상품');
      say('상품 수입 : 준비');
      if (!corner.hidden) SF.notify({status: 'success', title: '상품 수입 : 준비', text: '업로드 완료 12,000 개 상품.'});
    }
    if (state === 'partial') {
      both('value', String(TOTAL));
      both('run-state', 'partial');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2755, 18);
      both('errors-total', '18');
      both('result-text', '11 982 상품이 충전된, 18 개 행을 가져오지 못했습니다. 해당 행을 수정한 후 실패 항목만 다시 시도하세요');
      job.errors = [
        {where: '라인 218', key: 'TV-55-QL', text: '가격 없음'},
        {where: '라인 1 042', key: 'HD-200', text: '문서가 반복되는'},
        {where: '라인 3 310', text: '빈 이름'},
      ];
      say('상품명 : 오류가 발생할 준비');
    }
    if (state === 'failed') {
      both('run-state', 'failed');
      job.steps = [{id: 'read', title: '파일 읽는 중', state: 'failed', text: '상품명 목록 찾을 수 없음'}, {id: 'write', title: '상품 저장 중', state: 'skipped'}, {id: 'images', title: '이미지', state: 'skipped'}];
      both('result-text', '파일에 ‘상품’ 시트가 없습니다. 시트 이름을 바꾸고 다시 시도하세요');
      say('상품 수입 : 실패');
    }
  };
  const unknown = () => {
    reset();
    done = 0;
    both('total', null);
    both('value', '0');
    both('run-state', 'running');
    job.steps = [];
    job.counters = [];
    timer = setInterval(() => {
      done += 310;
      both('value', String(done));
      // 서버가 전체 작업량을 파악하면 같은 진행 막대가 실제 비율에 맞춰 채워집니다.
      if (done >= 1550) { stop(); run(done); }
    }, 500);
  };
  const show = (state) => {
    if (state === 'running') run(4812);
    if (state === 'unknown') unknown();
    if (state === 'partial' || state === 'failed' || state === 'done') { reset(); both('total', String(TOTAL)); finish(state); }
  };

  job.addEventListener('sf-progress-run-pause', () => { stop(); both('run-state', 'paused'); say('휴식 상품 수입'); });
  job.addEventListener('sf-progress-run-resume', () => { both('run-state', 'running'); timer = setInterval(tick, 500); say('상품 수입은 계속되고 있다.'); });
  const cancel = () => { stop(); both('run-state', 'cancelled'); both('remaining', null); corner.hidden = true; place.hidden = false; say('상품 수입 취소'); };
  job.addEventListener('sf-progress-run-cancel', cancel);
  notice.addEventListener('sf-progress-run-cancel', cancel);
  job.addEventListener('sf-progress-run-minimize', () => { place.hidden = true; corner.hidden = false; });
  notice.addEventListener('sf-progress-run-expand', () => { corner.hidden = true; place.hidden = false; });
  job.addEventListener('sf-progress-run-retry', (event) => { say('상품 수입이 다시 시작되었습니다.'); run(event.detail?.scope === 'failed' ? TOTAL - 18 : 0); });
  job.addEventListener('sf-progress-run-close', () => { place.hidden = true; hiddenNote.hidden = false; });
  job.addEventListener('sf-progress-run-report', () => say('실수 보고서가 서버에 제공됩니다.'));
  document.querySelector('#job-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'running'));
  show('running');
})();
