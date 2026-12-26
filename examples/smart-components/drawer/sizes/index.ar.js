// يفتح كل زر لوحته مع open(): تأتي الألواح الأربعة من نفس الحافة ، لذلك تقارن عروضها جنبًا إلى جنب. المثال يرسم على عرض سطح المكتب (1280): في إطار أضيق من 44rem ، كل لوحة جانبية هي الشاشة بأكملها ، كما هو الحال على الهاتف ، والأحجام الأربعة تبدو متشابهة.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['drawer']);
  for (const button of document.querySelectorAll('[data-size-panel]')) {
    const drawer = document.getElementById(button.dataset.sizePanel);
    button.addEventListener('click', () => {
      // لوحة واحدة في وقت واحد: واحد مفتوح قبل أن يغلق أولا.
      for (const other of document.querySelectorAll('sf-drawer[open]')) if (other !== drawer) other.close();
      drawer.toggle();
    });
  }
};

start();
