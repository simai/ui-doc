---
title: "요소 만들기"
description: "SF.create와 SF.createAsync로 이름, 속성, 이벤트 처리기, 자식 콘텐츠를 지정해 컴포넌트 요소를 만듭니다."
---

# 요소 만들기

표의 행에 버튼을 추가하거나 대화상자에 입력 필드를 넣을 때 `SF.create`로 짧은 태그 이름, 속성, 이벤트 처리기, 내부 콘텐츠를 한 번에 지정할 수 있습니다. `SF.createAsync`는 요소를 만드는 동시에 컴포넌트 코드를 불러오고 태그가 정의될 때까지 기다립니다.

## 호출 방법

```js
const button = SF.create('button', {
  text: '저장',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: '신규'});
list.append(tag);
```

| 매개변수 | 동작 |
|:---|:---|
| `name` | Framework의 짧은 이름(`button`은 `sf-button`) 또는 패키지 요소의 전체 이름입니다. 이름이 변경된 태그의 이전 이름을 전달하면 현재 이름으로 생성합니다. 빈 이름은 `SF.create(name, params): name is required` 오류를 일으킵니다. |
| `params`의 키 | 각 키는 HTML 속성이 됩니다. `appearanceKind`는 `appearance-kind`, `className`은 `class`가 됩니다. `true`는 값이 빈 속성을 추가하고 `false`, `null`, `undefined`는 속성을 생략합니다. 배열은 공백으로 연결하고 `style` 객체는 스타일 문자열로 바꿉니다. |
| 함수 값이 있는 `on이벤트명` | 이벤트 처리기를 등록합니다. `onClick`은 `click`을, `onSfTabsChange`는 `sf-tabs-change`를 수신합니다. |
| `attrs`, `attributes` | 같은 속성을 별도의 객체로 전달합니다. |
| `dataset` | `data-*` 속성을 설정합니다. 예를 들어 `{rowId: 7}`은 `data-row-id="7"`이 됩니다. |
| `children` | 요소 안에 DOM 노드와 문자열을 추가합니다. 중첩 배열은 펼칩니다. |
| `html`, `textContent` | 문자열 콘텐츠를 넣습니다. `html`은 마크업으로, `textContent`는 일반 텍스트로 처리합니다. |

`SF.create`는 요소를 즉시 반환하고 `SF.createAsync`는 태그가 정의되면 해당 요소로 이행되는 프로미스를 반환합니다. 생성한 요소는 직접 페이지에 추가하세요.

## 사용할 수 있는 시점

`SF.create`와 `SF.createAsync`는 `sf-loader-init` 이벤트 이후 사용할 수 있습니다. [`await SF.ready`](/ko/guide/functions/loading/ready/)로 기다리세요.

## 예제

버튼을 누르면 `SF.createAsync`가 수량 입력 필드를 만들고 예제가 이를 행에 추가합니다. 로그에는 생성된 태그의 이름과 추가 시점에 이미 정의됐는지가 표시됩니다.

:::example {id="guide/functions/create" label="요소 만들기" preview=sandbox log_console=true}
:::

## 주의할 점

- `SF.create`는 코드를 불러오지 않습니다. 페이지에서 처음 쓰는 컴포넌트라면 로더가 찾을 때까지 태그가 정의되지 않을 수 있습니다. 즉시 동작하는 요소가 필요하면 `SF.createAsync`를 사용하세요.
- HTML 속성값은 문자열입니다. 데이터 객체나 배열은 요소를 만든 다음 해당 프로퍼티에 대입하세요.
- `html`은 마크업을 그대로 삽입합니다. 외부에서 받은 HTML은 [`SF.sanitizeHtml`](/ko/guide/functions/text/sanitize-html/)로 먼저 정리하세요.

## 관련 문서

- [요소 정의 기다리기](/ko/guide/functions/loading/when-defined/) — 마크업에 있는 요소를 기다립니다.
- [필요할 때 컴포넌트 불러오기](/ko/guide/functions/loading/loader/) — 요소 생성 없이 컴포넌트 코드를 불러옵니다.
