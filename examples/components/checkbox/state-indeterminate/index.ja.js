// コンポーネントのスクリプトは data-indeterminate を input のプロパティに反映し、横線を表示します。スクリプトを読み込まないプレビューではサンプル側が同じ処理を行います。
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
