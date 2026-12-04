---
title: "인라인 편집기"
description: "페이지에서 제목과 단락을 직접 편집하고 결과를 content 모델로 받습니다."
---

# 인라인 편집기

:badge[sf-editor-inline]{variant=outline scheme=on-surface size=1/2} :badge[1.13.1]{variant=outline scheme=on-surface size=1/2}

인라인 편집기로 페이지의 제목과 단락(`content.heading` 및 `content.paragraph`)을 직접 수정할 수 있습니다. content 모델이 지원하는 굵게, 기울임꼴, 코드, 링크, 인라인 컴포넌트(`badge`, `kbd`, `icon`, `button`)를 사용할 수 있습니다. 모델에 목록이 없어 목록 편집은 지원하지 않습니다. 변경 결과는 HTML 대신 content 모델로 전달됩니다.

## 예제

:::example {id="smart-components/inline-editor/overview" label="조건 수정"}
:::

## 마크업

이 요소는 화면에 표시되지 않습니다. 페이지에 `<sf-editor-inline>`만 추가하면 SIMAI Framework 로더가 필요할 때 편집기 코드를 불러옵니다.

```html
<sf-editor-inline></sf-editor-inline>
<p data-sf-composition-id="note">시내 배송 — <strong>무료</strong>.</p>
```

필수 속성은 없습니다. 편집 대상은 코드에서 지정합니다. `SF.Composition.startInlineEdit(element, options)` 또는 요소의 `edit({element, options})` 메서드로 편집을 시작합니다. 로드가 끝나기 전에 호출하면 `inline_editor_not_loaded` 오류가 발생하므로 먼저 `customElements.whenDefined('sf-editor-inline')`를 기다리세요. 이미 편집 중인 요소에서 다시 시작하면 `inline_edit_active` 오류가 발생합니다.

## 동작

### 편집 매개변수

- `content` — 현재 content 모델입니다. 생략하면 요소에서 텍스트를 읽습니다.
- `nodeId` — 이벤트로 전달할 Document 노드의 `id`입니다.
- `label` — 편집 필드의 접근 가능한 이름입니다(예: ‘단락’).
- `marks` — 허용할 서식입니다. `strong`, `em`, `code`, `strike` 중에서 선택합니다.
- `links` — `false`로 설정하면 링크를 비활성화합니다.
- `messages` — 서식 도구 모음에 표시할 사용자 지정 레이블입니다.
- `toolbar` — 서식 도구 모음을 표시할 시점입니다. `'selection'`(기본값)는 텍스트를 선택한 동안 선택 영역 위에, `'session'`는 편집하는 내내 요소 위에 표시합니다. 휴대전화(너비 `md` 미만)에서는 설정과 관계없이 편집하는 내내 화면 키보드 위에 아이콘 막대를 표시합니다.
- `enter` — `Enter`의 동작입니다. `'save'`(기본값)은 변경 내용을 저장합니다. 블록 편집기에서 `'new-block'`를 선택하면 Enter로 새 블록을 시작합니다. 커서 앞의 텍스트를 저장하고 뒤의 텍스트는 `sf-editor-inline-change` 이벤트의 `next`로 전달하므로 애플리케이션에서 다음 블록을 만들 수 있습니다. `Shift+Enter`는 줄을 바꿉니다. 두 모드 모두 포커스를 잃으면 저장합니다.

서식 도구 모음은 `1/2` 크기의 아이콘 버튼을 간격 4로 배치합니다. 서식 그룹 뒤에 구분선과 링크 그룹이 이어집니다. 공간이 부족하면 나머지 버튼은 ⋯ ‘더 보기’에 표시됩니다.

호출하면 `{element, commit, cancel, value}`를 반환합니다. `commit()` 및 `cancel()`로 코드에서 편집을 종료할 수 있으며 `value()`는 현재 모델을 반환합니다.

예제의 제목에는 기울임꼴만 허용하고(`marks: ['em']`) 링크를 비활성화했습니다(`links: false`). `Ctrl+B`를 누르거나 링크를 붙여넣어도 적용되지 않습니다. 로그에서 편집 이벤트를 확인하세요.

:::example {id="smart-components/inline-editor/options" label="기울임꼴만 허용하는 제목" preview=sandbox log="sf-editor-inline-input sf-editor-inline-change sf-editor-inline-cancel" log_console=true log_open=false}
:::

### 이벤트

이벤트는 편집 대상 요소에서 발생하고 `document`까지 버블링됩니다.

- `sf-editor-inline-input` — 변경할 때마다 `{id, content}`를 전달합니다.
- `sf-editor-inline-change` — `Enter`를 누르거나 포커스를 잃으면 `{id, content}`를 전달합니다. `enter: 'new-block'` 모드에서 `Enter`를 누르면 `{id, content, next}`를 전달합니다.
- `sf-editor-inline-cancel` — `Escape`를 누르면 `{id}`를 전달하고 요소의 원래 HTML을 복원합니다.

애플리케이션의 리비전 관리 규약에 따라 `commit` 결과를 저장하고 Document를 검증한 뒤 페이지를 다시 렌더링하세요.

```js
await customElements.whenDefined('sf-editor-inline');
SF.Composition.startInlineEdit(element, {
  content: node.data.content,
  nodeId: node.id,
  label: '단락',
});
canvas.addEventListener('sf-editor-inline-change', (event) => {
  save(event.detail.id, event.detail.content);
});
```

위 예제의 로그에서 이벤트를 확인할 수 있습니다.

### 인라인 컴포넌트

텍스트 안의 인라인 컴포넌트는 커서 위치 하나를 차지합니다. 내부를 편집하거나 서식을 적용하거나 링크에 포함할 수 없습니다. 방향키를 한 번 누르면 컴포넌트를 건너뛰고 `Backspace` 또는 `Delete`를 누르면 통째로 삭제합니다. 선택 영역에는 포함할 수 있습니다. 인라인 편집기에 복사해 붙여넣으면 같은 컴포넌트를 얻습니다. 선언된 속성과 함께 붙여넣은 `<kbd>`, `<sf-badge>`, `<sf-icon>`, `<sf-button>`도 컴포넌트로 변환합니다. 편집기가 인식하지 못하는 항목은 원본 그대로 유지하고 편집 중에는 자리표시자로 나타냅니다. 허용되는 컴포넌트와 설정은 [인라인 컴포넌트](/ko/guide/layouts/content-and-data/structured-text/#인라인-컴포넌트)을 참고하세요.

`Backspace`를 한 번 눌러 `Ctrl+S` 키 컴포넌트를 삭제하거나 아이콘을 복사해 단락 끝에 붙여넣어 보세요. 같은 컴포넌트로 삽입됩니다.

:::example {id="smart-components/inline-editor/components" label="단락 안의 키와 아이콘" preview=sandbox log="sf-editor-inline-change" log_console=true log_open=false}
:::

### 보안

- 편집기는 상대 링크, 앵커 링크 및 `http`, `https`, `mailto`, `tel` 프로토콜을 사용하는 링크만 허용합니다. 다른 주소는 거부합니다.
- Word나 웹 페이지에서 붙여넣으면 허용된 서식만 남습니다. content 모델 또는 `marks`에서 허용하지 않는 내용은 제거합니다.
- 이벤트가 모델을 전달하므로 모델에서 검증하지 않은 HTML이 Document에 들어가지 않습니다.

## 접근성

- 편집하는 동안 요소는 테두리가 보이는 `role="textbox"` 필드가 되며 `label`를 접근 가능한 이름으로 사용합니다. `label`는 페이지 언어로 지정하세요.
- `Ctrl+B`, `Ctrl+I`, `Ctrl+E`(Mac에서는 `Cmd`)로 각각 굵게, 기울임꼴, 코드 서식을 전환합니다. `Ctrl+K`로 링크 주소 필드를 엽니다.
- `Ctrl+Z`는 편집 한 단계를 실행 취소하고 `Ctrl+Shift+Z` 및 `Ctrl+Y`는 다시 실행합니다.
- 서식 도구 모음의 버튼에는 `aria-pressed`와 단축키를 표시하는 도움말이 있습니다.
- 서식 도구 모음 전체는 `Tab` 키로 한 번에 접근합니다. `Tab`로 마지막에 사용한 버튼에 돌아갑니다. `←` 및 `→`로 글의 진행 방향에 따라 버튼 사이를 이동하고 `Home` 및 `End`로 양 끝의 버튼에 접근합니다. 마지막 버튼 다음에는 첫 버튼이 옵니다. 도구 모음에서 `Escape`를 누르면 텍스트로 돌아갑니다. 링크 창의 필드와 버튼은 일반적인 키보드 동작을 따릅니다.
- `Enter`는 저장합니다(`enter: 'new-block'` 모드에서는 저장하고 나머지 텍스트를 `next`로 전달합니다). `Escape`는 취소하고 포커스를 잃으면 저장합니다. IME 입력은 중단하지 않습니다.
- 도구 모음은 페이지 언어에 따라 러시아어 또는 영어 레이블을 사용합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `edit(args: object)` | 객체 | 캔버스 요소(`SF.Composition.startInlineEdit`) 편집을 시작합니다. 매개변수는 `content`, `nodeId`, `label`, `marks`, `links`, `messages` 등이 있습니다. `toolbar`의 기본값 `selection`는 텍스트를 선택한 동안 선택 영역 위에 도구 모음을 표시하고 `session`는 편집하는 내내 요소 위에 표시합니다. `enter`의 기본값 `save`에서는 Enter로 저장합니다. 블록 편집기에서 `new-block`를 선택하면 Enter로 커서 앞의 텍스트를 저장하고 나머지를 `next`로 전달해 새 블록을 시작할 수 있습니다. 휴대전화에서는 편집하는 내내 화면 키보드 위에 아이콘 막대를 표시합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-editor-inline-input` | `{ id: string\|null, content: array }` | 편집 중 텍스트가 변경되면 편집 대상 요소에서 발생합니다. |
| `sf-editor-inline-change` | `{ id: string\|null, content: array }` | Enter를 누르거나 포커스를 잃어 변경 내용이 저장되면 해당 요소에서 발생하며 저장할 내용을 전달합니다. `enter: 'new-block'` 모드에서 Enter를 누르면 커서 앞의 텍스트를 저장하고 `detail`에는 호스트의 다음 블록에 넣을 커서 뒤 텍스트가 `next`로 추가됩니다. |
| `sf-editor-inline-cancel` | `{ id: string\|null }` | Escape로 편집을 취소하면 편집 대상 요소에서 발생합니다. 요소에는 원래 HTML이 다시 표시됩니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-editor-inline>`, 계약 `smart.editor-inline` 버전 `1.13.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더 전용 역할은 없으며 컴포넌트가 자체적으로 접근 가능한 이름을 지정합니다. 지원하는 단축키는 `Ctrl/Cmd+B`, `Ctrl/Cmd+I`, `Ctrl/Cmd+E`, `Ctrl/Cmd+K`, `Ctrl/Cmd+Z`, `Ctrl/Cmd+Shift+Z`, `Ctrl/Cmd+Y`, `Enter`, `Shift+Enter`, `Esc`입니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/editor-inline` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-editor-inline` |

## 함께 보기

- [편집기 오버레이](/ko/smart/editor/composition-overlay/) — 텍스트를 편집할 노드 선택.
- [페이지에서 바로 텍스트 편집](/ko/guide/layouts/editor/inline-text/) — 페이지 편집기가 편집을 시작하고 결과를 저장하는 방법.
