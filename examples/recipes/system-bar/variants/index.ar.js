(async () => {
  // تبدأ أعمال الصيانة 16 نوفمبر في 02:00 بتوقيت الرياض. يُخفي «مقروء» الشريط لمدة يوم,
  // وبحد أقصى حتى ساعة قبل بدء الصيانة، ثم يبقى الشريط دون زر «مقروء».
  const HOUR = 3600000;
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const first = Date.parse('2026-11-14T10:00:00+03:00');
  const work = {id: 'work', level: 'info', source: 'SIMAI', time: '2026-11-13T12:00:00+03:00',
    text: '16 نوفمبر من 02:00 حتى 03:00 بتوقيت الرياض ستُجرى صيانة مجدولة، ولن تتاح اللوحة أثناءها.'};
  await Promise.all(['sf-alert-bar', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const bar = document.querySelector('#work-bar');
  const note = document.querySelector('#work-note');
  let now = first;
  let hiddenUntil = 0;
  const render = () => {
    const soon = now >= start - HOUR;
    const visible = soon || now >= hiddenUntil;
    bar.items = visible ? [soon ? work : {...work, acknowledge: {label: 'مقروء'}}] : [];
    note.textContent = visible
      ? (soon ? 'تبقّت أقل من ساعة على الصيانة: يبقى الشريط حتى انتهائها.' : 'يظهر الشريط في جميع صفحات اللوحة.')
      : 'الشريط مخفي حتى ' + new Date(hiddenUntil).toLocaleString('ar-SA', {day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Riyadh'}) + '.';
  };
  bar.addEventListener('sf-alert-bar-acknowledge', () => {
    hiddenUntil = Math.min(now + 24 * HOUR, start - HOUR);
    render();
  });
  document.querySelector('#work-clock').addEventListener('sf-button-group-change', (event) => {
    now = first + Number(event.detail?.value ?? 0) * HOUR;
    render();
  });
  render();
})();
