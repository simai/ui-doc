// El componente pasa data-indeterminate a la propiedad del campo y dibuja la raya.
// Si el script del componente no está disponible en la vista previa,
// el ejemplo reproduce ese comportamiento para mostrar el estado.
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
