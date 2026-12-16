const field = document.querySelector('#radio-schedule-field');
const showSchedule = (visible) => { field.hidden = !visible; };

// A seleção dispara change, e o fieldset recebe o evento.
document.querySelector('#radio-schedule-group').addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});

// setChecked() não dispara change. A página atualiza o campo diretamente.
document.querySelector('#radio-schedule-draft').addEventListener('click', async () => {
  await customElements.whenDefined('sf-radio');
  document.querySelector('sf-radio[value="draft"]').setChecked(true);
  showSchedule(false);
});
