---
title: "서식 있는 텍스트"
description: "제목, 목록, 링크, 인용문이 있는 글을 작성합니다. 값은 허용된 일부 태그로 구성한 HTML입니다."
---

# 서식 있는 텍스트

:badge[sf-input-rich]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

서식 있는 텍스트 필드는 문단, 2~4단계 제목, 굵게, 기울임, 링크, 목록, 인용문을 지원합니다. 도구 모음에서 서식을 적용하거나 실행 취소 및 다시 실행을 할 수 있습니다. 필드 값은 허용된 태그만 포함한 HTML입니다. 서식 없는 텍스트에는 [여러 줄 텍스트](/ko/smart/forms/textarea/)를 사용하세요.

클래스만으로 구현한 버전은 없습니다. 텍스트 편집과 서식 적용에는 스마트 컴포넌트가 필요합니다.

## 예제

:::example {id="smart-components/rich-text/overview" label="페이지 내용"}
:::

## 마크업

레이블과 폼 필드 이름을 지정합니다.

```html
<sf-input-rich label="페이지 내용" name="body"></sf-input-rich>
```

`label`은 화면에 보이는 레이블입니다. 생략하면 `aria-label`로 필드 이름을 지정하세요. `hint`은 필드 아래 안내이고 `placeholder`는 텍스트가 없을 때 표시합니다. `value`는 허용된 태그로 구성한 HTML입니다.

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`은 레이블 뒤에 ‘?’ 도움말 버튼을 표시합니다. 누르면 설명이 열리며 버튼이 레이블 높이를 바꾸지 않습니다. 이름은 ‘자세히: 상품 설명’처럼 레이블을 사용합니다. `hint`는 필드 아래에 항상 보이는 안내입니다.

:::example {id="smart-components/rich-text/help" label="레이블 옆 물음표"}
:::

## 변형

### 모양

`appearance`은 필드 모양입니다. `bordered`는 테두리형, `filled`은 [긴 텍스트 필드](/ko/smart/forms/textarea/)와 같은 채움형입니다.

:::example {id="smart-components/rich-text/appearance" label="모양"}
:::

### 크기

`size`은 폼 필드 크기 `1/2`, `1`, `2`를 선택합니다. 도구 모음도 함께 커지며 버튼과 아이콘은 필드보다 한 단계 작습니다. 따라서 `2`의 도구 모음이 `1/2`보다 큽니다.

:::example {id="smart-components/rich-text/sizes" label="크기"}
:::

### 높이

`rows`은 최소 표시 줄 수(기본 6)입니다. 텍스트가 늘면 필드도 자랍니다. `max-rows`에 도달하면 더 이상 자라지 않고 내부에서 스크롤합니다.

:::example {id="smart-components/rich-text/rows" label="높이"}
:::

### 텍스트의 길이

`maxlength`, `counter` • [참조 문서](#속성)

[긴 텍스트 필드](/ko/smart/forms/textarea/#텍스트-길이)와 같은 규칙으로 최대 길이의 80%부터 글자 수를 표시합니다. 초과하면 글자 수와 테두리가 오류 색으로 바뀌고 폼을 제출할 수 없지만 텍스트를 자르지 않습니다. 마크업은 글자 수에서 제외합니다. `counter`를 지정하면 항상 글자 수를 표시합니다.

:::example {id="smart-components/rich-text/counter" label="(아나운서와 함께 카운트다운)"}
:::

## 상태

### 오류

`required`은 빈 값을 허용하지 않습니다. `invalid`와 `error-message`은 필드 아래에 오류를 표시합니다.

:::example {id="smart-components/rich-text/state-error" label="오류"}
:::

### 읽기 전용

`readonly`에서는 텍스트를 읽거나 선택할 수 있고 폼으로 제출합니다. 도구 모음은 비활성화됩니다.

:::example {id="smart-components/rich-text/state-readonly" label="읽기 전용"}
:::

### 사용 불가

`disabled`은 필드 전체를 비활성화하며 폼에 포함하지 않습니다.

:::example {id="smart-components/rich-text/state-disabled" label="비활성 필드"}
:::

## 동작

### 값

값은 `p`, `h2`, `h3`, `h4`, `strong`, `em`, `a`, `ul`, `ol`, `li`, `blockquote`, `br` 태그로 구성한 HTML 문자열입니다.

- 링크에는 `href` 속성만 남깁니다. `https:`, `mailto:`, `tel:` 또는 사이트 내 경로(`/ru/guide/`)만 허용합니다. 다른 URL의 링크는 일반 텍스트가 됩니다.
- 나머지 태그는 벗기고 텍스트를 유지합니다. 단, `script`, `style` 등은 내용도 함께 제거합니다. `b` 및 `i`는 각각 `strong` 및 `em`으로 바꿉니다.
- 블록 밖의 텍스트는 `p`에 넣습니다. 빈 필드는 `<p></p>` 대신 빈 문자열을 반환합니다.
- 서버에서 받은 값도 정제합니다. 필드는 허용된 마크업만 화면에 표시합니다.

저장할 때 서버에서도 값을 검증하세요. 브라우저에서의 정제는 현재 사용자의 화면에 적용됩니다.

:::example {id="smart-components/rich-text/cleaning" label="의미 정리"}
:::

### 패널과 키

텍스트 위에 문단, 제목 2~4, 굵게, 기울임, 링크, 글머리 기호 및 번호 목록, 인용, 실행 취소와 다시 실행을 한 줄로 배치합니다. 같은 그룹의 버튼은 가까이 두고 그룹 사이를 얇은 선으로 구분합니다. 버튼은 필드보다 한 단계 작습니다.

긴 글을 스크롤해도 도구 모음은 필드의 보이는 영역 상단에 남습니다. 고정 헤더가 있는 페이지는 `--sf-rich-text-sticky-top`로 위쪽 여백을 지정하세요. 예제에서 텍스트를 스크롤해 보세요.

:::example {id="smart-components/rich-text/toolbar" label="스크롤 시 상단 패널"}
:::

| 작업 | Mac | 기타 운영체제 |
|:---|:---|:---|
| **볼드체** | ⌘ B | Ctrl B |
| 기울임꼴 | ⌘ I | Ctrl I |
| 링크 | ⌘ K | Ctrl K |
| 취소 | ⌘ Z | Ctrl Z |
| 다시 시도 | ⇧ ⌘ Z | Ctrl+Shift+Z 또는 Ctrl+Y |

작은 창에서 링크를 편집합니다. URL 필드 아래에 ‘적용’과 ‘링크 제거’ 버튼이 왼쪽부터 놓입니다. Enter는 URL을 적용하고 Esc는 창을 닫습니다.

붙여넣기와 드롭에도 정제를 적용합니다. Word나 웹페이지에서 가져오면 허용된 서식만 남고, 일반 텍스트는 빈 줄을 기준으로 문단을 나눕니다. 이 페이지의 문단을 복사해 [예제](#예제) 필드에 붙여넣으면 링크는 남고 색상과 글꼴은 사라집니다.

### 좁은 패널

`overflow` • 기본값 `more` • [참조 문서](#속성)

한 줄에 다 들어가지 않으면 `more`은 구분선과 그룹 전체를 끝의 ‘더 보기’ 메뉴로 이동합니다. 먼저 실행 취소와 다시 실행, 다음으로 목록과 인용문이 이동합니다. 텍스트 단계, 굵게, 기울임, 링크는 남습니다. `overflow="wrap"`는 그룹을 다음 줄로 넘깁니다.

:::example {id="smart-components/rich-text/overflow" label="좁은 범위: “더”와 이동"}
:::

### 형태와 사건의 의미

일반 폼 필드처럼 `name`의 이름으로 값을 제출하고 `form.reset()`로 초기값을 복원합니다.

- `input`은 입력, 붙여넣기, 도구 버튼, 실행 취소 및 다시 실행으로 변경할 때마다 정제 후 한 번 발생합니다.
- `change`는 값이 바뀌고 필드 전체에서 포커스가 벗어날 때 발생합니다. 도구 모음, 링크 입력란, 본문 사이의 이동은 해당하지 않습니다.
- 코드 설정, 폼 재설정, 브라우저의 값 복원은 이벤트를 보내지 않습니다.

```js
const field = document.querySelector('sf-input-rich[name="body"]');
field.addEventListener('change', () => save(field.value));
```

## 적용

### 소식

뉴스 제목은 일반 텍스트 필드에, 본문은 이 필드에 입력합니다. 글을 수정하고 ‘게시’를 눌러 예제 아래 로그에서 제출할 HTML을 확인하세요.

:::example {id="smart-components/rich-text/news" label="소식" preview=sandbox log_console=true log_open=false}
:::

## 접근성

- `label`에 보이는 레이블을 지정하세요. 생략하면 `aria-label`로 이름을 제공합니다.
- 도구 모음은 `Tab`의 한 정지점입니다. 방향키와 `Home`, `End`로 버튼을 이동하고 다음 `Tab`로 본문에 진입합니다. 본문에서 `Tab`를 누르면 들여쓰기 대신 필드 밖으로 이동합니다.
- 서식 버튼은 `aria-pressed`로 적용 상태를 알립니다. 목록 안에서 제목을 설정하는 경우처럼 현재 쓸 수 없는 버튼도 포커스를 받을 수 있으며 `aria-disabled`로 표시합니다.
- 밝은 테마와 어두운 테마에서 텍스트와 버튼의 대비는 AA 이상입니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input과 같은 필드 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 테두리, 여백, 텍스트가 함께 바뀌며 도구 모음 버튼은 한 단계 작습니다(1/3에서는 1/3 유지). |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled` | 필드 모양입니다. 여러 줄 텍스트 필드처럼 테두리형과 채움형을 제공합니다. |
| `overflow` | 문자열 | `more` | `more`, `wrap` | 도구가 한 줄에 다 들어가지 않을 때의 동작(C155)입니다. `more`(기본값)은 한 줄을 유지하면서 실행 취소·다시 실행, 목록·인용 순으로 그룹과 구분선을 끝의 ‘더 보기’ 메뉴로 옮깁니다. 텍스트 단계, 굵게, 기울임, 링크는 유지합니다. `wrap`는 줄바꿈합니다. |
| `label` | 문자열 | 비어 있음 | — | 보이는 레이블이 편집 영역의 이름이 됩니다. 생략하면 호스트의 aria-label을 사용합니다. |
| `required` | 예/아니요 | 아니요 | — | 빈 값이면 폼을 제출할 수 없습니다(value-missing). |
| `placeholder` | 문자열 | 비어 있음 | — | 비어 있을 때 표시하고 aria-placeholder로 안내합니다. |
| `hint` | 문자열 | 비어 있음 | — | 필드 아래 안내 문구이며 편집 영역을 설명합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `name` | 문자열 | 비어 있음 | — | 폼으로 값을 제출할 때 쓸 이름입니다. |
| `rows` | 숫자 | `6` | — | 텍스트 영역의 최소 줄 수입니다. 내용에 따라 늘어납니다. |
| `max-rows` | 숫자 | — | — | 내부 스크롤로 전환할 최대 줄 수입니다. 생략하면 제한이 없고 rows보다 작으면 rows로 처리합니다. |
| `maxlength` | 숫자 | — | — | 마크업을 제외한 최대 글자 수입니다(sf-input-textarea 규칙). 80%부터 글자 수를 표시합니다. 초과하면 필드를 too-long 오류 상태로 표시하고 테두리와 카운터가 오류 색으로 바뀌며 제출할 수 없습니다. 텍스트는 유지됩니다. 생략하면 제한과 카운터가 없습니다. |
| `counter` | 예/아니요 | 아니요 | — | maxlength를 사용하면 80%에 도달하기 전에도 카운터를 표시합니다. |
| `disabled` | 예/아니요 | 아니요 | — | 편집, 포커스, 폼 제출을 비활성화합니다. 비활성 fieldset에도 같은 규칙이 적용됩니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 및 선택은 가능하지만 편집할 수 없습니다. 도구 모음은 비활성화되며 값은 제출됩니다. |
| `invalid` | 예/아니요 | 아니요 | — | 페이지가 오류 상태와 aria-invalid를 설정하며 필드 아래에 error-message를 표시합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 안내 문구 대신 표시합니다. |
| `value` | 문자열 | 비어 있음 | — | p, h2, h3, h4, strong, em, a[href], ul, ol, li, blockquote, br만 허용하는 HTML입니다. href는 https:, mailto:, tel: 또는 사이트 내 경로만 허용합니다. 값 설정과 편집 시 정제하고 텍스트가 없으면 빈 문자열을 반환합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없을 때 편집 영역의 접근 가능한 이름입니다. 보이는 레이블이 우선합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `runCommand(command: string)` | 예/아니요 | 현재 선택 영역에 도구 명령 paragraph, heading-2, heading-3, heading-4, bold, italic, link(링크 입력란 열기), bulleted-list, numbered-list, quote, undo, redo를 실행합니다. 결과를 정제해 실행 취소 기록에 넣고 input을 보냅니다. 성공 여부를 반환하며 비활성 또는 읽기 전용이면 false입니다. |
| `undo()` | 예/아니요 | 이전의 정제된 상태로 한 단계 돌아가고 input을 보냅니다. 되돌릴 내용이 없으면 false입니다. |
| `redo()` | 예/아니요 | 다음 정제 상태로 한 단계 이동하고 input을 보냅니다. 다시 실행할 내용이 없으면 false입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `input` | `null` | 입력, 붙여넣기, 드롭, 도구 버튼, 실행 취소 또는 다시 실행으로 텍스트가 바뀔 때마다 한 번 발생합니다. |
| `change` | `null` | 사용자가 텍스트를 변경한 뒤 필드를 떠나 값을 확정했습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-rich>`, 계약 `smart.input-rich` 버전 `1.11.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 텍스트 필드로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. `Tab`로 도구 모음에 한 번 정지한 뒤 본문에 들어가고 필드를 벗어납니다. `←`, `→`, `Home`, `End`로 도구 버튼을 이동합니다. `Ctrl/Cmd+B`과 `Ctrl/Cmd+I`은 굵게와 기울임을 전환하고 `Ctrl/Cmd+K`는 링크 입력란을 엽니다. `Ctrl/Cmd+Z`은 실행 취소, `Ctrl/Cmd+Shift+Z`와 `Ctrl/Cmd+Y`는 다시 실행입니다. 링크 필드에서 `Enter`은 URL을 적용하고 `Esc`는 닫습니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-rich` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-rich` |

## 함께 보기

- [여러 줄 텍스트 필드](/ko/smart/forms/textarea/) — 서식 없는 일반 텍스트
