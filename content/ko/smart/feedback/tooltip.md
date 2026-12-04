---
title: "도구 설명"
description: "표시 여부를 직접 제어하는 컴포넌트를 위해 텍스트, 보충 설명 및 화살표가 있는 짧은 도구 설명 표면을 그립니다."
---

# 도구 설명

:badge[sf-tooltip]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2}

요소 옆에 슬라이더 손잡이 값, 수치에 대한 설명, 단축키 같은 짧은 텍스트를 표시합니다. 도구 설명 자체는 포인터 위치를 감시하지 않습니다. [범위 슬라이더](/ko/smart/forms/range-slider/) 같은 다른 컴포넌트가 표시 시점과 위치를 제어합니다.

클래스 기반 구현은 [도구 설명](/ko/components/overlays-media/tooltip/)입니다. 버튼이나 필드에 포인터를 올리거나 키보드 포커스를 줄 때 열리는 도구 설명은 이 컴포넌트의 클래스로 구성하세요.

## 예제

:::example {id="smart-components/tooltip/overview" label="도구 설명 표면"}
:::

## 마크업

표면에 표시할 텍스트를 지정합니다.

```html
<sf-tooltip appearance="dark" arrow="bottom-center" text="변경 사항 저장"
  supporting-text="Ctrl + S"></sf-tooltip>
```

`text`은 본문이며 `supporting-text`는 보충 설명이나 단축키입니다. 한두 개의 짧은 문장으로 작성하세요. `text`과 `supporting-text` 슬롯은 문자열을 마크업으로 대체하고, `content` 슬롯은 콘텐츠 전체를, `tail` 슬롯은 화살표를 대체합니다.

## 변형

### 모양

`appearance` • 기본값 `dark` • [참조 문서](#속성)

`appearance`으로 모양을 선택합니다. 기본값 `dark`은 어떤 배경에서도 잘 보이는 대비 높은 어두운 표면입니다. `light`는 테두리가 없는 밝은 표면으로 어둡거나 색이 있는 배경에서는 잘 보이지만 밝은 배경에서는 구분하기 어렵습니다.

:::example {id="smart-components/tooltip/appearance" label="밝은 표면과 어두운 표면"}
:::

도구 설명은 대상 요소의 크기와 무관하게 한 가지 크기(텍스트 12/16, 안쪽 여백 4 × 8px)를 사용합니다. `size`은 렌더링에 영향을 주지 않는 이전 설정입니다. `1/3` 이외의 값은 2027-01-01까지 `SF.deprecations`에 기록합니다.

### 화살표 위치

`arrow` • 기본값 `none` • [참조 문서](#속성)

`arrow`은 트리거가 어느 쪽에 있는지 화살표로 표시합니다. `bottom-center`, `bottom-inline-start`, `bottom-inline-end`는 아래쪽, `top-center`는 위쪽, `inline-start`과 `inline-end`은 줄의 시작 또는 끝쪽입니다. 기본값 `none`은 화살표를 숨깁니다.

:::example {id="smart-components/tooltip/arrow" label="화살표 배치"}
:::

## 동작

### 요소에 연결한 도구 설명

포인터를 올리거나 포커스를 받을 때 설명을 보여 주는 주체는 대상 요소입니다. [아이콘 버튼](/ko/smart/actions/icon-buttons/#속성)은 별도 마크업 없이 자체 이름을 Framework 도구 설명으로 표시합니다(`tooltip` 속성). 사용자 지정 트리거에는 [도구 설명](/ko/components/overlays-media/tooltip/)의 예처럼 `sf-tooltip` 클래스로 표면을 구성하고 `data-tooltip` 및 `aria-describedby`으로 요소와 연결합니다.

## 접근성

- 도구 설명은 요소 이름을 보충합니다. 아이콘 버튼의 이름은 `aria-label`으로 제공하고 설명은 `aria-describedby`로 연결합니다.
- 표면을 표시하는 컴포넌트가 연결도 담당합니다. 표면에 `role="tooltip"`을 지정하고 해당 `id`를 대상 요소의 `aria-describedby`에 넣습니다.
- 설명 표면에는 포커스가 가지 않습니다. 링크, 버튼, 입력 필드를 넣지 마세요. 상호작용이 필요하면 [팝오버](/ko/smart/overlays/popover/) 또는 대화상자를 사용합니다.
- 트리거에 `aria-expanded` 및 `aria-haspopup`를 지정하지 마세요. 도구 설명은 사용자가 제어하는 팝업 창이 아닙니다.
- 화살표는 장식이므로 스크린 리더에서 숨깁니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `appearance` | 문자열 | `dark` | `light`, `dark` | 도구 설명 모양. 기본값 dark는 반전 색상의 표면이고 light는 돌출된 밝은 표면입니다. |
| `size` | 문자열 | `1/3` | `1/3`, `1/2`, `1`, `2`, `3` | 이전 이름은 렌더링에 영향을 주지 않습니다(C160 (3), 2027-01-01까지). 모든 도구 설명은 텍스트 12/16, 여백 4 × 8의 같은 크기입니다. `1/3`과 다른 값은 `SF.deprecations`에 기록합니다. |
| `arrow` | 문자열 | `none` | `none`, `top-center`, `bottom-center`, `inline-start`, `inline-end`, `bottom-inline-start`, `bottom-inline-end` | 화살표의 논리적 위치. |
| `text` | 문자열 | 비어 있음 | — | 짧은 기본 설명. |
| `supporting-text` | 문자열 | 비어 있음 | — | 선택적인 추가 설명. |
| `shortcut` | 문자열 | 비어 있음 | — | 버튼 단축키(mod+b, shift+/). 레이블 뒤에 kbd 컴포넌트의 보조 키 모양으로 표시합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 템플릿 이름 |
| `root-class` | 문자열 | 비어 있음 | — | 패널에 적용할 사용자 지정 CSS 클래스. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tooltip>`, 계약 `smart.tooltip` 버전 `1.5.5` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 출시되어 제품에서 사용 중입니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 도구 설명으로 읽으며 이름은 컴포넌트가 지정합니다. `Esc`로 열린 설명을 닫아도 포커스는 기존 위치에 남습니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/tooltip` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-tooltip` |

## 함께 보기

- [도구 설명](/ko/components/overlays-media/tooltip/) — 포인터를 올리거나 포커스를 받을 때 여는 클래스 기반 도구 설명
- [팝오버](/ko/smart/overlays/popover/) — 상호작용할 수 있는 콘텐츠를 담는 팝오버
