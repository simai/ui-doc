---
title: "창과 패널"
description: "모달, 패널, 메뉴, 알림이 레이어 스택을 공유하는 방식과 포커스 관리, 닫기 요청, 사용자 확인을 설명합니다."
---

# 창과 패널

모달 창, 사이드 패널, 팝오버, 메뉴, 드롭다운, 알림은 페이지 위에 표시됩니다. SIMAI Framework 코어는 이들을 하나의 레이어 스택에서 관리합니다. 여기서는 포커스 이동, 레이어가 닫힌 이유, 조합 규칙에서 사용자에게 확인을 요청하는 방법을 살펴봅니다.

## 하나의 스택

페이지 위에 표시되는 각 컴포넌트는 **문서의 공용 레이어 스택**에 등록하고 다음 속성을 선언합니다.

```json
"layer": {"kind": "modal", "locks-page": true, "traps-focus": true}
```

| 필드 | 의미 |
|:---|:---|
| `kind` | `modal`은 모달 창, `panel`은 패널, `surface`는 팝오버, `toast`는 알림입니다. |
| `locks-page` | 페이지 스크롤을 잠급니다. |
| `traps-focus` | 포커스가 레이어 안에 머물게 합니다. |

- 스택은 열린 순서에 따라 공통 토큰 척도에서 각 레이어의 z-index를 할당합니다. 마지막으로 연 레이어가 맨 위에 놓입니다.
- 맨 위 레이어만 Escape, 바깥쪽 클릭, Tab을 처리합니다. 아래쪽 레이어는 이 입력에 반응하지 않습니다.

## 포털에서 호스트의 설정 유지하기

포털을 통해 호스트 바깥(`body`의 끝)에 렌더링되는 레이어도 다음 설정을 유지합니다.

- 호스트에 적용된 `lang`과 `dir`
- 테마를 지정한 가장 가까운 상위 요소의 테마
- 호스트가 공개한 CSS 변수의 계산값

따라서 레이어는 호스트 위치에서와 같은 모양과 언어를 사용합니다. `locks-page`를 선언했다면 페이지 스크롤도 잠급니다.

## 포커스

`traps-focus`를 선언한 레이어는 다음과 같이 동작합니다.

- 열릴 때 포커스를 레이어 안으로 옮깁니다.
- 맨 위에 있는 동안 Tab과 Shift+Tab으로 이동해도 포커스가 레이어 안에 머뭅니다.
- 닫을 때는 열기 직전에 활성 상태였던 요소로 포커스를 돌려줍니다. 그 요소가 사라졌으면 새로 맨 위에 놓인 레이어, 가장 가까운 페이지 랜드마크, `body` 순서로 대상을 찾습니다.

맨 위가 아닌 레이어가 닫힐 때는 포커스를 옮기지 않습니다.

## 닫기 요청과 사유

레이어는 닫히기 전에 **취소할 수 있는 요청** `<태그>-close {reason, unsaved}`를 보냅니다. 닫힌 뒤에는 `<태그>-closed {reason}` 이벤트로 결과를 알립니다.

| `reason` | 레이어를 닫은 동작 |
|:---|:---|
| `close` | 레이어 자체의 닫기 버튼 |
| `escape` | Escape 키 |
| `outside` | 배경이나 레이어 바깥 클릭 |
| `cancelled` | 명시적인 취소 동작 |
| `api` | 규칙이나 스크립트가 호출한 동작 |

- `unsaved`는 레이어의 동명 설정값입니다. 페이지에서 직접 설정하거나 폼의 변경 여부를 나타내는 키에 연결합니다.
- `dismissible: false`이면 `escape`와 `outside`로 닫을 수 없습니다. 명시적인 닫기 동작은 계속 사용할 수 있습니다.
- 패널에서 `cancel`을 실행하면 `close {reason: cancelled}`로 처리합니다.

```js
const panel = document.querySelector('#record');
panel.addEventListener('sf-drawer-close', (event) => {
  if (event.detail.unsaved && !confirm('닫으시겠습니까? 입력한 내용은 저장되지 않습니다.')) {
    event.preventDefault();
  }
});
```

## 사용자 확인

규칙의 `ask` 단계는 레이어를 열고 닫힐 때까지 기다립니다. 응답 형식은 `{accepted, reason, value}`입니다.

- `accepted`는 레이어의 확인 동작을 실행했을 때만 참입니다. 푸터의 `confirm` 역할 또는 `data-sf-action="<id>.confirm"` 버튼이 해당합니다.
- 응답은 사유의 흐름을 유지한 채 단계의 키에 저장됩니다. 다음 단계에서 `{"check": {"left": {"key": "answer.accepted"}, "op": "yes"}}`와 같이 결과를 검사할 수 있습니다.

```html
<sf-modal id="ask-delete" heading="레코드를 삭제하시겠습니까?">
  <p slot="content">삭제한 레코드는 복구할 수 없습니다.</p>
  <div slot="footer" class="flex gap-1/2">
    <button type="button" class="sf-button sf-button--danger sf-button--size-1" data-sf-action="ask-delete.confirm">
      <span class="sf-button-text-container">삭제</span>
    </button>
    <button type="button" class="sf-button sf-button--outline sf-button--on-surface sf-button--size-1" data-sf-action="ask-delete.close">
      <span class="sf-button-text-container">취소</span>
    </button>
  </div>
</sf-modal>
```

## 함께 보기

- [규칙](/ko/guide/smart-components/rules/)에서 `ask` 사용 예제를 살펴보세요.
- [페이지에서 사용하기](/ko/guide/smart-components/page/)에서 취소 가능한 요청과 `data-sf-action`을 확인하세요.
- [접근성](/ko/guide/smart-components/accessibility/)에서 키보드 동작을 확인하세요.
