---
title: "구조화된 텍스트"
description: "제목과 문단의 텍스트를 텍스트 조각과 링크로 이루어진 작은 트리로 저장합니다."
---

# 구조화된 텍스트

제목과 문단의 텍스트는 HTML 문자열 대신 다음 노드로 이루어진 작은 트리로 저장합니다.

- 텍스트 조각 `{"type": "text", "value": "…"}`. 선택적 `marks`에는 `strong`, `em`, `code`, `strike`를 지정할 수 있습니다.
- 문단 안의 줄바꿈 `{"type": "break"}`. 같은 `marks`를 선택적으로 적용할 수 있습니다.
- 링크 `{"type": "link", "href": "…", "children": [...]}`. 내부에는 텍스트 조각과 줄바꿈만 허용합니다.
- 인라인 컴포넌트 `{"type": "component", "name": "…", "props": {…}}`. 아래에서 자세히 설명합니다.

다음은 굵은 글씨의 링크를 포함한 문단입니다.

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "바로 가기: "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "카탈로그", "marks": ["strong"]}]}
]}}
```

내장 렌더러는 이 문단을 다음과 같이 출력합니다.

```html
<p data-sf-composition-id="lead">바로 가기: <a href="/catalog/"><strong>카탈로그</strong></a></p>
```

- 서식 표시는 `<strong>`, `<em>`, `<code>`, `<s>`로, 줄바꿈은 `<br>`로 출력됩니다. 여러 표시를 적용하면 목록의 첫 번째가 가장 안쪽에 위치합니다. 예를 들어 `"marks": ["strong", "code"]`는 `<code><strong>…</strong></code>`가 됩니다.
- 링크는 `<a href="…">`로 출력되며 클래스나 다른 속성을 붙이지 않습니다.
- 설정을 생략한 제목과 문단에는 표현용 클래스가 없습니다. 기본 텍스트 스타일과 페이지 CSS가 모양을 결정합니다. `align`, `hidden`, 그리고 문단 수정자인 `lead`와 `muted`를 지정할 때만 유틸리티가 추가됩니다([내장 유형](/ko/guide/layouts/introduction/levels/#내장-유형)).

Framework는 출력 전에 텍스트를 이스케이프하므로 편집기가 임의의 HTML 입력을 허용할 필요가 없습니다.

링크 주소에는 다음 규칙을 적용합니다.

- `http`, `https`, `mailto`, `tel`, 루트 기준 경로나 상대 경로(`/`, `./`, `../`), 앵커 `#`를 허용합니다.
- 그 밖의 주소는 `unsafe_url` 오류로 거부합니다.

실행 가능한 스킴과 파일 스킴, `//host` 형식의 주소, 역슬래시가 포함된 주소도 거부합니다.

작성자, 콘텐츠 관리 시스템, AI가 편집하는 제목과 문단은 이 구조로 저장하세요. HTML은 렌더러가 생성하는 최종 출력입니다.

## 인라인 컴포넌트

코어 1.10부터 텍스트 안에 `{"type": "component", "name": "…", "props": {…}}` 형식의 컴포넌트를 넣을 수 있습니다. 이름은 `badge`, `kbd`, `icon`, `button` 중에서 선택하며, `props`에는 해당 컴포넌트에 선언된 설정만 허용됩니다.

- `badge`: `text`, `icon`, `appearance`, `scheme`, `status`, `size`, `compact`
- `kbd`: `text`(필수)
- `icon`: `icon`(필수), `label`, `size`, `filled`
- `button`: `text`, `icon`, `appearance`, `scheme`, `size`

```json
{"type": "text", "value": "누를 키: "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

각 컴포넌트는 해당 요소(`<sf-badge>`, `<kbd>`, `<sf-icon>`, `<sf-button>`)로 출력됩니다. 설정값은 일반 텍스트처럼 이스케이프하므로 마크업이나 이벤트 처리기로 해석되지 않습니다. 문서 검증에서는 서식 표시가 붙은 컴포넌트, 링크 안의 컴포넌트, 목록에 없는 이름, 선언되지 않았거나 타입이 잘못된 설정을 거부합니다.

본문에서 직접 편집할 때 컴포넌트 하나는 커서 위치 하나로 취급됩니다. 내부 내용은 편집하지 않으며 화살표 키로 건너뛰고 Backspace나 Delete로 전체를 삭제합니다. 더 최신 소스에서 온 항목처럼 편집기가 인식하지 못하는 항목은 편집하는 동안 원형을 유지합니다. 저장할 때 문서 검증이 해당 항목을 보고합니다.

## 긴 콘텐츠

구조화된 텍스트는 텍스트 조각, 링크, 인라인 컴포넌트를 담습니다. 목록, 표, 안내문이 있는 긴 글은 [콘텐츠 블록](/ko/guide/layouts/content-and-data/content-types/)으로 구성하며, [페이지 편집기](/ko/sets/editor/editor/)에서 작성할 수 있습니다.
