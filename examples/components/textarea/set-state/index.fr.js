const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Textarea', () => {
  const field = document.querySelector('textarea[name="comment"]');
  const result = document.querySelector('#textarea-result');
  const hint = 'Que doit savoir le livreur ?';

  // La page vérifie le texte. Le composant affiche l’erreur dans son message d’aide.
  const check = () => {
    const short = field.value.trim().length < 10;
    SF.Textarea.setState(field, short
      ? {error: true, errorMessage: 'Saisissez au moins dix caractères'}
      : {error: false, errorMessage: hint});
    return !short;
  };

  document.querySelector('#textarea-check').addEventListener('click', () => {
    result.textContent = check() ? 'Commentaire reçu.' : '';
  });
  field.addEventListener('input', () => {
    if (field.closest('.sf-textarea').classList.contains('error')) check();
  });
}));
