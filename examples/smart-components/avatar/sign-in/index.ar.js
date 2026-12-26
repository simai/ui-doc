// يرى الضيف زرًا واحدًا في نفس المكان. بعد sign-in ، تضع الصفحة الصورة الرمزية هناك ؛ يحافظ الرأس على ارتفاعه لأن كلاهما بحجم 1/2.
const initialize = async () => {
  const root = document.querySelector('[data-solution-user="guest"]');
  if (!root || root.dataset.exampleReady === 'true') return;
  root.dataset.exampleReady = 'true';
  await Promise.all(['sf-button', 'sf-avatar'].map((tag) => customElements.whenDefined(tag)));
  const slot = root.querySelector('[data-user-slot]');
  const result = root.querySelector('[data-user-result]');

  const showGuest = () => {
    slot.innerHTML = '<sf-button size="1/2" appearance="outline" scheme="on-surface" text="تسجيل الدخول" data-user-sign-in></sf-button>';
    result.textContent = 'للزائر: يظهر في الترويسة زرّ «تسجيل الدخول».';
  };
  const showPerson = () => {
    slot.innerHTML = '<sf-avatar text="ل ب" hue="auto" size="1/2" aria-label="آنا بيلوفا, قائمة المستخدم" data-user-avatar></sf-avatar>'
      + '<sf-button size="1/2" appearance="ghost" scheme="on-surface" text="تسجيل الخروج" data-user-sign-out></sf-button>';
    result.textContent = 'التوقيع: الصورة الرمزية تستبدل الزر.';
  };

  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-user-sign-in]')) showPerson();
    else if (event.target.closest('[data-user-sign-out]')) showGuest();
  });
};

initialize();
