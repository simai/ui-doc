// One name for the whole group: the form sends every checked value under
// notifications[]. The button writes that list into the log.
const initialize = async () => {
  await customElements.whenDefined('sf-checkbox');
  const form = document.querySelector('#checkbox-group-form');
  if (!form || form.dataset.exampleReady === 'true') return;
  form.dataset.exampleReady = 'true';
  // The example frame may not submit forms, so the button reads the form
  // itself: FormData is what a submit would send.
  document.querySelector('#checkbox-group-save').addEventListener('click', () => {
    docara.example.log('FormData', {'notifications[]': new FormData(form).getAll('notifications[]')});
  });
};

initialize();
