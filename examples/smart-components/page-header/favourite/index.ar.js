// يظهر النجم فقط ما حفظه "الخادم": الصفحة تلغي التبديل ، وتنتظر الإجابة وتضع النجمة نفسها. هنا الخادم هو وقفة.
const saveFavourite = (on) => new Promise((resolve) => setTimeout(() => resolve(on), 500));

const initialize = async () => {
  await customElements.whenDefined('sf-header-page');
  const header = document.querySelector('#page-header-favourite');
  const state = document.querySelector('#page-header-favourite-state');
  if (!header || header.dataset.exampleReady === 'true') return;
  header.dataset.exampleReady = 'true';

  header.addEventListener('sf-header-page-toggle', async (event) => {
    event.preventDefault();
    state.textContent = 'الادخار…';
    const saved = await saveFavourite(event.detail.on);
    header.setAttribute('star', saved ? 'on' : 'off');
    state.textContent = saved ? 'المحفوظة على الخادم: صفحة تضاف إلى المفضلة.' : 'المحفوظة على الخادم: صفحة إزالتها من المفضلة.';
  });
};

initialize();
