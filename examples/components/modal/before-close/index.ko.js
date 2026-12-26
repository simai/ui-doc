const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('Modal', (Modal) => {
  if (Modal.registry.has('edit-profile')) return;
  let savedName = '김민지';

  const form = document.createElement('div');
  form.className = 'flex flex-col gap-2';
  form.innerHTML = `
    <label class="sf-input sf-input--size-1 sf-input--bordered flex flex-col"><span class="sf-input-label flex"><span class="sf-input-text">이름</span></span><span class="sf-input-field items-cross-center transition flex"><input type="text" name="name" autocomplete="name"></span></label>
    <p class="m-0 color-error" role="status"></p>`;
  const input = form.querySelector('input');
  const warning = form.querySelector('[role="status"]');
  input.value = savedName;

  const button = (label, look) => {
    const node = document.createElement('button');
    node.type = 'button';
    node.className = `sf-button ${look} sf-button--size-1`;
    node.innerHTML = `<span class="sf-button-text-container">${label}</span>`;
    return node;
  };
  const save = button('저장', 'sf-button--default sf-button--primary');
  const discard = button('저장하지 않기', 'sf-button--ghost sf-button--on-surface');

  const modal = new Modal({
    id: 'edit-profile',
    param: {container: '#modal-unsaved-box', title: '프로필', size: 'form', contentNodes: [form], footerNodes: [save, discard]},
  });

  const formHasChanges = () => input.value !== savedName;

  // 닫기 버튼, Escape, 배경 클릭, close() 모두 닫기 전 확인을 거칩니다.
  document.addEventListener('modal:before-close', (event) => {
    if (event.detail.id === 'edit-profile' && formHasChanges()) {
      event.preventDefault();
      warning.textContent = '저장하지 않은 변경 사항이 있습니다. 저장하거나 ‘저장하지 않음’을 선택하세요.';
    }
  });
  document.addEventListener('modal:after-open', (event) => {
    if (event.detail.id === 'edit-profile') warning.textContent = '';
  });

  save.addEventListener('click', () => {
    savedName = input.value;
    document.querySelector('#modal-unsaved-name').textContent = `프로필 이름: ${savedName}`;
    modal.close();
  });
  discard.addEventListener('click', () => {
    input.value = savedName;
    modal.close();
  });
}));
