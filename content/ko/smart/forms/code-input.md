---
title: "인증 코드"
description: "문자 메시지, 인증 앱 또는 이메일로 받은 일회용 코드를 입력합니다. 칸별 표시, 코드 전체 붙여넣기, 자동 완성을 지원합니다."
---

# 인증 코드

:badge[sf-input-code]{variant=outline scheme=on-surface size=1/2} :badge[1.9.5]{variant=outline scheme=on-surface size=1/2}

문자 메시지, 인증 앱 또는 이메일로 받은 일회용 확인 코드를 입력하는 필드입니다. 화면에는 코드가 한 칸씩 표시되지만 폼은 값 하나를 전송합니다. 사용자가 받은 코드를 입력하거나 붙여넣을 때 사용하세요. 사용자가 직접 만드는 PIN이나 비밀번호에는 [텍스트 입력란](/ko/smart/forms/inputs/)에 `input-type="password"`을 지정하세요.

클래스 기반 구현은 [인증 코드](/ko/components/forms/verification/)를 참고하세요. `<sf-input-code>`가 속성에서 마크업을 구성합니다.

## 예제

:::example {id="smart-components/code-input/overview" label="문자 메시지로 받은 여섯 자리 숫자" preview=sandbox log="change sf-input-code-completed" log_console=true log_open=false}
:::

## 마크업

최소 마크업은 `label` 및 `name`을 지정한 태그입니다.

```html
<sf-input-code label="메시지로 받은 코드" name="code"></sf-input-code>
```

- 폼 값은 이름이 `name`이고 `autocomplete="one-time-code"`이 설정된 네이티브 입력 필드 하나에 저장됩니다. 브라우저 자동 완성과 WebOTP 모두 코드 전체를 채울 수 있습니다.
- 표시되는 레이블이 없으면 `aria-label`이 그룹과 필드의 이름이 됩니다.
- `hint`에는 코드의 길이와 수신 경로를 안내합니다.

## 변형

### 모양

`appearance` • 기본값 `bordered` • [참조 문서](#속성)

기본값 `appearance="bordered"`은 칸을 테두리로 구분합니다. `appearance="filled"`는 칸에 배경색을 채우고 포커스를 받으면 테두리를 표시합니다.

:::example {id="smart-components/code-input/appearance" label="모양 bordered 및 filled"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`으로 폼 필드의 크기 단계 `1/2`, `1` 또는 `2`를 선택합니다.

:::example {id="smart-components/code-input/sizes" label="크기 1/2, 1 및 2"}
:::

### 허용 문자

`mode` • 기본값 `numeric` • [참조 문서](#속성)

기본값 `mode="numeric"`은 숫자만 허용하고 숫자 키패드를 엽니다. `mode="alphanumeric"`는 영문자와 숫자를 허용합니다. 입력하거나 붙여넣을 때 다른 문자는 제거됩니다.

:::example {id="smart-components/code-input/mode" label="숫자 코드와 영숫자 코드"}
:::

### 사용자 지정 문자 집합과 그룹

`charset`, `uppercase`, `groups` • [참조 문서](#속성)

`charset`은 `mode` 대신 사용할 문자 집합입니다. 지정한 문자만 허용하므로 모양이 비슷한 0, O, 1, I를 제외할 수 있습니다. `uppercase`는 입력하거나 붙여넣은 문자를 대문자로 바꿉니다. `ab12cd`를 붙여넣으면 `AB12CD`가 됩니다. `groups`은 칸을 3 + 3 또는 4 + 4로 묶습니다. 구분 기호는 화면에만 표시되며 값, 복사한 텍스트 및 스크린 리더가 읽는 내용에는 포함되지 않습니다.

:::example {id="smart-components/code-input/charset" label="그룹과 사용자 지정 문자 집합"}
:::

### 길이

`length` • 기본값 `6` • [참조 문서](#속성)

`length`은 코드 길이를 1~12자로 지정합니다. 문자 하나당 한 칸을 사용합니다.

한 줄이 열 너비를 넘으면 각 칸은 최소 28px까지 줄어듭니다. 8칸짜리 코드도 너비 328px의 모바일 열에 들어갑니다.

:::example {id="smart-components/code-input/length" label="4자리, 6자리, 8자리 코드"}
:::

### 코드 가리기

`mask` • [참조 문서](#속성)

`mask`는 각 문자를 점으로 표시합니다. 필드가 비밀번호 입력란으로 바뀌므로 스크린 리더가 코드를 소리 내어 읽지 않습니다.

:::example {id="smart-components/code-input/mask" label="점으로 가린 코드"}
:::

## 상태

### 오류

`invalid`, `error-message` • [참조 문서](#속성)

앱이 코드를 거부하면 `invalid` 및 `error-message`을 설정하세요. 칸과 메시지에 오류 색상이 적용되고 필드에는 `aria-invalid`이 설정됩니다. 오류 상태 해제도 앱이 담당합니다.

:::example {id="smart-components/code-input/state-error" label="거부된 코드"}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 입력을 막고 값을 전송하지 않습니다.

:::example {id="smart-components/code-input/state-disabled" label="비활성 필드"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

`readonly`는 코드를 읽기 전용으로 표시합니다.

:::example {id="smart-components/code-input/state-readonly" label="읽기 전용 입력란"}
:::

## 동작

### 입력과 붙여넣기

실제 입력 필드는 하나입니다. 각 칸은 필드의 상태를 표시하며 현재 칸에만 커서와 포커스 테두리가 나타납니다. 문자를 입력하면 다음 칸으로 이동하고 `Backspace`는 이전 칸으로 돌아가 문자를 지웁니다. 코드를 붙여넣으면 모든 칸이 채워지고 허용되지 않거나 길이를 초과하는 문자는 제거됩니다. 일반 텍스트처럼 선택하고 복사할 수 있습니다. 브라우저 자동 완성과 휴대전화의 문자 메시지 코드도 전체 코드를 한 번에 채웁니다.

아래 예제에 `246 810`를 붙여넣으세요. 공백이 제거되고 각 칸에 코드가 들어갑니다.

### 코드 검증과 이벤트

모든 칸이 채워지면 완성된 코드마다 한 번씩 `value`과 함께 `sf-input-code-completed` 이벤트가 발생합니다. 앱에서 코드를 검사하고 폼을 제출합니다. 내부 필드에서 발생한 일반 `input` 및 `change` 이벤트는 `detail` 없이 버블링됩니다.

예제에서는 `246810`을 입력하면 인증됩니다. 다른 코드를 입력하면 앱이 거부하고 필드에 오류가 나타납니다. 다시 입력하면 오류가 사라집니다. 예제 아래 로그에서 이벤트를 볼 수 있습니다.

:::example {id="smart-components/code-input/verify" label="코드 확인" preview=sandbox log="input change sf-input-code-completed" log_console=true log_open=true}
:::

```js
const code = document.querySelector('sf-input-code[name="code"]');
code.addEventListener('sf-input-code-completed', async (event) => {
  const ok = await verify(event.detail.value);
  code.toggleAttribute('invalid', !ok);
  if (!ok) code.setAttribute('error-message', '코드가 일치하지 않습니다');
});
```

## 접근성

- `label` 또는 `aria-label`가 칸 그룹과 필드에 이름을 부여합니다.
- 커서가 다른 칸으로 이동할 때마다 라이브 영역이 현재 위치를 ‘숫자 6자리 중 3번째’처럼 안내합니다. 영숫자 코드에서는 ‘문자’라고 읽습니다.
- `←`와 `→`로 칸 사이를 이동하고 `Home`과 `End`로 처음과 끝으로 이동합니다. `Backspace`와 `Delete`은 문자를 삭제합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `length` | 숫자 | `6` | — | 코드 길이입니다. 1~12자를 허용하며 문자 하나당 한 칸을 사용합니다. |
| `default-value` | 문자열 | 비어 있음 | — | 폼을 초기화할 때 복원하는 코드입니다. value가 없으면 이 코드가 초깃값이 됩니다. |
| `name` | 문자열 | 비어 있음 | — | 폼을 제출할 때 값과 함께 보내는 필드 이름입니다. |
| `mode` | 문자열 | `numeric` | `numeric`, `alphanumeric` | numeric은 숫자만 허용하고 숫자 키패드를 엽니다. alphanumeric은 영문자와 숫자를 허용합니다. charset을 지정하면 이 속성을 대체합니다. 입력하거나 붙여넣을 때 다른 문자는 제거됩니다. 내부 필드에는 pattern이 없습니다. 코드가 짧으면 컴포넌트 자체에 too-short가 설정되며 메시지는 페이지 언어로 표시됩니다. |
| `charset` | 문자열 | 비어 있음 | — | 허용할 문자 집합입니다. 각 문자는 한 번만 씁니다. 예를 들어 23456789BCDFGHJKMNPQRTVWXY에서는 0, O, 1, I를 제외했습니다. 지정하면 mode를 대체합니다. 숫자만 있으면 숫자 키패드가 열리고 각 칸은 숫자로 읽힙니다. |
| `uppercase` | 예/아니요 | 아니요 | — | 허용 여부를 검사하기 전에 입력하거나 붙여넣은 문자를 대문자로 변환합니다. ab12cd를 붙여넣으면 AB12CD가 되며 키보드는 대문자를 제안합니다(autocapitalize characters). 대문자로 구성한 문자 집합에서 소문자 입력도 받으려면 이 옵션을 켜세요. |
| `groups` | 숫자 | `0` | — | 한 그룹의 칸 수입니다. 그룹 사이에 구분 기호를 그립니다. 3은 3 + 3, 4는 4 + 4로 표시합니다. 2~6 사이에서 코드 길이보다 작은 수를 지정합니다. 기본값 0은 구분 기호를 표시하지 않습니다. 구분 기호는 값, 복사 및 붙여넣기, 스크린 리더가 읽는 내용에 포함되지 않습니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input과 같은 필드 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 칸과 그 안의 텍스트에 적용됩니다. |
| `appearance` | 문자열 | `bordered` | `bordered`, `filled` | bordered는 테두리로 칸을 구분합니다. filled는 칸에 배경색을 채우고 코드에 포커스가 있을 때 테두리를 표시합니다. |
| `label` | 문자열 | 비어 있음 | — | 그룹과 필드에 이름을 부여하는 표시 레이블입니다. |
| `hint` | 문자열 | 비어 있음 | — | 코드 길이와 수신 경로를 안내하는 칸 아래의 텍스트입니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 텍스트(C153 (8)) 뒤의 물음표(sf-help-mark, 모양 C133)를 누르면 설명이 열립니다. sf-input의 `help`처럼 레이블과 같은 크기이며 값보다 한 단계 작습니다. 레이블 행의 높이는 유지됩니다. 도움말의 접근성 이름은 주제에 따라 ‘자세히 보기: &lt;레이블&gt;’가 됩니다. 설명이나 레이블이 비어 있으면 물음표를 표시하지 않습니다. |
| `required` | 예/아니요 | 아니요 | — | 폼을 제출하려면 코드를 모두 입력해야 합니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `readonly` | 예/아니요 | 아니요 | — | — |
| `invalid` | 예/아니요 | 아니요 | — | 코드가 거부된 상태입니다. 칸과 설명에 오류 색상이 적용되고 필드에 aria-invalid가 설정됩니다. 앱에서 설정하고 해제합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 설명을 대체하는 메시지이며, 필드의 aria-errormessage 역할을 합니다. |
| `mask` | 예/아니요 | 아니요 | — | 각 문자를 점으로 표시합니다. 비밀번호 입력란이 되므로 스크린 리더가 코드를 소리 내어 읽지 않습니다. |
| `value` | 문자열 | 비어 있음 | — | 코드 값입니다. 속성으로 지정하면 사용자 입력에 따라 속성값도 바뀝니다. 값은 허용 모드와 길이에 맞게 정리됩니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 표시되는 레이블이 없을 때 사용하는 그룹 및 필드 이름입니다. |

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
| `getInputElement()` | 객체 또는 비어 있음 | 태그 안의 입력 필드를 반환합니다. 아직 렌더링되지 않았다면 `null`을 반환합니다. |
| `focus(options?: object)` | 비어 있음 | 입력 필드에 포커스를 줍니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `input` | `null` | 입력, 붙여넣기 또는 자동 완성으로 코드가 바뀌었습니다. 값은 이미 허용 문자와 길이에 맞게 정리되어 있습니다. `detail`은 없습니다. |
| `change` | `null` | 필드가 포커스를 잃을 때 코드가 포커스를 받았을 당시와 다르면 내부 input에서 한 번 발생합니다. detail은 없습니다. |
| `sf-input-code-completed` | `{ value: string }` | 사용자가 편집하여 모든 칸이 채워지면 해당 코드의 input 이벤트 다음에 한 번 발생합니다. 컴포넌트가 폼을 자동으로 제출하지는 않습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-code>`, 계약 `smart.input-code` 버전 `1.9.5` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 그룹으로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Backspace`, `Delete`, `←`, `→`, `Home`, `End`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-code` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-code` |

## 함께 보기

- [텍스트 필드](/ko/smart/forms/inputs/)은 사용자가 직접 만드는 비밀번호와 PIN에 사용합니다.
- [클래스로 구성한 확인 코드 필드](/ko/components/forms/verification/) — 정적 마크업으로 구현한 같은 필드.
