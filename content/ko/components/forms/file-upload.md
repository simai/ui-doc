---
title: "파일 업로드"
description: "파일 선택 창이나 드래그 앤 드롭으로 파일을 받고 전송 진행률을 표시합니다."
profile: reference
---

# 파일 업로드

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.8.1]{variant=outline scheme=on-surface size=1/2}

파일 선택 창이나 드래그 앤 드롭으로 하나 이상의 파일을 받아 선택 목록과 진행률을 표시합니다. 실제 전송 요청은 애플리케이션이 보냅니다.

## 예제

:::example {id="components/file-upload/overview" label="이미지 업로드 영역" preview=sandbox log="sf-file-upload:select sf-file-upload:file-add sf-file-upload:remove sf-file-upload:retry sf-file-upload:file-error sf-file-upload:file-complete sf-file-upload:complete" log_console=true log_open=false}
:::

## 마크업

위 예제의 구조는 `sf-file-upload` → 아이콘 `sf-featured-icon` 및 `sf-file-upload-bottom` → `sf-file-upload-block` → 링크 `sf-file-upload-link`를 가진 `sf-file-upload-block-text`와 안내 `sf-file-upload-text`입니다. 빈 목록 `sf-file-upload-files`를 영역 바로 뒤에 둡니다.

- 영역은 크기 클래스를 지정한 `<div class="sf-file-upload">`입니다. 스크립트는 `.sf-file-upload`로 영역을 찾아 `role="button"`와 `tabindex="0"`를 지정하고 숨겨진 `<input type="file">`를 추가합니다. 영역을 누르면 기본 파일 선택 창이 열립니다.
- 영역의 `accept`와 `multiple`(또는 `data-accept`와 `data-multiple`)를 파일 선택 창에 전달합니다. 선택 창과 드롭 모두 `accept`를 검사해 허용되지 않는 파일 유형을 제외합니다.
- 영역 속성에서 크기 제한은 바이트로 지정합니다. `data-max-size`와 `data-min-size`는 개별 파일 크기, `data-max-files`는 목록의 파일 수(`multiple`와 함께 사용), `data-max-total-size`는 전체 크기입니다. 검사에 실패한 파일은 목록에 추가하지 않습니다. 영역 아래 `sf-file-upload-message` 메시지(`role="status"`)로 이유를 표시하고 `sf-file-upload:reject` 이벤트를 발생시킵니다. 서버에서도 검사하세요.
- 영역의 텍스트가 접근 가능한 이름이 됩니다. 텍스트가 없으면 `aria-label`를 지정하세요.
- 스크립트가 `sf-file-upload-files` 목록에 파일 유형 아이콘, 이름, 크기나 상태, 버튼을 가진 `sf-upload-progress` 항목을 추가합니다. 항목은 직접 마크업하지 않고 `SF.FileUpload.setItems`로 지정합니다(JavaScript 참조). 목록은 영역 바로 뒤나 안에 둡니다. 다른 위치라면 `data-target`에 선택자를 지정하세요.

## 변형

### 크기

`sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2` • [참조](#클래스)

크기는 `sf-file-upload--size-1/2`, `sf-file-upload--size-1`, `sf-file-upload--size-2`입니다. 목록 항목도 `sf-upload-progress--size-*`로 영역의 크기를 따릅니다. 같은 폼의 입력란과 크기를 맞추세요.

:::example {id="components/file-upload/sizes" label="영역 및 목록 항목 크기"}
:::

### 업로드 영역 구성

폼의 주 작업이라면 아이콘, 파일 선택 링크, ‘또는 여기에 끌어다 놓으세요’ 문구와 허용 파일 안내를 모두 표시하세요. 좁은 폼에서는 `sf-file-upload-link` 링크만 두어도 드롭할 수 있습니다.

:::example {id="components/file-upload/composition" label="기본 영역과 간소화한 영역"}
:::

### 단일 파일 및 여러 파일

`multiple`가 없으면 선택 창에서는 하나만 선택할 수 있고 드롭 시에는 첫 파일만 받으며 나머지는 영역 아래에 안내합니다. `multiple`를 사용하면 선택한 파일을 목록에 추가하고 중복 파일은 제외합니다. 파일 선택을 취소하면 기존 목록이 유지됩니다.

:::example {id="components/file-upload/selection" label="단일 선택과 복수 선택"}
:::

## 상태

목록 항목의 상태는 앱이 `state` 필드로 지정합니다(JavaScript 참조). 영역 상태는 기본 `disabled` 속성이나 클래스로 지정합니다. 마우스 오버는 자동으로 표시됩니다.

### 선택됨

`sf-upload-progress--ready` • [참조](#클래스)

방금 선택한 파일에는 이름, 크기, 삭제 버튼이 표시되며 진행률 막대는 없습니다. 앱이 전송을 시작하고 `process`를 설정할 때까지 이 상태가 유지됩니다.

:::example {id="components/file-upload/state-ready" label="선택한 파일"}
:::

### 전송 중

`sf-upload-progress--process` • [참조](#클래스)

`sf-upload-progress--process`는 전송 중인 파일입니다. 이름 아래에 진행률 막대가, 오른쪽에 삭제 버튼이 표시됩니다.

:::example {id="components/file-upload/state-process" label="전송 중인 파일"}
:::

### 전송 완료

`sf-upload-progress--done` • [참조](#클래스)

`sf-upload-progress--done`는 전송이 끝난 상태입니다. 이름 아래에 ‘84KB · 업로드 완료’, 옆에는 성공 표시와 삭제 버튼이 나타나며 진행률 막대는 사라집니다. 진행률이 100이어도 성공을 보장하지 않습니다. 서버 응답을 받은 후 앱이 `done` 상태를 지정하세요.

:::example {id="components/file-upload/state-done" label="전송한 파일"}
:::

### 오류

`sf-upload-progress--error` • [참조](#클래스)

`sf-upload-progress--error`는 전송 실패입니다. 파일 유형 대신 오류 아이콘을, 이름 아래에는 ‘업로드 실패: 사유’를 표시합니다. 삭제 버튼과 재시도 버튼 `sf-upload-progress-repeat`를 제공합니다. `errorMessage`에 사유를, `retryText`에 재시도 버튼 텍스트를 지정합니다(기본값 ‘다시 시도’).

:::example {id="components/file-upload/state-error" label="전송 오류"}
:::

### 비활성

영역의 `disabled` 속성 또는 `disabled` 클래스는 영역을 흐리게 하고 선택과 드롭을 막습니다. 스크립트가 영역을 탭 순서에서 제외하고 목록 버튼을 비활성화합니다. 기존에 선택한 파일은 유지됩니다.

:::example {id="components/file-upload/state-disabled" label="비활성 영역"}
:::

### 포커스

Tab으로 이동하면 `:focus-visible`에 따라 영역에 포커스 링이 나타납니다. 예제에서는 영역의 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/file-upload/state-focus" label="포커스된 영역"}
:::

## 접근성

- 업로드 영역은 버튼입니다. Enter나 스페이스바로 파일 선택 창을 열 수 있습니다. 영역 텍스트에 작업 이름을 적고 텍스트가 없으면 `aria-label`를 지정하세요.
- 드래그 앤 드롭은 보조 입력 방식입니다. 파일 선택 창만으로도 같은 작업을 수행할 수 있습니다.
- 별도 이름을 지정하지 않으면 삭제 버튼의 이름은 ‘삭제’와 파일 이름을 포함하고 진행률 막대도 파일 이름을 포함합니다. 스크린 리더로 각 파일을 구분할 수 있습니다.
- 영역 안내에 허용 유형과 크기를 적고 목록 항목에 검사 결과를 텍스트로 표시하세요.
- 예제처럼 선택이나 오류 메시지를 `aria-live="polite"`가 있는 라이브 영역에서도 알릴 수 있습니다.

## JavaScript

컴포넌트는 영역에서 버블링하는 이벤트로 파일 선택과 작업을 알립니다.

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf-file-upload:select` | 파일을 선택하거나 드롭함 | `files` — 목록 항목, `source`(`input` 또는 `drop`), `multiple` |
| `sf-file-upload:file-add` | 선택한 파일마다 발생 | `item`, `index`, `items`, `source`, `multiple` |
| `sf-file-upload:remove` | 삭제 버튼을 누름 | `item`, `index`, `items` |
| `sf-file-upload:retry` | 재시도 버튼을 누름 | `item`, `index`, `items` |
| `sf-file-upload:file-error` | 항목이 `error` 상태로 전환됨 | `item`, `index`, `items` |
| `sf-file-upload:file-complete` | 항목이 `done` 상태로 전환됨 | `item`, `index`, `items` |
| `sf-file-upload:complete` | 모든 항목이 `done` 상태임 | `items` |
| `sf-file-upload:reject` | 검사 실패로 파일이 추가되지 않음 | `files` — 거부된 `File`, `rejected` — 파일별 기록(`file`, `name`, `reason`: `type`, `empty`, `size`, `min-size`, `count`, `total` 또는 `duplicate`, `message` — 영역 아래에 표시할 텍스트), `accept`, `source` |

항목 객체는 `name`, `fileSize`(크기 텍스트), `progress`(0~100), `state`(`ready`, `process`, `done`, `error`), `errorMessage`(두 번째 줄의 오류 사유), `retryText`(재시도 버튼 레이블), `file`(선택한 `File`)를 가집니다. 삭제하면 목록에서 제거됩니다. 재시도하면 진행률 0의 `process` 상태로 돌아갑니다. 요청 취소·재전송은 앱에서 처리하세요.

항목마다 `state`와 `progress`를 지정하세요. 생략하면 화면에서는 전송 완료(`done`, 진행률 100)로 보이지만 이벤트는 전송 중(`process`)으로 판단해 `sf-file-upload:file-complete`가 발생하지 않습니다. 진행률이 0~100을 벗어나면 범위 안으로 제한하고 숫자가 아니면 0으로 처리합니다.

:::example {id="components/file-upload/actions" label="삭제"}
:::

`SF.FileUpload`로 목록을 조작합니다. `target`에는 영역 또는 내부 요소를 전달합니다.

| 함수 | 동작 |
|:---|:---|
| `SF.FileUpload.getItems(target)` | 목록 항목을 반환합니다. |
| `SF.FileUpload.setItems(target, items)` | 항목을 교체하고 목록을 갱신합니다. |
| `SF.FileUpload.removeItem(target, index)` | 항목을 제거하고 `sf-file-upload:remove`를 발생시킵니다. |
| `SF.FileUpload.clear(target)` | 목록을 비웁니다. |

파일 선택 후 숨겨진 입력란을 비우므로 선택한 파일은 폼의 기본 `FormData`에 포함되지 않으며 일반 폼 제출로 전송되지 않습니다. 앱에서 `sf-file-upload:select` 및 `sf-file-upload:file-add` 이벤트의 `detail` 또는 `SF.FileUpload.getItems(target)`를 통해 항목의 `file` 필드에서 `File`를 가져오세요. 직접 요청을 보내고 `setItems`로 항목을 갱신합니다.

```js
const upload = document.querySelector('.sf-file-upload');

upload.addEventListener('sf-file-upload:select', async (event) => {
  const items = event.detail.files;
  for (const [index, item] of items.entries()) {
    const response = await fetch('/upload', {method: 'POST', body: item.file});
    items[index] = {...item, progress: 100, state: response.ok ? 'done' : 'error', errorMessage: '서버가 응답하지 않았습니다'};
    SF.FileUpload.setItems(upload, items);
  }
});
```

## 클래스

**`sf-file-upload`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-file-upload` |
| 구성 요소 | `sf-file-upload-block`, `sf-file-upload-block-text`, `sf-file-upload-bottom`, `sf-file-upload-drag`, `sf-file-upload-error`, `sf-file-upload-error--size-1/2`, `sf-file-upload-error--size-2`, `sf-file-upload-files`, `sf-file-upload-item`, `sf-file-upload-label`, `sf-file-upload-label--size-1`, `sf-file-upload-label--size-1/2`, `sf-file-upload-label--size-1/3`, `sf-file-upload-label--size-2`, `sf-file-upload-label--size-3`, `sf-file-upload-link`, `sf-file-upload-message`, `sf-file-upload-status`, `sf-file-upload-text` |
| 크기 | `sf-file-upload--size-1`, `sf-file-upload--size-1/2`, `sf-file-upload--size-1/3`, `sf-file-upload--size-2`, `sf-file-upload--size-3` |

**`sf-upload-progress`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-upload-progress` |
| 구성 요소 | `sf-upload-progress-content`, `sf-upload-progress-left`, `sf-upload-progress-mark`, `sf-upload-progress-name`, `sf-upload-progress-repeat`, `sf-upload-progress-text`, `sf-upload-progress-top` |
| 수정자 | `sf-upload-progress--done`, `sf-upload-progress--error`, `sf-upload-progress--process`, `sf-upload-progress--ready` |
| 크기 | `sf-upload-progress--size-1`, `sf-upload-progress--size-1/2`, `sf-upload-progress--size-2` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-file-upload`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-file-upload-background-color` | 기본 영역 배경입니다. 마우스 오버, 포커스, 파일 드래그 오버, 비활성 상태에는 별도 색상이 있습니다. | `var(--sf-transparent)` |
| `--sf-file-upload-border-color` | 기본 영역 테두리입니다. | `var(--sf-outline)` |
| `--sf-file-upload-radius` | 영역의 모서리 반경입니다. 모서리별 설정이 있으면 그 값이 우선합니다. | `var(--sf-radius--surface)` |
| `--sf-file-upload-link-color` | 파일 선택 창을 여는 텍스트의 색상입니다. | `var(--sf-primary)` |
| `--sf-file-upload-text-color` | 링크 뒤 텍스트의 색상입니다. | `var(--sf-on-surface-variant)` |
| `--sf-file-upload-dragged-over-background-color` | 파일을 영역 위로 끌 때의 배경입니다. | `var(--sf-primary-state-select)` |
| `--sf-file-upload-dragged-over-border-color` | 파일을 영역 위로 끌 때의 테두리입니다. | `var(--sf-primary-outline)` |

```css
.sf-file-upload {
  --sf-file-upload-radius: 0;
}
```

### 내부 구조

나머지는 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-file-upload`, `.sf-upload-progress`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-file-upload--background-color` | `var(--sf-file-upload-background-color, var(--sf-transparent))` | `background-color` |
| `--sf-file-upload--border-color` | `var(--sf-file-upload-border-color, var(--sf-outline))` | `border-color` |
| `--sf-file-upload--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |
| `--sf-file-upload--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1`의 값은 `var(--sf-space-1)`입니다. | `padding-bottom` |
| `--sf-file-upload--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1`의 값은 `var(--sf-space-3)`입니다. | `padding-inline-end` |
| `--sf-file-upload--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1`의 값은 `var(--sf-space-3)`입니다. | `padding-inline-start` |
| `--sf-file-upload--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1`의 값은 `var(--sf-space-1)`입니다. | `padding-top` |
| `--sf-file-upload-block--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-block`의 값은 `transparent`입니다. | `background-color` |
| `--sf-file-upload-block--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-block`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-file-upload-block-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-block-text`의 값은 `var(--sf-file-upload-text-color, var(--sf-on-surface-variant))`입니다. | `color` |
| `--sf-file-upload-block-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-block-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-file-upload-block-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-block-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-file-upload-block-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-block-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-file-upload-block-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-block-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-file-upload-bottom--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-bottom`의 값은 `transparent`입니다. | `background-color` |
| `--sf-file-upload-bottom--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-bottom`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-file-upload-label--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload-label--size-1/3`의 값은 `var(--sf-text-size-1/3)`입니다. | `font-size` |
| `--sf-file-upload-label--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload-label--size-1/3`의 값은 `var(--sf-text-height-1/3)`입니다. | `line-height`, `height`, `block-size` |
| `--sf-file-upload-link--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-link`의 값은 `var(--sf-file-upload-link-color, var(--sf-primary))`입니다. | `color` |
| `--sf-file-upload-link--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-link`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-file-upload-link--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-link`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-file-upload-link--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-link`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-file-upload-link--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-link`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-file-upload-link--margin-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-link`의 값은 `var(--sf-text--margin)`입니다. | `margin-bottom` |
| `--sf-file-upload-message--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload-message`의 값은 `var(--sf-error)`입니다. | `color` |
| `--sf-file-upload-message--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload-message`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-file-upload-message--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload-message`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-file-upload-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-text`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-file-upload-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-file-upload-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-text`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-file-upload-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload .sf-file-upload-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-file-upload-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-file-upload--size-1 .sf-file-upload-text`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-upload-progress--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--size-1`의 값은 `var(--sf-space-1/2)`입니다. | `gap`, `--sf-upload-progress-top--gap` |
| `--sf-upload-progress-content--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-content`의 값은 `transparent`입니다. | `background-color` |
| `--sf-upload-progress-content--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--size-1 .sf-upload-progress-content`의 값은 `var(--sf-space-1/4)`입니다. | `gap` |
| `--sf-upload-progress-left--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-left`의 값은 `transparent`입니다. | `background-color` |
| `--sf-upload-progress-name--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-name`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-upload-progress-name--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-name`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-upload-progress-name--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--size-1 .sf-upload-progress-name`의 값은 `var(--sf-text-size-1)`입니다. | `font-size` |
| `--sf-upload-progress-name--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-name`의 값은 `var(--sf-font-weight-medium)`입니다. | `font-weight` |
| `--sf-upload-progress-name--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--size-1 .sf-upload-progress-name`의 값은 `var(--sf-text-height-1)`입니다. | `line-height` |
| `--sf-upload-progress-repeat--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--error .sf-upload-progress-repeat`의 값은 `var(--sf-on-surface)`입니다. | `color` |
| `--sf-upload-progress-repeat--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--error .sf-upload-progress-repeat`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-upload-progress-repeat--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-upload-progress-repeat--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--error .sf-upload-progress-repeat`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-upload-progress-repeat--inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-repeat`의 값은 `max(var(--sf-upload-progress-repeat--padding-inline), var(--sf-focus--width))`입니다. | `max-width`, `max-inline-size`, `margin-left`, `margin-right`, `margin-inline`, `padding-left`, `padding-right`, `padding-inline` |
| `--sf-upload-progress-repeat--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-upload-progress-repeat--padding-block` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-upload-progress-repeat--padding-inline` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--error.sf-upload-progress--size-1 .sf-upload-progress-repeat`의 값은 `var(--sf-ui-1--space-x)`입니다. | `--sf-upload-progress-repeat--inset` |
| `--sf-upload-progress-repeat--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-repeat`의 값은 `var(--sf-radius--ui)`입니다. | `border-radius` |
| `--sf-upload-progress-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress--ready .sf-upload-progress-text`의 값은 `var(--sf-on-surface-variant)`입니다. | `color` |
| `--sf-upload-progress-text--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-text`의 값은 `var(--sf-text--family)`입니다. | `font-family` |
| `--sf-upload-progress-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-upload-progress-text--font-weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-text`의 값은 `var(--sf-font-weight-regular)`입니다. | `font-weight` |
| `--sf-upload-progress-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--size-1 .sf-upload-progress-text`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height` |
| `--sf-upload-progress-top--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress .sf-upload-progress-top`의 값은 `transparent`입니다. | `background-color` |
| `--sf-upload-progress-top--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-upload-progress.sf-upload-progress--process.sf-upload-progress--size-1/2 .sf-upload-progress-top`의 값은 `var(--sf-space-1/3)`입니다. | `gap` |

## 관련 문서

- [진행률 표시줄](/ko/components/feedback/progress-bar/)
- [스마트 파일 업로드 컴포넌트](/ko/smart/forms/file-upload/)
