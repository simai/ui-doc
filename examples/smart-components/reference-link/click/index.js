// onClick subscribes to the ordinary click on the tag. Here the handler keeps
// the example in place and writes the address into the log; a page would
// usually let the browser follow the link.
const initialize = async () => {
  await customElements.whenDefined('sf-reference-link');
  const link = document.querySelector('#reference-link-click');
  if (!link || link.dataset.exampleReady === 'true') return;
  link.dataset.exampleReady = 'true';
  link.onClick((event) => {
    event.preventDefault();
    docara.example.log('click', {href: link.getAttribute('href')});
  });
};

initialize();
