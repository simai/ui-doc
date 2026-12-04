// 组件脚本将 data-indeterminate 写入输入元素相应的属性并绘制短横线。如果预览中未加载组件脚本，示例会执行同样的操作以显示半选状态。
document.querySelectorAll('input[data-indeterminate]').forEach((input) => {
  if (window.SF?.Checkbox?.setState) {
    window.SF.Checkbox.setState(input, {checked: false, indeterminate: true});
    return;
  }
  input.indeterminate = true;
  const icon = input.parentElement?.querySelector('.sf-icon');
  if (icon && icon.textContent === '') icon.textContent = 'remove';
});
