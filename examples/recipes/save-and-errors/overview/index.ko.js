(async () => {
  await Promise.all(['sf-tabs', 'sf-input', 'sf-button', 'sf-segmented'].map((tag) => customElements.whenDefined(tag)));
  const $ = (selector) => document.querySelector(selector);
  const tabs = $('#record-tabs');
  const save = $('#save');
  const dirty = $('#dirty');
  const fields = ['#f-title', '#f-slug', '#f-seo-title', '#f-seo-desc', '#f-group'];
  const tabItems = [{id: 'main', label: '기본 설정'}, {id: 'seo', label: '검색'}, {id: 'access', label: '접근 권한'}];
  let answer = 'ok';

  const clear = () => {
    $('#summary').replaceChildren();
    fields.forEach((id) => { $(id).removeAttribute('invalid'); $(id).removeAttribute('error-message'); });
    tabs.items = tabItems.map((item) => ({...item}));
  };
  const fieldError = (id, message) => { $(id).setAttribute('invalid', ''); $(id).setAttribute('error-message', message); };
  const summary = (status, heading, text, actions) => {
    const alert = document.createElement('sf-alert');
    alert.setAttribute('status', status);
    alert.setAttribute('heading', heading);
    alert.setAttribute('supporting-text', text);
    alert.setAttribute('action-text', actions[0][0]);
    alert.setAttribute('action', actions[0][1]);
    if (actions[1]) { alert.setAttribute('secondary-action-text', actions[1][0]); alert.setAttribute('secondary-action', actions[1][1]); }
    alert.addEventListener('sf-alert-action', (event) => {
      const action = event.detail?.action;
      if (action === 'first') tabs.goToError();
      if (action === 'mine') { clear(); send('ok'); }
      if (action === 'theirs') clear();
    });
    $('#summary').replaceChildren(alert);
    // 알림의 호스트에는 테두리가 없습니다. 포커스는 테두리를 가진 .sf-alert에 둡니다.
    const focusBox = () => {
      const box = alert.querySelector('.sf-alert');
      if (!box) return requestAnimationFrame(focusBox);
      box.tabIndex = -1;
      box.focus();
    };
    focusBox();
  };

  function send(mode = answer) {
    save.setAttribute('loading', '');
    setTimeout(() => {
      save.removeAttribute('loading');
      clear();
      if (mode === 'errors') {
        fieldError('#f-slug', '영문자, 숫자, 하이픈만 허용됩니다.');
        fieldError('#f-seo-title', '84 짧은 - 짧은 - 짧은 70.');
        fieldError('#f-seo-desc', '검색에 대한 설명을 작성하십시오..');
        tabs.items = [{id: 'main', label: '기본 설정', errors: 1}, {id: 'seo', label: '검색', errors: 2}, {id: 'access', label: '접근 권한'}];
        summary('error', '저장되지 않음: 3 개 오류', '‘기본’과 ‘검색’에 대한 오류’.', [['첫 번째 오류로 이동', 'first']]);
        return;
      }
      if (mode === 'conflict') {
        summary('warning', '앨범은 안나 코토바가 변경한 것입니다. 14:32', '변경 사항을 저장하지 못했습니다. 입력한 내용은 양식에 남아 있습니다.', [['다른 사용자의 버전 보기', 'theirs'], ['내 버전 저장', 'mine']]);
        return;
      }
      if (mode === 'offline') {
        dirty.hidden = false;
        SF.notify({status: 'error', title: '연결이 끊겨 저장하지 못했습니다', text: '입력한 내용은 양식에 남아 있습니다.', duration: 0, action: {label: '다시 시도', onSelect: () => send()}});
        return;
      }
      dirty.hidden = true;
      SF.notify({status: 'success', title: '저장됨', action: {label: '취소', onSelect: () => {}}});
    }, 1200);
  }

  save.addEventListener('click', () => send());
  $('#cancel').addEventListener('click', () => { clear(); dirty.hidden = true; });
  tabs.addEventListener('input', () => { dirty.hidden = false; });
  $('#answer').addEventListener('sf-button-group-change', (event) => { answer = event.detail?.value ?? answer; clear(); });
})();
