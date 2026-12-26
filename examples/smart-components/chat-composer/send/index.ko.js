// 호스트는 메시지를 전송하고 수락되었을 때만 입력을 지웁니다. 여기서는 잠시
// 대기해 전송을 흉내 내며 파일 업로드도 같은 방식으로 동작합니다.
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const initialize = async () => {
  await customElements.whenDefined('sf-chat-composer');
  const composer = document.querySelector('#chat-composer-send');
  const sent = document.querySelector('#chat-composer-sent');
  if (!composer || composer.dataset.exampleReady === 'true') return;
  composer.dataset.exampleReady = 'true';
  let files = [];
  let count = 0;

  const send = async (text, ids) => {
    await pause(400);
    // 메시지 요소가 아직 페이지에 없으므로 Loader에 로드를 요청합니다.
    await window.SF.Loader.ensure(['sf-chat-message']);
    await customElements.whenDefined('sf-chat-message');
    const message = document.createElement('sf-chat-message');
    message.setAttribute('template', 'person');
    count += 1;
    message.message = {id: count, body: text, authorName: '당신은', files: files.filter((file) => ids.includes(file.id)).map((file) => ({id: file.id, name: file.name, size: file.bytes, state: 'ready'}))};
    message.display = {own: true, first: true, last: true};
    sent.append(message);
    return true;
  };

  composer.addEventListener('sf-chat-composer-submit', async (event) => {
    event.preventDefault();
    if (await send(event.detail.text, event.detail['attachment-ids'])) {
      files = [];
      composer.clear();
    }
  });
  composer.addEventListener('sf-chat-composer-attach', async (event) => {
    const added = event.detail.files.map((file, index) => ({localId: `f${count}-${index}-${file.name}`, name: file.name, bytes: file.size, progress: 0.3, error: ''}));
    files = [...files, ...added];
    composer.files = files;
    await pause(600);
    files = files.map((file) => (added.includes(file) ? {...file, id: `att_${file.localId}`, progress: null} : file));
    composer.files = files;
  });
  composer.addEventListener('sf-chat-composer-detach', (event) => {
    files = files.filter((file) => file.id !== event.detail.id);
    composer.files = files;
  });
};

initialize();

// 이 예제에만 필요합니다. 문서 프레임에서 폼 전송이
// 허용되지 않으면 브라우저가 submit 이벤트를 발생시키지 않아 전송
// 버튼이 입력 필드에 닿지 않습니다(Enter는 폼 없이도 전송합니다).
// 사이트에서 브라우저가 하는 것처럼 버튼을 누를 때 폼에
// submit을 요청합니다. 실제 사이트에는 이 코드가 필요하지 않습니다.
const composerForSubmit = document.querySelector('#chat-composer-send');
if (composerForSubmit && composerForSubmit.dataset.submitShim !== 'true') {
  composerForSubmit.dataset.submitShim = 'true';
  composerForSubmit.addEventListener('click', (event) => {
    if (!event.target.closest('button[type="submit"]')) return;
    event.preventDefault();
    composerForSubmit.querySelector('form')?.dispatchEvent(new Event('submit', {cancelable: true}));
  }, true);
}
