// —  يسأل sf-list-timeline-load-more؛ المضيف يحدد التحميل، يذيل الصفحة التالية إلى items ويمسح has-more عندما لا يكون هناك أي شيء. رابط العنوان يطلب sf-list-timeline-navigate أولاً؛ هنا يتم إلغاؤه.
const OLDER = [
  {id: 'php', time: '2026-10-20T15:30:00+03:00', icon: 'tune', title: 'PHP 8.3 تمكين للموقع', actor: 'ليلى'},
  {id: 'server', time: '2026-10-19T09:00:00+03:00', status: 'success', title: 'خادم متصل بلوحة التحكم', actor: 'المثبت'},
];

const initialize = async () => {
  await customElements.whenDefined('sf-list-timeline');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const timeline = document.querySelector('#timeline-overview');
  timeline.addEventListener('sf-list-timeline-navigate', (event) => {
    event.preventDefault();
    docara.example.log('sf-list-timeline-navigate', event.detail);
  });
  timeline.addEventListener('sf-list-timeline-load-more', (event) => {
    docara.example.log('sf-list-timeline-load-more', event.detail);
    timeline.loading = true;
    setTimeout(() => {
      timeline.items = [...timeline.items, ...OLDER];
      timeline.loading = false;
      timeline.hasMore = false;
    }, 800);
  });
};

initialize();
