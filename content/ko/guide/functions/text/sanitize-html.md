---
title: "외부 HTML"
description: "SF.sanitizeHtml과 SF.safeHref로 서버 응답, 메시지, 어시스턴트 답변에 포함된 HTML을 정리한 뒤 페이지에 표시합니다."
---

# 외부 HTML

서버 응답, 사용자 메시지, AI 어시스턴트의 답변처럼 외부에서 받은 HTML은 `SF.sanitizeHtml`을 거쳐 페이지에 삽입하세요. 이 함수는 문단, 목록, 강조, 코드, 표와 허용된 링크를 보존하고 스크립트, 이벤트 처리기, 스타일 및 외부 코드를 불러오거나 실행할 수 있는 요소를 제거합니다. 링크 주소는 `SF.safeHref`로 검사할 수 있습니다.

## 호출 방법

```js
element.replaceChildren(SF.sanitizeHtml(html));       // DocumentFragment 삽입
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});  // 허용 목록을 더 좁게 지정
SF.sanitizeHtml(html, {codeLanguage: true});          // <code>의 language-* 클래스 보존
SF.safeHref('https://example.com/a');                 // 주소 또는 null
```

| 매개변수 | 동작 |
|:---|:---|
| `html` | HTML 문자열입니다. 빈 문자열이나 문자열 이외의 값은 빈 프래그먼트가 됩니다. |
| `elements` | 허용 목록을 더 좁게 지정합니다. 기본적으로 금지된 요소를 추가로 허용할 수는 없습니다. |
| `codeLanguage` | `true`이면 구문 강조에 사용할 `language-*` 클래스 하나를 `<code>`에 보존합니다. 기본적으로 꺼져 있습니다. |
| `document` | 프래그먼트를 생성할 문서입니다. 기본값은 현재 페이지의 문서입니다. |

`SF.sanitizeHtml`이 반환하는 `DocumentFragment`는 `append`나 `replaceChildren`으로 삽입합니다. `SF.safeHref(url)`은 `http:`, `https:`, `mailto:` 주소와 사이트 루트 기준 경로(`/docs/a` 등)를 허용합니다. 허용하지 않는 주소에는 `null`을 반환합니다.

## 보존되는 내용

- **허용 요소** — `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **내용과 함께 제거되는 요소** — `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button` 등입니다.
- **내용만 남기는 요소** — `div`, `span`, `h1`, `b` 등은 요소 자체를 벗기고 텍스트와 자식을 보존합니다.
- **속성** — 링크에서 검사를 통과한 `href`와 표 셀의 `colspan`, `rowspan`, `scope`가 남습니다. 보존된 링크는 새 탭에서 열리며 `rel="noopener noreferrer nofollow"`가 적용됩니다.

## 사용할 수 있는 시점

코어의 `core.js` 실행 직후부터 사용할 수 있습니다.

## 예제

입력란에는 주문 내역을 나타내는 HTML이 있습니다. 버튼을 눌러 허용된 문단과 링크가 어떻게 표시되는지, 숨겨진 데이터와 허용하지 않는 링크 주소가 어떻게 처리되는지 확인하세요. 정리된 HTML은 로그에도 표시됩니다.

:::example {id="guide/functions/sanitize-html" label="외부 HTML 정리하기" preview=sandbox log_console=true}
:::

## 주의할 점

- 문자열은 `<template>` 안에서 해석됩니다. 정리하는 동안 스크립트와 이벤트 처리기가 실행되거나 리소스가 로드되지 않습니다.
- `SF.safeHref`가 거부한 주소의 링크는 텍스트만 남습니다. 외부 호스트를 가리키는 `//host`와 `/\host`도 허용되지 않습니다.
- 이 함수는 외부에서 받은 HTML에 사용합니다. 사이트가 직접 작성하고 관리하는 자체 마크업에는 적용할 필요가 없습니다.

## 관련 문서

- [주소로 콘텐츠 불러오기](/ko/smart/content/include/) — 사이트 자체의 마크업을 삽입합니다.
- [요소 만들기](/ko/guide/functions/loading/create/) — 스크립트에서 요소의 내용을 지정합니다.
