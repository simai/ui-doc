// chunk() добавляет строку. Панель прокручивается, только если читатель в конце вывода.
// Страница может перехватить скачивание и отдать собственный файл.
const initialize = async () => {
  await customElements.whenDefined('sf-progress-run');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const run = document.querySelector('#run-output');
  run.addEventListener('sf-progress-run-toggle', (event) => docara.example.log('sf-progress-run-toggle', event.detail));
  run.addEventListener('sf-progress-run-download', (event) => {
    event.preventDefault();
    docara.example.log('sf-progress-run-download', event.detail);
  });
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    run.chunk({text: `Упаковано файлов: ${count * 40}\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
