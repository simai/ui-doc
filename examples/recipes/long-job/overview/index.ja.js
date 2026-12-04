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
    {id: 'read', title: 'ファイルの読み方', state: read, ...(read === 'done' ? {duration: 8200} : {})},
    {id: 'write', title: '商品記録', state: write},
    {id: 'images', title: '絵画', state: images},
  ];
  const counters = (added, updated, errors) => [
    {id: 'added', label: '追加', value: added},
    {id: 'updated', label: '更新されました', value: updated},
    {id: 'errors', label: '{n} ミス|{n} ミス|{n} ミス', value: errors, status: 'error', zero: '間違いなし'},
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
      both('result-text', '充電 12 000 商品');
      say('輸入商品:準備完了');
      if (!corner.hidden) SF.notify({status: 'success', title: '輸入商品:準備完了', text: '充電 12 000 商品.'});
    }
    if (state === 'partial') {
      both('value', String(TOTAL));
      both('run-state', 'partial');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2755, 18);
      both('errors-total', '18');
      both('result-text', '11 982 商品充電, 18 ラインが充電されていないので、修正して失敗を繰り返します。');
      job.errors = [
        {where: '行 218', key: 'TV-55-QL', text: '価格なし'},
        {where: '行 1 042', key: 'HD-200', text: '記事が繰り返される'},
        {where: '行 3 310', text: '空っぽの名前'},
      ];
      say('商品輸入:エラーの準備');
    }
    if (state === 'failed') {
      both('run-state', 'failed');
      job.steps = [{id: 'read', title: 'ファイルの読み方', state: 'failed', text: '商品のリストは見つかりません。'}, {id: 'write', title: '商品記録', state: 'skipped'}, {id: 'images', title: '絵画', state: 'skipped'}];
      both('result-text', 'ファイルには「商品」のリストがありません: リストを変更して繰り返します。');
      say('輸入商品:未成功');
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
      // サーバーが容量を把握した瞬間、同じ帯域が利用されるようになります。
      if (done >= 1550) { stop(); run(done); }
    }, 500);
  };
  const show = (state) => {
    if (state === 'running') run(4812);
    if (state === 'unknown') unknown();
    if (state === 'partial' || state === 'failed' || state === 'done') { reset(); both('total', String(TOTAL)); finish(state); }
  };

  job.addEventListener('sf-progress-run-pause', () => { stop(); both('run-state', 'paused'); say('休憩中の商品輸入'); });
  job.addEventListener('sf-progress-run-resume', () => { both('run-state', 'running'); timer = setInterval(tick, 500); say('商品輸入は続く。'); });
  const cancel = () => { stop(); both('run-state', 'cancelled'); both('remaining', null); corner.hidden = true; place.hidden = false; say('商品の輸入がキャンセル'); };
  job.addEventListener('sf-progress-run-cancel', cancel);
  notice.addEventListener('sf-progress-run-cancel', cancel);
  job.addEventListener('sf-progress-run-minimize', () => { place.hidden = true; corner.hidden = false; });
  notice.addEventListener('sf-progress-run-expand', () => { corner.hidden = true; place.hidden = false; });
  job.addEventListener('sf-progress-run-retry', (event) => { say('商品輸入再開'); run(event.detail?.scope === 'failed' ? TOTAL - 18 : 0); });
  job.addEventListener('sf-progress-run-close', () => { place.hidden = true; hiddenNote.hidden = false; });
  job.addEventListener('sf-progress-run-report', () => say('完全エラーレポートはサーバーが提供します。'));
  document.querySelector('#job-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'running'));
  show('running');
})();
