// The region waits with aria-busy; the spinner inside it has announce, so a
// screen reader says its label once when it appears. The log shows the role
// and live region the spinner took. After three seconds the report replaces
// the spinner and the region is no longer busy.
const initialize = async () => {
  await customElements.whenDefined('sf-spinner');
  const run = document.querySelector('#spinner-announce-run');
  const report = document.querySelector('#spinner-announce-report');
  if (!run || !report || report.dataset.exampleReady === 'true') return;
  report.dataset.exampleReady = 'true';
  run.addEventListener('click', () => {
    if (report.getAttribute('aria-busy') === 'true') return;
    const spinner = document.createElement('sf-spinner');
    spinner.setAttribute('infinite', '');
    spinner.setAttribute('announce', '');
    spinner.setAttribute('delay', '0');
    spinner.setAttribute('label', 'Готовим отчёт');
    report.setAttribute('aria-busy', 'true');
    report.replaceChildren(spinner);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const status = spinner.querySelector('[role="status"]') ?? (spinner.getAttribute('role') === 'status' ? spinner : null);
      docara.example.log('announce', {
        role: status?.getAttribute('role') ?? null,
        'aria-live': status?.getAttribute('aria-live') ?? null,
        text: status?.textContent.trim() ?? null,
      });
    }));
    setTimeout(() => {
      const done = document.createElement('span');
      done.textContent = 'Отчёт готов: продажи за неделю';
      report.replaceChildren(done);
      report.removeAttribute('aria-busy');
    }, 3000);
  });
};

initialize();
