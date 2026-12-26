// O script do componente transfere data-indeterminate para a propriedade do campo
// e desenha o traço. Quando a prévia não carrega o script do componente,
// o exemplo reproduz esse comportamento para manter o estado visível.
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
