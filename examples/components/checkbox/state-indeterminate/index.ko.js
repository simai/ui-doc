// 컴포넌트가 data-indeterminate를 입력 요소 프로퍼티에 복사하고
// 부분 선택 표시를 그립니다. 스크립트 없는 미리보기에서는
// 예제에서 같은 처리를 하여 상태가 표시되도록 합니다.
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
