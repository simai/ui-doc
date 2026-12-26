// カードは実際のドキュメントページへとつながります。例では、プレスがここに留まります。リクエストは、そのページが独自のルーターを持つため、キャンセルされます。
document.querySelectorAll('sf-pager').forEach((pager) => {
  if (pager.dataset.exampleReady === 'true') return;
  pager.dataset.exampleReady = 'true';
  pager.addEventListener('sf-pager-navigate', (event) => event.preventDefault());
});
