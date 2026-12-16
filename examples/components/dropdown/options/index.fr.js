// Le composant recrée les étiquettes après chaque sélection.
document.querySelectorAll('.sf-dropdown--tag').forEach((champ) => {
  const localiserSuppression = () => {
    champ.querySelectorAll('[data-role="remove-tag"][aria-label^="Remove "]').forEach((bouton) => {
      const libelle = bouton.getAttribute('aria-label').slice('Remove '.length);
      bouton.setAttribute('aria-label', 'Retirer ' + libelle);
    });
  };
  localiserSuppression();
  new MutationObserver(localiserSuppression).observe(champ, {childList: true, subtree: true});
});
