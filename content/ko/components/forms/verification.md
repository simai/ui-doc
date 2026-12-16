---
title: "인증 코드"
description: "일회용 코드를 입력란 하나로 받아 각 문자를 별도 칸에 표시합니다."
profile: reference
---

# 인증 코드

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

인증 코드는 메시지나 앱에서 받은 일회용 코드를 칸마다 한 문자씩 표시합니다. 실제로는 기본 입력 요소 하나를 사용하므로 붙여넣기, 메시지에서 자동 완성, 비밀번호 관리자, 스크린 리더가 코드 전체를 처리합니다.

## 예제

:::example {id="components/verification/overview" label="여섯 자리 코드" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## 마크업

위 예제의 기본 구조는 `div.sf-verification-form` 안에 레이블 `label.sf-verification-form-label`, `input.sf-verification-input`를 포함한 `sf-verification`, 안내 `sf-verification-form-hint`를 배치하는 것입니다.

- 크기 클래스를 가진 래퍼 `sf-verification-form`에 설정을 지정합니다. `data-length`는 문자 수(기본 6, 최대 12), `data-mode`는 허용 문자입니다. 스크립트는 `.sf-verification-form`로 코드 입력란을 찾습니다.
- 같은 크기 클래스의 `sf-verification`가 칸을 감쌉니다. 스크립트가 `sf-verification-cell` 칸을 추가하고 보조 기술에서 숨깁니다.
- `type="text"`를 지정한 `input.sf-verification-input` 하나가 코드 전체를 저장합니다. 이 투명한 입력 요소는 칸 위에 놓입니다. 스크립트는 지정되지 않은 속성에 한해 코드 길이에 맞춘 `maxlength`, `autocomplete="one-time-code"`, 숫자 코드용 `inputmode="numeric"`를 추가합니다.
- 레이블은 `label`이고 `for`는 입력 요소의 `id`를 가리킵니다. 안내 문구는 레이블 옆에 두고 `aria-describedby`로 입력 요소와 연결하세요. 그러면 스크린 리더가 레이블을 이름으로, 안내를 설명으로 읽습니다.
- 레이블과 안내는 선택 사항입니다. 레이블이 없으면 입력 요소에 `aria-label`를 지정하세요.
- `sf-verification-separator`는 칸 그룹 사이의 짧은 구분선입니다. `sf-verification-form-wrap`는 칸마다 입력 요소를 두던 이전 마크업입니다. CSS는 기존 구조도 표시하지만 새 마크업에서는 둘 다 필요 없습니다.

## 변형

### 보기

`sf-verification--filled` • [참조](#클래스)

기본 모양은 테두리로 칸을 구분합니다. `sf-verification`에 `sf-verification--filled`를 적용하면 은은한 채우기로 구분하고, 포커스가 안에 있을 때 표면 배경과 테두리를 표시합니다. 두 모양 모두 다음 문자가 입력될 칸을 기본색으로 강조합니다.

:::example {id="components/verification/styles" label="테두리형과 채우기형 칸"}
:::

### 크기

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [참조](#클래스)

래퍼에는 `sf-verification-form--size-*`, 칸 프레임에는 `sf-verification--size-1/3`부터 `sf-verification--size-3`까지 같은 단계의 클래스를 지정합니다. 각 칸의 높이는 같은 단계의 버튼 및 입력란처럼 28, 32, 40, 48, 56px이며 모바일에서는 24, 28, 36, 44, 52px입니다. 칸과 글자 크기가 함께 바뀌므로 같은 폼의 입력란과 맞추세요.

:::example {id="components/verification/sizes" label="코드 입력란 크기"}
:::

### 허용 문자

`data-mode="numeric"`(기본값)는 숫자만, `data-mode="alphanumeric"`는 영문자와 숫자만 허용합니다. 다른 값은 공백을 제외한 모든 문자를 허용합니다. 스크립트가 입력하거나 붙여넣을 때 허용되지 않은 문자를 제거합니다.

[스마트 코드 입력란](/ko/smart/forms/code-input/)에서는 `charset`, `uppercase`, `groups` 속성으로 0, O, 1, I처럼 비슷한 글자를 제외한 사용자 지정 문자 집합, 대문자 변환, ‘3 + 3’ 그룹 구분을 설정할 수 있습니다.

:::example {id="components/verification/modes" label="허용 문자"}
:::

### 길이

`data-length`로 칸 개수와 최대 입력 길이를 지정합니다. 생략하면 입력 요소의 `maxlength`를 따르고, 둘 다 없으면 여섯 문자입니다.

:::example {id="components/verification/length" label="네 자리 및 여섯 자리 코드"}
:::

## 상태

비활성 및 포커스는 기본 입력 요소가 관리하고 오류는 래퍼 클래스로 표시합니다. 마우스 오버는 자동으로 표시됩니다.

### 오류

래퍼의 `error` 클래스는 칸과 안내를 오류 색상으로 표시합니다. 오류 안내는 `aria-describedby`로 입력 요소와 연결하고 입력 요소에 `aria-invalid="true"`를 지정하세요. 다시 입력하기 시작하면 스크립트가 클래스와 `aria-invalid`를 모두 제거합니다.

:::example {id="components/verification/state-error" label="잘못된 코드"}
:::

### 사용 불가

기본 입력 요소에 `disabled`를 지정하면 칸이 흐려지고 포커스를 받지 않으며 폼 제출에서 제외됩니다.

:::example {id="components/verification/state-disabled" label="비활성 코드 입력란"}
:::

### 포커스

다음 문자가 입력될 칸에 포커스가 표시됩니다. 마우스로 클릭하거나 Tab으로 이동하면 텍스트 입력란처럼 동일하게 표시됩니다. 칸 테두리가 포커스 색상의 안쪽 2px 선으로 바뀌며 바깥 링이 생기거나 크기가 달라지지 않습니다. 예제 입력란을 클릭하거나 Tab으로 이동해 보세요.

:::example {id="components/verification/state-focus" label="포커스된 코드 입력란"}
:::

## 접근성

- 입력 요소가 하나이므로 스크린 리더가 코드를 한 번에 읽습니다. 개별 칸은 보조 기술에서 숨깁니다.
- `autocomplete="one-time-code"`를 사용하면 휴대폰이 메시지에서 코드를 자동 입력할 수 있습니다. 클립보드에서 붙여넣어도 코드 전체가 입력됩니다.
- 오른쪽에서 왼쪽으로 쓰는 언어에서도 코드 숫자는 왼쪽에서 오른쪽으로 표시합니다.
- 몇 문자를 입력해야 하고 코드를 어디서 받을 수 있는지 안내하세요. 오류는 텍스트로 설명합니다.
- 강제 색상 모드에서 칸과 포커스 테두리는 시스템 색상을 사용합니다.

## JavaScript

마지막 문자를 입력하면 래퍼에서 버블링하는 `verification:complete` 이벤트가 발생하고 `detail.value`에 입력된 코드가 담깁니다. 폼 제출 시점은 애플리케이션이 결정합니다.

:::example {id="components/verification/complete" label="코드 확인" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification`는 세 함수를 제공합니다. `target`에는 래퍼 또는 그 안의 요소를 전달합니다.

| 함수 | 동작 |
|:---|:---|
| `SF.Verification.getValue(target)` | `data-mode`에 따라 정리한 입력 코드를 반환합니다. |
| `SF.Verification.setValue(target, value)` | 코드를 설정하고 칸을 갱신한 뒤 `true`를 반환합니다. 코드가 완성되면 `verification:complete`를 발생시킵니다. |
| `SF.Verification.initAll(root)` | `root` 안의 코드 입력란을 초기화합니다. 이후 추가된 입력란은 스크립트가 자동으로 초기화합니다. |

## 클래스

**`sf-verification`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-verification` |
| 구성 요소 | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| 수정자 | `sf-verification--filled` |
| 크기 | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-verification-form` |
| 구성 요소 | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| 수정자 | `sf-verification-form--filled` |
| 크기 | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-verification`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-verification-background-color` | 기본 칸 배경입니다. bordered는 표면색, filled는 은은한 채우기를 사용합니다. 포커스된 filled 입력란, 오류 및 비활성 상태에는 별도 색상이 있습니다. | `var(--sf-transparent)`. 스타일에 따라 다릅니다. |
| `--sf-verification-border-color` | 기본 칸 테두리입니다. 마우스 오버, 현재 칸, 오류, 비활성 상태는 각각 별도 색상을 사용합니다. filled 모양은 기본 테두리가 없습니다. | `var(--sf-outline)` |
| `--sf-verification-border-width` | 칸 테두리 두께입니다. | `var(--sf-px)` |
| `--sf-verification-radius` | 칸과 포커스 링의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | 칸의 글자 색상입니다. 오류와 비활성 상태는 별도 색상을 사용합니다. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | 칸의 너비와 높이입니다. 직접 지정하면 모든 크기 단계에서 같은 값을 사용합니다. | `var(--sf-ui-1--control-height)`. 크기에 따라 다릅니다. |
| `--sf-verification-gap` | 칸 사이의 간격입니다. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | 코드 오류 상태의 칸 테두리입니다. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### 내부 구조

나머지는 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-verification`, `.sf-verification-form`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-verification--size-1/2`의 값은 `var(--sf-text-size-1/2)`입니다. | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-verification--size-1/2`의 값은 `var(--sf-text-height-1/2)`입니다. | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## 관련 문서

- [텍스트 필드](/ko/components/forms/inputs/)
