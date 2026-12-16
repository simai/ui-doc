const delivery = {kazan: 'غدًا', moscow: 'بعد يومين', ufa: 'بعد ثلاثة أيام'};
const result = document.querySelector('#dropdown-change');

// ترسل القائمة القيمة والتسمية وجميع القيم المختارة.
document.querySelector('.sf-dropdown').addEventListener('change', (event) => {
  const {value, label} = event.detail;
  result.textContent = value ? `${label}: موعد التوصيل ${delivery[value]}` : 'لم تختر مدينة';
});
