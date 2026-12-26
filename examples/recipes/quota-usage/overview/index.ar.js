// تحسب الصفحة النسبة والنص المصاحب. يختار شريط التقدّم لونه بحسب حدّي التحذير والخطأ (80 و95). يحاكي المنزلق امتلاء مساحة التخزين فقط.

const LIMIT = 10;
const gb = (n) => n.toLocaleString('ar-SA', {maximumFractionDigits: 1});

const show = (used) => {
  const percent = Math.round((used / LIMIT) * 100);
  const left = Math.max(0, LIMIT - used);
  const valueText = `${percent} %, ${gb(used)} من ${LIMIT} غيغابايت`;
  const help = left > 0 ? `${gb(used)} من ${LIMIT} غيغابايت · متاحة ${gb(left)} غيغابايت` : 'نفدت المساحة ويتعذر حفظ ملفات جديدة';
  for (const id of ['#quota-disk', '#quota-row']) {
    const bar = document.querySelector(id);
    bar.setAttribute('value', String(percent));
    bar.setAttribute('value-text', valueText);
  }
  document.querySelector('#quota-disk-help').textContent = help;
  document.querySelector('#quota-row-help').textContent = `${gb(used)} من ${LIMIT} غيغابايت`;
};

document.addEventListener('change', (event) => {
  if (event.target.id === 'quota-used') show(Number(event.detail?.value ?? event.target.value));
});
