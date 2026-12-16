// الصفوف: name في البداية ، والتحكم في النهاية - خيارات قصيرة على التوالي ، مفتاح ، شريط تمرير. كل شيء ينظر إليه في وقت واحد.

const initialize = async () => {
  await customElements.whenDefined('sf-settings');
  if (document.body.dataset.exampleReady === 'true') return;
  document.body.dataset.exampleReady = 'true';
};

initialize();
