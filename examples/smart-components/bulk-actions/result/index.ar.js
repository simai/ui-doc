const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['bulk-actions']);
  const bar = document.querySelector('#bulk-run');

  bar.addEventListener('sf-bulk-actions-action', async (event) => {
    const {id, count} = event.detail;
    // المدى القصير يظهر تقدمه في شريط.
    for (let done = 1; done <= count; done += 1) {
      bar.progress({done, total: count});
      await wait(150);
    }
    // فشل items البقاء selected; شريط يقدم  —   —  و  —   — .
    bar.result({id, ok: count - 2, failed: [
      {id: 'p3', text: 'مستودع', reason: 'الصفحة الرئيسية مفقود'},
      {id: 'p5', text: 'مدونة', reason: 'لا يوجد إذن لهذا القسم'},
    ]});
    bar.count = 2;
  });
  bar.addEventListener('sf-bulk-actions-clear', () => {
    bar.count = 12; // the example keeps its rows selected
  });
};

start();
