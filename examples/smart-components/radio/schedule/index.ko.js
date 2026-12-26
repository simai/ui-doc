const field = document.querySelector('#radio-schedule-field');
const showSchedule = (visible) => { field.hidden = !visible; };

// 사용자가 선택하면 fieldset에서 change를 받습니다.
document.querySelector('#radio-schedule-group').addEventListener('change', (event) => {
  showSchedule(event.target.value === 'later');
});

// setChecked()는 change를 보내지 않으므로 페이지에서 연결된 필드를 갱신합니다.
document.querySelector('#radio-schedule-draft').addEventListener('click', async () => {
  await customElements.whenDefined('sf-radio');
  document.querySelector('sf-radio[value="draft"]').setChecked(true);
  showSchedule(false);
});
