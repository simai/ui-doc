// Le script du composant reporte data-indeterminate sur la propriété de l’entrée
// et affiche le tiret. Lorsque l’aperçu se charge sans ce script, l’exemple
// applique lui-même cet état pour le rendre visible.
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
