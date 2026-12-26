// 前两个文件有固定地址，浏览器直接下载。第三个文件按需生成：应用设置 state="preparing"，生成后设置大小、href 和 state="ready"，随后组件下载一次。
const initialize = async () => {
  await customElements.whenDefined('sf-file-download');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
  const act = document.querySelector('#download-file-act');
  document.addEventListener('sf-file-download-download', (event) => {
    docara.example.log('sf-file-download-download', event.detail);
    if (event.target.closest('sf-file-download') !== act || act.getAttribute('href')) return;
    event.preventDefault();
    act.setAttribute('state', 'preparing');
    setTimeout(() => {
      const text = '日期;单据;金额（元）\n2026-11-01;发票 1042;44000\n2026-11-05;付款;44000\n';
      const file = new Blob([text], {type: 'text/csv;charset=utf-8'});
      // 应用已知生成文件的大小。设置 file-size 后，组件无需另行查询。
      act.setAttribute('file-size', `${file.size} 字节`);
      act.setAttribute('href', URL.createObjectURL(file));
      act.setAttribute('state', 'ready');
    }, 1200);
  });
};

initialize();
