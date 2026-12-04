// chunk() acrescenta texto à saída. O painel acompanha a última linha enquanto a pessoa estiver no fim. A página pode cancelar a solicitação de download para fornecer seu próprio arquivo. O evento de alternância indica a abertura ou o fechamento do painel.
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
    run.chunk({text: `Arquivos compactados: ${count * 40}\n`});
    if (count === 30) clearInterval(timer);
  }, 600);
};

initialize();
