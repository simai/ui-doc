(async () => {
  await customElements.whenDefined('sf-alert-bar');
  const bar = document.querySelector('#phone-bar');
  bar.items = [{id: 'disk', level: 'error', text: 'نسبة امتلاء القرص 98 %: سيتعذر حفظ ملفات المواقع وقواعد بياناتها.', source: 'الخادم', action: {label: 'تحرير مساحة', href: '#disk'}}];
  bar.addEventListener('sf-alert-bar-navigate', (event) => event.preventDefault());
})();
