---
title: "복사 버튼"
description: "값이나 요소의 텍스트를 복사하고 성공 여부를 체크 표시와 화면 낭독기 안내로 알립니다."
---

# 복사 버튼

:badge[sf-button-copy]{variant=outline scheme=on-surface size=1/2} :badge[1.7.8]{variant=outline scheme=on-surface size=1/2}

복사 버튼은 키, 명령, 링크 등의 값을 클립보드에 복사합니다. 성공하면 아이콘이 잠시 체크 표시로 바뀌고 화면 낭독기가 ‘복사됨’을 알립니다. 클립보드에 접근할 수 없으면 직접 복사할 수 있도록 텍스트를 선택합니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [클립보드 복사](/ko/components/actions/clipboard/)을 사용하세요.

## 예제

값 옆의 버튼을 눌러 보세요. 값이 복사되고 아이콘이 잠시 체크 표시로 바뀝니다. 예제 아래 로그에서 복사한 값을 확인하거나 입력란에 붙여넣어 보세요.

:::example {id="smart-components/copy-button/overview" label="연결" preview=sandbox log_console=true log_open=false}
:::

명령을 표시하는 행에서는 버튼에 복사할 텍스트의 출처와 이름을 지정합니다.

```html
<code id="copy-button-command">npm install @simai-studio/ui</code>
<sf-button-copy target="#copy-button-command" label="명령을 복사합니다."></sf-button-copy>
```

## 사용 시점

- **다른 곳에 붙여넣을 값.** 키, 식별자, 명령, 레코드 링크 등이 해당합니다.
- **길거나 선택하기 어려운 값.** 마우스로 정확히 선택하기 어려울 때 사용합니다.
- **이름으로 복사 대상을 알 수 있어야 합니다.** 화면에 버튼이 여럿이면 ‘복사’보다 ‘명령 복사’처럼 구체적으로 작성하세요.

## 다른 컴포넌트를 사용할 때

- **값을 복사하는 대신 열어야 할 때**는 주소를 지정한 [링크](/ko/smart/content/reference-link/) 또는 [버튼](/ko/smart/actions/buttons/)를 사용하세요.
- **본문 속 짧은 값**은 직접 선택할 수 있습니다. 숫자, 이름, 단어마다 버튼을 추가할 필요는 없습니다.
- **본문 속 코드**는 컨테이너의 클릭 복사(`data-sf-code-copy`, [코드 복사](/ko/guide/functions/actions/code-copy/) 참조)를 사용하세요. 별도 버튼이 필요하지 않습니다.

## 자주 하는 작업

### 복사 대상

`value`, `target` • [참조 문서](#속성)

두 속성 중 하나로 출처를 지정합니다. `value`은 텍스트 자체, `target="#id"`는 입력 필드 값 또는 요소의 텍스트를 가리킵니다. 위 예제는 세 값 모두 `target`로 복사하므로 화면에 보이는 그대로 클립보드에 들어갑니다. 값의 일부만 표시한다면 `value`를 사용하세요.

```html
<sf-button-copy value="npm install @simai-studio/ui" text="복사" label="명령어 복사"></sf-button-copy>
```

복사할 때마다 속성을 읽으므로 새 값을 속성에 대입하면 됩니다(`button.value = …`). `value`와 `target`를 동시에 설정하면 오류입니다.

### 전체 필드의 의미

`target` • [참조 문서](#속성)

필드 끝의 버튼에 해당 필드의 `target="#id"`를 지정하면 일부만 보이더라도 전체 값을 복사합니다. 예제 아래에 복사한 값이 표시됩니다.

:::example {id="smart-components/copy-button/field" label="필드(field)의 의미" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 행 번호 없이 구성된 코드 블록

`target` • [참조 문서](#속성)

`target`이 코드 블록을 가리키면 코드만 복사합니다. 줄 번호를 켜도 번호는 화면에만 남습니다. 여기서는 블록 자체의 머리글을 숨기고(`data-chrome="none"`) 버튼을 블록 위에 배치했습니다. 아래에서 복사 결과를 확인할 수 있습니다.

:::example {id="smart-components/copy-button/code" label="코드 블록" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

자체 머리글이 있는 코드 블록에는 ‘코드 복사’ 버튼이 있으므로 추가 버튼이 필요하지 않습니다.

### 몇 개의 버튼이 함께 있습니다.

`label` • [참조 문서](#속성)

여러 버튼을 배치하면 각각에 고유한 이름을 지정하세요. 화면 낭독기가 버튼 목록을 읽을 때 복사 대상을 구별할 수 있습니다. 예제 아래에 이름이 표시됩니다.

:::example {id="smart-components/copy-button/names" label="버튼 이름" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 속성을 지정한 일반 버튼

`data-sf-copy`, `data-sf-copy-target`

일반 버튼(`<button>`, `sf-button`, `sf-button-icon`)에도 `data-sf-copy="텍스트를 제공해주시면 번역해 드리겠습니다."` 또는 `data-sf-copy-target="#id"` 속성만 지정하면 복사 기능을 추가할 수 있습니다. 별도 클래스는 필요하지 않습니다. 복사 버튼처럼 2초간 체크 표시를 보여 주고 화면 낭독기에 ‘복사됨’을 알립니다. 브라우저가 접근을 거부하면 텍스트를 선택하고 단축키를 안내합니다. 작업 행의 텍스트 버튼이나 표 행의 아이콘 버튼처럼 기존 버튼 모양을 유지할 때 사용하세요.

:::example {id="smart-components/copy-button/attribute" label="버튼 속성" preview=sandbox log_console=true log_open=false}
:::

```html
<code id="order">SO-2026-11-0412</code>
<sf-button-icon icon="content_copy" label="주문 번호를 복사하세요." data-sf-copy-target="#order"></sf-button-icon>
<sf-button text="설치 명령 복사" data-sf-copy="npm install @simai-studio/ui"></sf-button>
```

`sf:copy-success`(`text`, `method`) 및 `sf:copy-error`(`code`) 이벤트로 결과를 알립니다. 예제 아래 로그에서 확인할 수 있습니다. 버튼 이름에는 복사 대상을 포함하세요.

필드, 표, 코드 블록에 복사를 적용하는 방법과 브라우저가 접근을 거부했을 때의 처리는 [클립보드 복사](/ko/recipes/notify/copy/)에 설명되어 있습니다.

## 외형

### 모양

`appearance` • 기본값 `ghost` • [참조 문서](#속성)

모양은 값 옆에서 버튼이 얼마나 두드러지는지를 결정합니다.

:::example {id="smart-components/copy-button/appearance" label="모양" preview=inline}
:::

| 값 | 사용 시점 |
|:---|:---|
| `ghost` | 평소에는 배경과 테두리가 없고 포인터를 올리면 배경을 표시합니다. 텍스트 행, 표, 헤더의 값 옆에 적합합니다. |
| `outline` | 입력 필드 근처에 |
| `tonal` | 눈에 띄는 독자적인 행동 |

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

인접한 필드 또는 텍스트에 맞춰 크기를 정합니다. `1` 버튼은 같은 크기의 필드 및 버튼과 높이가 같습니다. 예제에서는 높이를 비교할 수 있도록 테두리를 표시합니다.

:::example {id="smart-components/copy-button/sizes" label="크기" preview=inline}
:::

밀집 영역(`data-sf-density="compact"`)에서는 버튼이 자동으로 한 단계 작아집니다. 수동으로 더 작은 크기를 지정할 필요가 없습니다.

### 아이콘과 설명

`icon`, `success-icon`, `text` • 기본값 `icon="content_copy"` • [참조 문서](#속성)

아이콘은 복사 대상을 나타내며 레이블은 작업을 텍스트로 표시합니다. 버튼을 누르면 복사 후 아이콘으로 잠시 바뀝니다.

:::example {id="smart-components/copy-button/icons" label="아이콘과 설명" preview=inline}
:::

| 속성 | 기능 |
|:---|:---|
| `icon` | 기본 아이콘: 링크는 `link`, 키는 `key` |
| `success-icon` | 복사 후 아이콘. 기본값은 `check`입니다. |
| `text` | 아이콘 옆에 표시할 레이블 |

## 상태

### 결과

`success-text`, `error-text`, `duration` • 기본값 `duration="2000"` • [참조 문서](#속성)

복사하면 아이콘이 잠시 바뀌고 화면 낭독기에 결과를 알립니다. 예제의 버튼을 눌러 보세요.

:::example {id="smart-components/copy-button/result" label="결과" preview=sandbox log_console=true log_open=false}
:::

`success-text` 및 `error-text`는 사용자 지정 메시지, `duration`은 결과를 표시할 시간(밀리초)입니다. 복사 중에 다시 눌러도 추가로 복사하지 않습니다.

브라우저가 클립보드 쓰기를 허용하지 않으면(예: 쓰기 권한이 없는 프레임) 텍스트를 선택하고 버튼 위에 ‘선택됨 — Ctrl+C를 누르세요’(Mac은 ⌘C)라고 표시합니다. 안내는 결과 표시 시간 동안 유지되며 주변 요소를 밀지 않습니다. 화면 낭독기에도 정중하게 알립니다([레시피](/ko/recipes/notify/copy/#브라우저가-복사-붙여넣기-기능을-차단했습니다) 참조).

## 코드에서 사용하기

### 이벤트

`sf-button-copy-copied`, `sf-button-copy-copy-failed` • [참조 문서](#이벤트)

복사한 내용이나 실패 이유를 이벤트로 알립니다. [예제](#예제) 아래 로그에서 확인하세요.

| 이벤트 | `detail` |
|:---|:---|
| `sf-button-copy-copied` | `text` — 복사한 텍스트, `method` — 복사 방법 |
| `sf-button-copy-copy-failed` | `code`: `empty_source`, `missing_target`, `ambiguous_source` 또는 `denied` |

`copy()` 메서드를 호출하면 버튼을 누른 것처럼 복사합니다.

```js
document.addEventListener('sf-button-copy-copied', (event) => {
  console.log(event.detail.text);
});
```

## 접근성

`label`은 복사 대상을 알리는 버튼 이름입니다. 기본값은 ‘복사’입니다. 버튼이 여럿이면 화면 낭독기가 구별할 수 있도록 각각 이름을 지정하세요.

`text`가 있는 버튼의 이름은 눈에 보이는 레이블로 시작합니다. `text="복사"`이면 ‘명령 복사’ 대신 `label="명령어 복사"`를 사용합니다. 음성으로 조작하는 사용자가 보이는 단어로 버튼을 선택할 수 있습니다.

아이콘만 있는 버튼은 보이는 레이블이 없습니다. SIMAI Framework는 포인터를 올리거나 키보드 포커스가 올 때 `label` 이름을 툴팁에 표시합니다. 버튼을 누르거나 `Escape`를 누르면 숨깁니다. 터치에서는 툴팁을 표시하지 않으므로 이름이 화면에 보여야 하면 `text`를 지정하세요. 복사 결과는 다른 안내를 끊지 않고 알립니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `value` | 문자열 | 비어 있음 | — | 복사할 텍스트입니다. |
| `target` | 문자열 | 비어 있음 | — | 입력 필드 또는 요소의 `#id`입니다. 필드면 값을, 요소면 텍스트를, 코드 블록이면 줄 번호를 제외한 코드를 복사합니다. `value`와 함께 지정할 수 없습니다. |
| `text` | 문자열 | 비어 있음 | — | 버튼 레이블입니다. 생략하면 아이콘만 보입니다. |
| `label` | 문자열 | 비어 있음 | — | 화면 낭독기에 전달할 이름입니다. ‘명령 복사’처럼 복사 대상을 명시하세요. 기본값은 ‘복사’입니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 컨트롤 크기 단계입니다. 기본값 `1`은 인접한 필드와 버튼의 단계입니다(C22). 텍스트 행에서는 행 크기에 맞춥니다(`1/2` 텍스트 옆은 `size="1/2"`: 높이 32, 아이콘 20. `1` 텍스트 옆은 `1`: 높이 40, 아이콘 24). 버튼 행 또는 필드에서는 해당 요소 크기를 따르고 밀도 변경 시 행과 함께 조정됩니다(C103). |
| `appearance` | 문자열 | `ghost` | `ghost`, `outline`, `tonal`, `plain` | `ghost`(기본값)은 평소 배경이 없고 포인터를 올리면 배경을 채웁니다. `outline`, `tonal`도 지원합니다. `plain`는 단순 아이콘 버튼(C201)으로 어느 상태에서도 배경이 없고 아이콘은 기본 `on-surface-variant`, 호버 `on-surface`, 누름 `primary`을 사용합니다. 코드 블록이나 값 행 같은 다른 요소 안에서 사용합니다. 텍스트가 있는 복사는 `plain`을 지원하지 않고 `ghost`로 표시합니다. `link`은 `ghost`의 이전 이름(C15)이며 2027-01-01까지 `ghost`로 해석합니다. |
| `icon` | 문자열 | `content_copy` | — | 누르기 전 아이콘입니다. 예: `link` 또는 `key`. |
| `success-icon` | 문자열 | `check` | — | 복사 후 `duration` 동안 표시할 아이콘입니다. |
| `success-text` | 문자열 | 비어 있음 | — | 성공 메시지입니다. 비우면 ‘복사됨’을 사용합니다. |
| `error-text` | 문자열 | 비어 있음 | — | 실패 메시지입니다. |
| `duration` | 정수 | `2000` | 0 이상 | 복사 결과를 표시하는 시간(밀리초)입니다. |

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
| `copy()` | 객체 | 버튼을 누른 것처럼 복사합니다. 처리 중에 다시 눌러도 동작하지 않습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-button-copy-copied` | `{ text: string, method: "native" \| "legacy" }` | 클립보드에 텍스트를 복사했습니다. `text`은 복사한 내용, `method`는 복사 방법입니다. `native`은 브라우저 클립보드, `legacy`는 브라우저의 대체 방식을 뜻합니다. |
| `sf-button-copy-copy-failed` | `{ code: "empty_source" \| "missing_target" \| "ambiguous_source" \| "denied" }` | 복사 실패 이유입니다. `empty_source`은 복사할 내용 없음, `missing_target`는 `target`에 해당하는 요소 없음, `ambiguous_source`는 `value`와 `target` 동시 지정, `denied`은 브라우저가 접근을 거부해 Ctrl+C로 복사할 텍스트를 선택한 경우입니다. |

### 변수

공개 변수의 이름은 고정되어 있으며 값은 요소 자체나 상위 요소에 설정합니다.

| 변수 | 지정하는 내용 |
|:---|:---|
| `--sf-copy-button-display` | 행 안의 버튼 배치입니다. 값: `display`. |
| `--sf-copy-button-vertical-align` | 텍스트 줄에서 버튼의 세로 정렬입니다. 값: `vertical-align`. |
| `--sf-copy-button-pending-opacity` | 복사 중 버튼의 불투명도입니다. |
| `--sf-copy-button-success-color` | 복사 성공 후 아이콘과 레이블의 색입니다. |
| `--sf-copy-button-error-color` | 복사 실패 시 아이콘과 레이블의 색입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-button-copy>`, 계약 `smart.button-copy` 버전 `1.7.8` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 버튼으로 읽습니다. 레이블 또는 `aria-label`을 제공하는 것이 좋습니다. 키보드: `Tab`, `Enter`, `스페이스`. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-copy` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-copy` |

## 함께 보기

- [‘복사’ 레시피](/ko/recipes/notify/copy/) — 키 필드, 코드 블록, 표 행, 브라우저 권한 거부
- [클립보드 복사](/ko/components/actions/clipboard/) — 스마트 컴포넌트 없이 사용하는 복사 클래스
- [버튼](/ko/smart/actions/buttons/)
- [아이콘 버튼](/ko/smart/actions/icon-buttons/)
