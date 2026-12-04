// 공유 파일은 다른 참여자에게도 사라지므로 그 행에서 확인합니다. 휴지통 아이콘을 누르면 행에 확인 문구가 나타납니다. ‘삭제’는 빨간색으로 표시하고 ‘취소’는 행을 복원한 뒤 포커스를 휴지통 아이콘으로 돌립니다. ‘파일 복구’는 예제를 처음 상태로 되돌립니다.
const initialize = async () => {
  // sf-confirm은 필요할 때 생성됩니다. 로더는 요소가 나타나면 등록합니다.
  const body = document.querySelector('#shared-files');
  const reset = document.querySelector('#shared-reset');
  if (!body || body.dataset.exampleReady === 'true') return;
  body.dataset.exampleReady = 'true';
  const rows = body.innerHTML;

  const ask = (row) => {
    const saved = row.innerHTML;
    const cell = document.createElement('td');
    cell.colSpan = 3;
    const confirm = document.createElement('sf-confirm');
    confirm.setAttribute('question', `삭제 «${row.dataset.name}»? 모든 프로젝트 참여자의 화면에서 파일이 사라집니다.`);
    confirm.setAttribute('confirm-id', row.dataset.file);
    confirm.setAttribute('accept-text', '삭제');
    confirm.setAttribute('status', 'danger');
    confirm.setAttribute('size', '1/2');
    cell.append(confirm);
    row.replaceChildren(cell);
    confirm.addEventListener('sf-confirm-answer', (event) => {
      if (!event.detail.accepted) {
        row.innerHTML = saved;
        row.querySelector('sf-button-icon')?.focus();
        return;
      }
      setTimeout(() => {
        confirm.state = 'accepted';
        setTimeout(() => { row.remove(); reset.hidden = false; }, 1200);
      }, 600);
    });
  };

  body.addEventListener('click', (event) => {
    const row = event.target.closest('sf-button-icon')?.closest('tr[data-file]');
    if (row) ask(row);
  });
  reset.addEventListener('click', () => {
    body.innerHTML = rows;
    reset.hidden = true;
  });
};

initialize();
