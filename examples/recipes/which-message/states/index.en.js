document.querySelector('#many').addEventListener('click', () => {
  ['Email sent', 'Email sent', 'Contact added', 'File uploaded', 'Template saved']
    .forEach((title, index) => setTimeout(() => SF.notify({status: 'success', title}), index * 150));
});
