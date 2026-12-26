// 관리자 설정 페이지에서 각 설정 섹션은 sf-form 하나를 사용합니다. 양식은 필드 아래에 값의 출처와 ‘공통 설정 복원’을 표시합니다. 저장 중에는 ‘저장’ 버튼을 처리 중으로 표시하고, 완료 시 저장 시간을 알립니다. 변경 사항이 남은 채 페이지를 나가면 확인을 요청합니다.
const sfReady = () => (window.SF?.ready ? Promise.resolve(window.SF.ready) : new Promise((resolve) => window.addEventListener('sf-loader-init', () => resolve(window.SF), {once: true})));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 주의가 필요한 값을 저장하기 전에는 적용 결과를 설명하고 확인을 받습니다(C159 (1), (4)).
const askDanger = async () => {
  const box = document.createElement('div');
  box.innerHTML = `<sf-modal size="question" heading="주의가 필요한 변경 사항 저장?"><div slot="content">
    <sf-confirm appearance="window" status="danger" question="주의가 필요한 변경 사항 저장?"
      consequence="유지보수 모드가 켜지면 방문자에게 점검 안내가 표시됩니다’." accept-text="저장" decline-text="취소"></sf-confirm></div></sf-modal>`;
  document.body.append(box);
  const modal = box.firstElementChild;
  // open()이 내용을 페이지 끝으로 옮기기 전에 요소를 찾습니다.
  const confirm = modal.querySelector('sf-confirm');
  await window.SF.whenDefined(['modal', 'confirm']);
  modal.open();
  const accepted = await new Promise((resolve) => {
    confirm.addEventListener('sf-confirm-answer', (event) => resolve(Boolean(event.detail?.accepted)), {once: true});
    modal.addEventListener('sf-modal-close', () => resolve(false), {once: true});
  });
  modal.close();
  setTimeout(() => box.remove(), 400);
  return accepted;
};

const start = async () => {
  const SF = await sfReady();
  await SF.whenDefined(['form', 'alert-bar', 'modal', 'confirm-change']);
  const form = document.querySelector('#admin-settings-form');
  const bar = document.querySelector('#admin-settings-bar');
  const publish = document.querySelector('#admin-settings-publish');
  const change = document.querySelector('#admin-settings-change');

  // ‘저장’을 누르면 페이지가 저장을 처리하며 양식은 응답을 기다립니다.
  form.addEventListener('sf-form-submit', async (event) => {
    event.preventDefault();
    const value = event.detail.value;
    if (value.maint === true && !(await askDanger())) return;
    form.busy = true;
    await sleep(700);
    form.saved();
    docara.example.log('saved', {value, inherited: event.detail.inherited});
  });
  form.addEventListener('sf-form-reset-field', (event) => docara.example.log('reset-field', event.detail));
  form.addEventListener('sf-form-leave', (event) => docara.example.log('leave', event.detail));

  // 게시 항목의 ‘보기’는 변경 전후를 비교하고 ‘게시’는 변경 사항을 공개합니다.
  const done = () => { bar.items = []; docara.example.log('published', {}); };
  bar.addEventListener('sf-alert-bar-navigate', (event) => {
    if (event.detail?.id !== 'publish') return;
    event.preventDefault();
    publish.open();
  });
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'publish') done();
  });
  change.addEventListener('sf-confirm-change-answer', async (event) => {
    if (!event.detail?.accepted) { publish.close(); return; }
    await sleep(500);
    change.setAttribute('state', 'accepted');
    publish.close();
    done();
  });
};

start();
