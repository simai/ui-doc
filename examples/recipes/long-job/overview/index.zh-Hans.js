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
    {id: 'read', title: '读取文件', state: read, ...(read === 'done' ? {duration: 8200} : {})},
    {id: 'write', title: '写入商品', state: write},
    {id: 'images', title: '图片', state: images},
  ];
  const counters = (added, updated, errors) => [
    {id: 'added', label: '已新增', value: added},
    {id: 'updated', label: '已更新', value: updated},
    {id: 'errors', label: '{n} 个错误', value: errors, status: 'error', zero: '无错误'},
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
      both('result-text', '已导入 12,000 件商品');
      say('商品导入完成');
      if (!corner.hidden) SF.notify({status: 'success', title: '商品导入完成', text: '已导入 12,000 件商品。'});
    }
    if (state === 'partial') {
      both('value', String(TOTAL));
      both('run-state', 'partial');
      job.steps = steps('done', 'done', 'done');
      job.counters = counters(9227, 2755, 18);
      both('errors-total', '18');
      both('result-text', '已导入 11,982 件商品，18 行导入失败。请更正后重试失败的行。');
      job.errors = [
        {where: '第 218 行', key: 'TV-55-QL', text: '缺少价格'},
        {where: '第 1,042 行', key: 'HD-200', text: '货号重复'},
        {where: '第 3,310 行', text: '名称为空'},
      ];
      say('商品导入完成，部分行失败');
    }
    if (state === 'failed') {
      both('run-state', 'failed');
      job.steps = [{id: 'read', title: '读取文件', state: 'failed', text: '找不到“商品”工作表'}, {id: 'write', title: '写入商品', state: 'skipped'}, {id: 'images', title: '图片', state: 'skipped'}];
      both('result-text', '文件中没有名为“商品”的工作表。请重命名工作表后重试。');
      say('商品导入失败');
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
      // 服务器取得总量后，同一进度条开始显示具体进度。
      if (done >= 1550) { stop(); run(done); }
    }, 500);
  };
  const show = (state) => {
    if (state === 'running') run(4812);
    if (state === 'unknown') unknown();
    if (state === 'partial' || state === 'failed' || state === 'done') { reset(); both('total', String(TOTAL)); finish(state); }
  };

  job.addEventListener('sf-progress-run-pause', () => { stop(); both('run-state', 'paused'); say('商品导入已暂停'); });
  job.addEventListener('sf-progress-run-resume', () => { both('run-state', 'running'); timer = setInterval(tick, 500); say('商品导入已继续'); });
  const cancel = () => { stop(); both('run-state', 'cancelled'); both('remaining', null); corner.hidden = true; place.hidden = false; say('商品导入已取消'); };
  job.addEventListener('sf-progress-run-cancel', cancel);
  notice.addEventListener('sf-progress-run-cancel', cancel);
  job.addEventListener('sf-progress-run-minimize', () => { place.hidden = true; corner.hidden = false; });
  notice.addEventListener('sf-progress-run-expand', () => { corner.hidden = true; place.hidden = false; });
  job.addEventListener('sf-progress-run-retry', (event) => { say('已重新启动商品导入'); run(event.detail?.scope === 'failed' ? TOTAL - 18 : 0); });
  job.addEventListener('sf-progress-run-close', () => { place.hidden = true; hiddenNote.hidden = false; });
  job.addEventListener('sf-progress-run-report', () => say('完整错误报告由服务器提供'));
  document.querySelector('#job-state').addEventListener('sf-button-group-change', (event) => show(event.detail?.value ?? 'running'));
  show('running');
})();
