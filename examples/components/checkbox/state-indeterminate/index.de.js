// Das Komponentenskript überträgt data-indeterminate in die Eigenschaft des Eingabefelds und
// zeichnet den Strich. Läuft die Vorschau ohne das Komponentenskript,
// übernimmt das Beispiel diese Aufgabe, damit der Zustand sichtbar bleibt.
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
