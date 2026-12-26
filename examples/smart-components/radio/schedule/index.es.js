const field = document.querySelector('#radio-schedule-field');
const showSchedule = (visible) => { field.hidden = !visible; };

// La elección de la persona envía el cambio, escuchado en el fieldset.
document.querySelector('#radio-schedule-group').addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});

// setChecked() no envía ningún cambio, por lo que la página actualiza su propio campo.
document.querySelector('#radio-schedule-draft').addEventListener('click', async () => {
  await customElements.whenDefined('sf-radio');
  document.querySelector('sf-radio[value="draft"]').setChecked(true);
  showSchedule(false);
});
