---
title: "본문의 코드 복사"
description: "SF.codeCopy로 문단 안의 코드를 클릭하거나 키보드로 복사하고 결과를 코드 옆에 표시합니다."
---

# 본문의 코드 복사

본문에서 읽은 이벤트 이름, 명령어, 주소를 그대로 코드에 붙여 넣어야 할 때가 있습니다. 컨테이너에 `data-sf-code-copy` 속성을 추가하면 안쪽 문단의 각 `<code>`가 복사 버튼처럼 동작합니다. 클릭하거나 Enter를 누르면 코드가 복사되고 옆에 잠시 복사 완료 메시지가 나타납니다. 이 문서도 같은 기능을 사용합니다. 스크립트에서 직접 복사하거나 어떤 코드가 복사 대상인지 확인하려면 `SF.codeCopy`를 사용하세요.

## 호출 방법

```html
<article data-sf-code-copy>
  <p>버튼을 누르면 <code>sf-button-press</code> 이벤트가 발생합니다.</p>
</article>
```

```js
await SF.codeCopy.copy(code);  // 복사되면 true
SF.codeCopy.isCopyable(code);  // 클릭으로 복사할 수 있는지 확인
SF.codeCopy.refresh(root);     // root 안의 복사 대상 갱신
```

| 멤버 | 동작 |
|:---|:---|
| `copy(code)` | `<code>` 하나의 텍스트를 복사하고 그 옆에 결과를 표시합니다. 성공하면 `true`로 이행됩니다. 브라우저가 거부하면 텍스트를 선택하고 복사 단축키를 안내한 뒤 `false`로 이행됩니다. |
| `isCopyable(code)` | 해당 `<code>`를 클릭해 복사할 수 있는지 반환합니다. |
| `refresh(root)` | `root` 안의 복사 대상에 표시를 추가하고 더 이상 대상이 아닌 코드에서는 제거합니다. 컨테이너가 추가되거나 변경되면 자동으로 감지되므로 매번 호출할 필요는 없습니다. |

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다. 문서 파싱이 끝나면 본문의 복사 대상에 표시가 추가됩니다.

## 예제

문단 안의 코드를 클릭하거나 Tab으로 이동한 뒤 Enter를 누르세요. 버튼으로 문단을 추가하면 새 코드도 같은 방식으로 복사할 수 있습니다. 로그에서 코드별 `isCopyable` 결과를 확인하세요.

:::example {id="guide/functions/code-copy" label="본문의 코드 복사" preview=sandbox log_console=true}
:::

## 주의할 점

- 본문에 포함된 인라인 코드가 복사 대상입니다. `<pre>`, `kbd`, `samp`, 버튼 안의 코드와 자체 `sf-` 클래스가 있는 `<code>`는 제외됩니다.
- 컨테이너 내부에서 특정 영역의 복사를 끄려면 `data-sf-code-copy="false"`를 지정하세요.
- 코드 안에서 텍스트를 드래그해 선택한 뒤 마우스를 놓아도 자동으로 복사되지는 않습니다.
- 완료 메시지는 복사 버튼(`sf-button-copy`)의 번역을 사용합니다. 해당 버튼에 `SF.language.register`로 등록한 문구가 여기에도 적용됩니다.

## 관련 문서

- [텍스트 복사](/ko/guide/functions/actions/copy-text/) — 코드를 클립보드에 복사할 때 사용하는 함수입니다.
- [타이포그래피](/ko/guide/size-and-type/typography/) — 본문에서 코드가 표시되는 방식입니다.
