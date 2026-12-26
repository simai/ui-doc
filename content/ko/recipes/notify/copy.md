---
title: "복사하기"
description: "값 옆의 복사 버튼으로 키, 명령어, 번호 또는 링크 전체를 복사하고 클립보드 접근이 거부된 경우 수동 복사를 안내합니다."
---

# 복사하기

키, 명령어, 주문 번호 또는 링크 바로 옆에 복사 버튼을 둡니다. 화면에 일부만 보여도 클립보드에는 전체 값을 복사합니다. 버튼 이름에는 복사할 대상을 명시합니다. 브라우저가 클립보드 접근을 거부하면 버튼이 텍스트를 선택하고 누를 단축키를 알려 줍니다.

## 예제

### 키로가 있는 장

키는 필드의 길이보다 깁니다. 필드 끝의 버튼을 누르면, 키 전체가 버퍼에 복사됩니다. (키는 필드 아래에 표시됩니다.)

:::example {id="recipes/copy/key" label="API-키" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 코드 블록

"복사 버튼은 블록 위에 있으며, 블록의 텍스트 전체를 복사합니다. 블록에 줄 번호가 활성화되어 있는 경우, 해당 줄 번호는 복사되지 않습니다."

:::example {id="recipes/copy/code" label="팀들" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 표 행

각 항목 옆에 별도의 버튼으로 번호와 링크가 복사됩니다. 각 항목의 이름에는 주문 번호가 포함되어 있습니다.

:::example {id="recipes/copy/rows" label="주문" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 몇 개의 버튼이 함께 있습니다.

각각의 독특한 음성을 가진 화면의 안내자가 들을 수 있는 버튼 이름들로 예시를 보여줍니다.

:::example {id="recipes/copy/group" label="웹훅" preview=sandbox log="sf-button-copy-copied" log_console=true log_open=false}
:::

### 일반적인 버튼과 속성

버튼은 기존의 작업 목록이나 테이블 행에 포함되어 있어야 하며, 다른 요소와 유사하게 표시되어야 합니다. "`data-sf-copy`"에 텍스트를, "`data-sf-copy-target`"에 요소를 넣어 버튼 복사 기능을 구현합니다. 반응은 동일하며, 별도의 클래스는 필요하지 않습니다.

:::example {id="smart-components/copy-button/attribute" label="버튼 속성" preview=sandbox log_console=true log_open=false}
:::

### 브라우저가 복사/붙여넣기 기능을 차단했습니다.

이 경우, 내장된 프레임 내에서 또는 사이트 정책에 따라 발생하며, 여기서는 시뮬레이션된 거부 행위를 나타냅니다. 버튼을 클릭하면 버튼 주변에 강조 표시가 나타나 클릭 방법을 안내합니다.

:::example {id="recipes/copy/denied" label="거부" preview=sandbox log="sf-button-copy-copy-failed" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 무엇이 복사되고 있나요? | 어떻게 해야 하나요? |
|:---|:---|
| 키, 토큰, 긴 식별자 (필드에) | 마지막 필드 버튼: `sf-button-copy`, `end` 슬롯에, `sf-input readonly`의, 출처 - `value` (전체 키 포함) |
| 팀, 코드 조각 | 자체 헤더가 있는 코드 블록은 ‘코드 복사’ 버튼을 자동으로 표시합니다. 헤더가 없으면(`data-chrome="none"`) 블록 위에 `target`를 지정한 버튼을 배치합니다. |
| 표 또는 행에 포함된 번호 또는 링크 | 작은 버튼이 값 옆에 있으며, 출처는 `value`이며, 해당 값 |
| 한 페이지에 여러 의미 | 각자에게 버튼이 있고, 각 버튼마다 고유한 이름이 있습니다. |
| 버튼 행 또는 줄의 아이콘에 대한 동작 | 자신만의 버튼 (`sf-button`, `sf-button-icon`, `<button>`) – `data-sf-copy="텍스트"` 또는 `data-sf-copy-target="#id"` |
| 본 문장의 코드 | 단순히 버튼을 누르는 것이 아니라, 복사되는 방식 — [코드 복사](/ko/guide/functions/actions/code-copy/) |

짧은 텍스트의 내용은 숫자, 이름, 단어 등은 버튼으로 표시되지 않으므로 쉽게 식별할 수 있습니다.

## 상태

복사 버튼 자체적으로 "복사됨"을 표시하며, 별도의 메시지가 나타나지 않습니다. 브라우저가 복사판에 접근할 수 없는 경우, 버튼이 텍스트를 선택하고 그 위에 직접 "복사하기"라고 표시합니다 – 앞의 "거부" 예시와 유사하게 말입니다. 복사하는 데 필요한 값을 복사 필드에 읽기 전용으로 입력하고, 그 끝에 "복사" 동작을 추가합니다.

:::example {id="recipes/copy/states" label="상태" preview=sandbox}
:::

## 모바일

전화 화면에서 필드가 전체 폭을 차지하고, 복사 버튼은 필드 안에 있으며, 긴 값은 점으로 잘립니다. 전체 화면으로 예시를 열고 전화의 너비를 선택하세요.

:::example {id="recipes/copy/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면에서 복사 기능은 간결하게 표시됩니다: `data-sf-density="compact"` 단계별로 필드와 버튼을 축소합니다.

:::example {id="recipes/copy/density" label="밀도" preview=sandbox}
:::

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 값의 버튼 | [복사 버튼](/ko/smart/actions/copy-button/) | `target="#id"` — 필드 또는 요소의 값 또는 텍스트; `value` — 자체 텍스트 |
| 버튼 이름 | [복사 버튼](/ko/smart/actions/copy-button/) | `label`에는 “API 키 복사”, “주문 번호 ORD-2026-0042 복사”처럼 복사할 대상을 명시합니다. |
| 아이콘 | [복사 버튼](/ko/smart/actions/copy-button/) | `icon="link"` 링크에 대해서는, `icon="key"` 열쇠를 닫고, 침묵을 `content_copy` |
| 키로가 있는 장 | [텍스트 상자](/ko/smart/forms/inputs/) | `readonly`, `default-value`; `end` 슬롯의 복사 버튼은 `value`에서 작동하며, 필드의 끝에서 작동합니다. |
| 코드 블록 | [코드 강조](/ko/components/content/highlight/) | `<pre><code data-lang="bash" data-lines>`; 머리 위에 챙겨 입은 헤더 – 그 안의 “코드 복사” 버튼, 그리고 `data-chrome="none"` – `sf-button-copy target` 블록 위에 |
| 표 | [표](/ko/utilities/tables/tables-default-parameters/) | `table`와 `text-1/2`를 사용합니다. 셀의 값 옆에 두는 `size="1/2"` 버튼의 크기를 행 텍스트에 맞춥니다. |
| 일반적인 버튼 | [버튼](/ko/smart/actions/buttons/), [아이콘 버튼](/ko/smart/actions/icon-buttons/) | `data-sf-copy="텍스트"` 또는 `data-sf-copy-target="#id"`; 결과는 `sf:copy-success` 및 `sf:copy-error`의 사건 |
| (대처 방법 또는 안내) | [복사 버튼](/ko/smart/actions/copy-button/) | 버튼이 스스로 "선택됨 - Ctrl+C (Mac의 ⌘C)"라고 표시하며, 결과가 유지되는 동안 계속 표시됩니다. |

## 접근성

- 복사 버튼에는 복사할 내용이 표시되어 있습니다: "API 키 복사".
- 결과가 발표되었습니다: “복사됨”; 오류 텍스트로 인한 거부.
- 이 필드에 입력된 값은 읽기 전용으로 표시되고, 키보드를 사용하여 일반적인 방식으로 복사됩니다.
- 숨겨진 의미(열쇠)는 "열쇠 보기"라는 버튼을 통해 드러납니다.

## 구현 방법

:::example {id="recipes/copy/do-dont" label="구현 방법"}
:::

- **이름에서 복사 대상을 알 수 있어야 합니다.** 연속된 버튼 세 개를 모두 ‘복사’라고 하면 화면 낭독기로 구분할 수 없습니다. ‘주문 번호 ORD-2026-0042 복사’처럼 표의 행 값까지 이름에 포함합니다.
- **항상 전체 값을 복사합니다.** 화면에 보이는 축약 문자열 대신 필드의 전체 값이나 원문을 사용하세요. ‘sk_test_51Hq…TqA2’처럼 줄인 문자열은 다른 시스템에서 쓸 수 없습니다.
- **코드의 줄 번호는 복사하지 않습니다.** 줄 번호는 읽기만 돕습니다. 코드 블록 자체의 복사 버튼과 `target`로 블록을 가리키는 복사 버튼 모두 코드 본문만 가져옵니다.
- **브라우저가 복사를 막아도 다음 방법을 안내합니다.** 텍스트를 선택하고 버튼 위에 복사 단축키를 표시합니다. 화면 낭독기에도 같은 안내를 전달합니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework «"복사", 1호 ui-1ed6b6c9a040.
규칙:
1. 복사 버튼 — sf-button-copy 함께 의미를 지니는; 원천 — target="#id" ((필드 또는 요소의 값 또는 텍스트) 또는 value ((원문의 내용), 한 번에 모두가 아닌.
2. 전체적인 값의 복사: 소스 - 필드 또는 전체 텍스트, 화면에서 축소된 문자열이 아닌 것.
3. label 복사 API-키: 표의 행에 해당하는 값: "주문 번호 복사" ORD-2026-0042». 여러 개의 "복사" 버튼을 연속으로 누르지 마세요..
4. 들판에 열쇠: sf-input readonly 초 default-value; sf-button-copy slot="end" 초 value — 동일한 방식으로 완전히: 버튼은 필드의 끝에서 작동하며, 아무것도 없는 상태로..
5. 코드와 명령어 — <pre><code data-lang="…" data-lines>: 이 블록 자체에 "코드 복사" 버튼이 자동으로 추가됩니다. 별도로 추가하지 마세요. (data-chrome="none") — sf-button-copy target="#id 블록" 위에 표시합니다. 줄 번호는 클립보드에 복사하지 않습니다.
6. 표에 — sf-button-copy 주변의 셀 안에, 텍스트의 단계 근처에 문자열이 있습니다.: table text-1/2 → size="1/2"; icon="link" 링크에 대한 설명, 의미, 그리고 버튼을 하나의 줄에 – 이것은 한 단계입니다: 텍스트 1/2 → size="1/2", 텍스트 1 → size="1".
7. 자신만의 버튼이 복사 기능과 함께 있습니다.: data-sf-copy="텍스트" 또는 data-sf-copy-target="#id" (없음) <button>, sf-button 또는 sf-button-icon; 동일한 반응, 사건들 sf:copy-success {text, method} 및 sf:copy-error {code}.
8. 브라우저 오류 (code "denied"): 버튼이 텍스트를 자동으로 선택하고, 그 위에 "선택됨 - 클릭"이라고 표시합니다. Ctrl+C» (⌘C 대상 Mac); 자세한 설명을 옆에 두지 마세요.. -->
<div data-sf-density="compact">
  <section class="sf-card max-w-g8" aria-labelledby="key-heading">
    <h2 id="key-heading" class="m-0 text-1 weight-medium">액세스 키 API</h2>
    <sf-input label="API-키" name="api-key" readonly root-class="max-w-sm" default-value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF">
      <sf-button-copy slot="end" value="demo-test-key-51Hq7Lr9Xc4Vb1Nm8Pz3TqA2xY6wE0rT8uI3oP5aS7dF" label="복사 API-키"></sf-button-copy>
    </sf-input>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="webhook-secret">whsec_Zq41Lk0P</code>
      <sf-button-copy target="#webhook-secret" icon="key" label="웹훅 시크릿 복사"></sf-button-copy>
    </div>
    <div class="flex flex-wrap items-cross-center gap-1/2">
      <code id="order-id">ORD-2026-0042</code>
      <sf-button-icon icon="content_copy" appearance="ghost" scheme="on-surface-variant" label="주문 번호 복사 ORD-2026-0042" data-sf-copy-target="#order-id"></sf-button-icon>
    </div>
  </section>
</div>
```

## 관련 문서

- [복사 버튼](/ko/smart/actions/copy-button/) — 버튼의 모든 설정
- [텍스트 복사](/ko/guide/functions/actions/copy-text/) — 제 코드에서 복사
- [레코드 상세 화면](/ko/recipes/edit/record-card/) - 복사 버튼을 가진 길과 열쇠
