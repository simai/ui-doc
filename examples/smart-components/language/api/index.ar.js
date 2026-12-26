// يختار select({value}) كما تفعل الصحافة (سبب "API") ويجيب على ما فعله: تم تطبيقه أو رفضه بدون معرفة أو تغيير أو منع disabled. يفتح toggleMenu() قائمة القائمة و تبدو البحث.

const initialize = async () => {
  await Promise.all(['sf-language', 'sf-button'].map((tag) => customElements.whenDefined(tag)));
  const picker = document.querySelector('#language-api');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  const prefix = 'language-api-select-';
  for (const button of document.querySelectorAll(`sf-button[id^="${prefix}"]`)) {
    const value = button.id.slice(prefix.length);
    button.onClick(() => {
      const result = picker.select({value});
      docara.example.log(`select({value: "${value}"})`, result);
    });
  }
  document.querySelector('#language-api-toggle')?.onClick((event) => {
    event.stopPropagation();
    picker.toggleMenu();
  });
};

initialize();
