---
title: "플로팅 버튼"
description: "원형 아이콘 버튼으로 화면의 주요 동작 하나를 강조합니다."
profile: reference
---

# 플로팅 버튼

:badge[sf-fab]{variant=outline scheme=on-surface size=1/2} :badge[1.3.2]{variant=outline scheme=on-surface size=1/2}

플로팅 작업 버튼(FAB)은 콘텐츠 작성이나 메시지 보내기처럼 화면에서 자주 실행하는 주요 동작 하나에 사용하는 원형 아이콘 버튼입니다. 레이블 없는 일반 동작에는 [아이콘 버튼](/ko/components/actions/icon-buttons/)을 사용하세요.

## 예제

:::example {id="components/fab/overview" label="플로팅 버튼"}
:::

## 마크업

위 예제의 기본 마크업은 HTML `<button type="button">`에 블록 클래스 `sf-fab`, 스타일 및 색상 체계 클래스(`sf-fab--default sf-fab--primary`), 크기 클래스(`sf-fab--size-1`)를 지정하고 안에 아이콘 `<i class="sf-icon" aria-hidden="true">`를 넣습니다.

- 레이블이 없는 버튼에는 동작 이름을 `aria-label`로 제공하세요.
- 콘텐츠 위에 배치하는 방식(`fixed`, 가장자리로부터의 간격)은 레이아웃 유틸리티로 지정합니다. `sf-fab` 클래스는 버튼 모양만 결정합니다.
- 한 화면에 플로팅 버튼은 하나만 배치하세요.

## 변형

### 스타일과 색상 체계

스타일과 색상 체계는 두 클래스를 조합해 지정합니다. CSS는 네 가지 조합을 제공합니다. `default primary`은 주요 동작용 강조색이고, `default on-surface`는 대비가 높은 어두운 버튼입니다(어두운 테마에서는 밝은 버튼). `tonal primary`과 `tonal on-surface`는 콘텐츠보다 눈에 띄지 않아야 할 때 사용하는 차분한 배경입니다.

:::example {id="components/fab/variants" label="스타일과 색상 체계"}
:::

### 크기

`1`, `2`, `3` 크기는 안쪽 여백과 아이콘 크기를 함께 조정합니다. 대부분의 화면에는 `1`가 적합하며 큰 터치 인터페이스에는 `2`와 `3`이 적합합니다.

:::example {id="components/fab/sizes" label="플로팅 버튼 크기"}
:::

## 상태

호버와 누름 피드백은 자동으로 표시됩니다. 배경색이 있는 플로팅 버튼은 토글이 아니므로 눌림 상태를 유지하지 않습니다. `active` 클래스나 `aria-pressed`를 지정해도 모양이 달라지지 않으며 콘솔에 안내가 표시됩니다. 토글에는 `outline` 또는 `ghost` 스타일의 [버튼](/ko/components/actions/buttons/)이나 [아이콘 버튼](/ko/components/actions/icon-buttons/)를 사용하세요.

### 비활성

기본 HTML 속성 `disabled`을 지정하면 버튼 스타일에 관계없이 회색 배경이 적용되고 포커스와 동작이 모두 비활성화됩니다. `disabled` 클래스는 호버 및 누름 효과만 끕니다.

:::example {id="components/fab/state-disabled" label="비활성"}
:::

### 포커스

Tab 키로 버튼에 이동하면 `:focus-visible`에 따라 포커스 링이 표시됩니다. 마우스 클릭 시에는 표시되지 않습니다. 예제에 사용한 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/fab/state-focus" label="포커스를 받은 플로팅 버튼"}
:::

## 접근성

- `aria-label`로 제공하는 접근 가능한 이름은 ‘더하기’처럼 모양을 설명하기보다 ‘작업 만들기’처럼 동작을 설명해야 합니다.
- 장식용 아이콘에는 `aria-hidden="true"`을 지정합니다.
- 콘텐츠 위에 고정한 버튼이 글이나 입력 필드를 가리지 않도록 페이지 가장자리에 공간을 확보하세요.
- Tab 순서는 마크업 순서를 따릅니다. 버튼을 해당 동작과 관련된 콘텐츠 근처에 배치하세요.

## JavaScript

`sf-fab` 마크업은 스크립트 없이 동작합니다. 별도로 등록되는 `Fab` 클래스는 ‘맨 위로’ 버튼을 생성합니다. 버튼은 화면 아래쪽 끝 모서리에 고정되며 200픽셀 넘게 스크롤하면 나타납니다. 누르면 페이지 맨 위로 돌아갑니다. 동작 줄이기 설정에서는 애니메이션 없이 이동합니다. 매개변수는 `icon`(기본값 `arrow_upward`, 위쪽 화살표), `size`, `type`, `scheme`입니다. `attrs`은 버튼으로 전달됩니다. `aria-label`를 생략하면 페이지 언어로 ‘맨 위로’라는 이름을 사용합니다. 이벤트는 발생시키지 않습니다.

`window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있습니다. `SF.Loader.ready('Fab', callback)`는 클래스가 등록되면 해당 클래스를 전달합니다. 예제 텍스트를 스크롤하면 아래쪽 모서리에 버튼이 나타납니다. 코드는 JavaScript 탭에서 볼 수 있습니다. 첫 부분은 문서 미리보기 프레임에서만 필요합니다. 프레임은 페이지처럼 스크롤되지 않으므로 예제에서는 텍스트 블록이 페이지 역할을 합니다.

:::example {id="components/fab/back-to-top" label="‘맨 위로’ 버튼"}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-fab` |
| 수정자 | `sf-fab--default`, `sf-fab--on-surface`, `sf-fab--primary`, `sf-fab--tonal` |
| 크기 | `sf-fab--size-1`, `sf-fab--size-2`, `sf-fab--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-fab`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-fab--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab.sf-fab--default.sf-fab--primary`의 값은 `var(--sf-primary)`입니다. | `background-color` |
| `--sf-fab--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab:not(:disabled):not(.disabled).focus-visible`의 값은 `none`입니다. | `box-shadow` |
| `--sf-fab--focus-ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab.sf-fab--default.sf-fab--primary`의 값은 `var(--sf-on-primary)`입니다. | `--sf-fab--focus-inset` |
| `--sf-fab--focus-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab:not(:disabled):not(.disabled).focus-visible`의 값은 `inset 0 0 0 var(--sf-focus--offset) var(--sf-fab--focus-ink, transparent)`입니다. | `box-shadow` |
| `--sf-fab--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab--size-1`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-bottom` |
| `--sf-fab--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab--size-1`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-inline-end` |
| `--sf-fab--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab--size-1`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-inline-start` |
| `--sf-fab--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-fab--size-1`의 값은 `var(--sf-ui-1--space-y-tightness-default)`입니다. | `padding-top` |

## 관련 문서

- [아이콘 버튼](/ko/components/actions/icon-buttons/)
