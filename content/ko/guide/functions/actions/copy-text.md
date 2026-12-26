---
title: "텍스트 복사"
description: "SF.copyText로 텍스트를 클립보드에 복사합니다. 브라우저에서 Clipboard API를 사용할 수 없으면 대체 방식으로 복사를 시도합니다."
---

# 텍스트 복사

`SF.copyText`는 키, 링크, 주문 번호 같은 텍스트를 클립보드에 복사합니다. 보안 연결, 프레임 또는 브라우저 정책 때문에 Clipboard API를 사용할 수 없으면 다른 방식으로 복사를 시도합니다. 호출 결과로 성공한 방식이나 실패 원인을 확인할 수 있습니다. [복사 버튼](/ko/smart/actions/copy-button/)과 [클립보드 컴포넌트](/ko/components/actions/clipboard/)도 이 함수를 사용합니다.

## 호출 방법

```js
try {
  const how = await SF.copyText('INV-2041'); // 'native' 또는 'legacy'
} catch (error) {
  // 텍스트를 선택하고 사용자에게 복사 단축키를 안내합니다.
}
```

| 매개변수 | 동작 |
|:---|:---|
| `text` | 클립보드에 복사할 텍스트입니다. |
| `{document}` | 복사를 실행할 문서입니다. 요소가 다른 창에 있으면 `element.ownerDocument`를 전달하세요. |

프로미스는 Clipboard API로 복사하면 `'native'`, 임시로 숨긴 입력란을 사용하면 `'legacy'`로 이행됩니다. 임시 입력란은 복사 직후 제거됩니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

버튼을 눌러 청구서 번호를 복사하세요. 로그에서 복사 방식을 확인하고 아래 입력란에 번호를 붙여 넣어 보세요.

:::example {id="guide/functions/copy-text" label="텍스트 복사" preview=sandbox log_console=true}
:::

## 주의할 점

- 두 방식 모두 실패하면 프로미스가 거부됩니다. 오류 메시지는 `copy_unsupported`이거나, 브라우저에서 복사를 차단했을 때는 `NotAllowedError`, `SecurityError` 등의 오류가 전달됩니다. 복사 버튼처럼 원본 텍스트를 선택하고 Ctrl+C를 누르도록 안내할 수 있습니다.
- 브라우저에서 사용자 동작에 따른 복사를 허용하도록 클릭 처리기 안에서 함수를 호출하세요.
- 대문자로 시작하는 `SF.Clipboard`는 클래스 기반 컴포넌트의 스크립트입니다.

## 사용자 정의 버튼에서 결과 표시하기

`SF.copyFeedback`은 복사를 실행하고 상태와 안내 문구를 관리합니다. 사용자 정의 컨트롤은 이 값을 받아 결과를 표시합니다. 일반 버튼에는 `data-sf-copy` 또는 `data-sf-copy-target` 속성만 추가해도 됩니다. [복사 버튼](/ko/smart/actions/copy-button/)을 참고하세요.

```js
const feedback = SF.copyFeedback.create({
  onPhase: (phase, message) => {
    // pending에서 success 또는 error로 전환되고 2초 뒤 idle로 돌아갑니다.
    button.dataset.phase = phase;
    status.textContent = message;
  },
});
button.addEventListener('click', async () => {
  const result = await feedback.run({
    read: () => SF.copyFeedback.readText(document.querySelector('#key')),
    element: () => document.querySelector('#key'),
    node: button,
  });
  // {outcome: 'applied', text, method} 또는 {outcome: 'refused', reason}
});
```

브라우저가 복사를 거부하면 `run()`이 원본을 선택합니다. `onPhase`는 Ctrl+C(Mac에서는 ⌘C)를 안내하는 문구를 받습니다. 복사 중에 다시 `run()`을 호출하면 `{outcome: 'refused', reason: 'busy'}`를 반환합니다.

## 관련 문서

- [복사 버튼](/ko/smart/actions/copy-button/) — 복사 완료 표시가 있는 컴포넌트입니다.
- [본문의 코드 복사](/ko/guide/functions/actions/code-copy/) — 문단 안의 코드를 클릭해 복사합니다.
