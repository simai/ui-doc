const field = document.querySelector('#radio-schedule-field');
const showSchedule = (visible) => { field.hidden = !visible; };

// Die Benutzerauswahl löst change aus. Der Listener sitzt am fieldset.
document.querySelector('#radio-schedule-group').addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});

// setChecked() löst kein change aus. Deshalb aktualisiert die Seite das Feld selbst.
document.querySelector('#radio-schedule-draft').addEventListener('click', async () => {
  await customElements.whenDefined('sf-radio');
  document.querySelector('sf-radio[value="draft"]').setChecked(true);
  showSchedule(false);
});
