const result = document.querySelector('#verification-complete-result');

// تتحقّق الصفحة من الرمز. يبلّغ المكوّن عند اكتمال إدخاله.
const checkCode = (value) => {
  result.textContent = value === '123456'
    ? `تمّ التحقّق من الرمز ${value}.`
    : `الرمز ${value} غير صحيح. راجع الرسالة.`;
};

document.addEventListener('verification:complete', (event) => {
  checkCode(event.detail.value);
});
