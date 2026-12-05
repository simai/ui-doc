---
title: "닫기 버튼"
description: "창, 패널 또는 메시지를 닫는 X 버튼입니다."
---

# 닫기 버튼

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

닫기 버튼 하나로 창, 사이드 패널, 알림, 배너, 태그, 검색 입력 및 사진 보기를 닫거나 지울 수 있습니다. `<sf-button-close>`은 실제 버튼으로 키보드 포커스, `Enter`와 스페이스를 지원하며 기본 이름은 페이지 언어의 ‘닫기’입니다. 페이지는 `click` 이벤트를 수신합니다. X 선 두께는 모든 크기에서 2px여서 작은 버튼에서도 잘 보입니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [닫기 버튼](/ko/components/actions/close/)을 사용하세요.

## 예제

:::example {id="smart-components/close/overview" label="닫기 버튼" preview=inline}
:::

```html
<!-- 창, 패널, 알림, 배너 -->
<sf-button-close aria-label="알림 닫기"></sf-button-close>
<!-- 태그, 입력 지우기, 행에서 제거 -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="검색 지우기"></sf-button-close>
<!-- 사진 및 동영상 위 -->
<sf-button-close appearance="media" size="1" aria-label="미리보기 닫기"></sf-button-close>
```

## 사용 시점

- **창, 패널, 메시지를 닫거나 태그를 제거할 때** `<sf-button-close aria-label="…">`을 사용합니다. 올바른 크기의 버튼과 X 표시를 함께 제공합니다.
- **기존 버튼 안에 X 표시를 넣은 마크업**(`<button class="sf-icon-button …"><sf-button-close>`)도 계속 작동합니다. 이 경우 요소는 기호만 표시하고 외부 버튼이 이름과 액션을 담당합니다. 새 마크업에서는 요소 자체에 지정하세요(`<sf-button-close aria-label="…">`).
- **데이터 삭제에는 사용하지 마세요.** X 표시는 닫거나 숨기는 용도입니다. 데이터를 삭제할 때는 휴지통 아이콘 버튼을 사용합니다.

## 외형

### 모양

`appearance` • 기본값 `ghost` • [참조 문서](#속성)

| 모양 | 모양 | 사용 위치 |
|:---|:---|:---|
| `ghost` | 주변 텍스트 색의 X 표시. 포인터를 올리면 배경이 나타납니다. | 창, 패널, 알림, 카드 |
| `plain` | 배경 없이 X 표시만 진해집니다. 포커스는 X 주위의 링으로 표시합니다. | 태그, 입력 지우기, 행에서 제거 |
| `media` | 어두운 반투명 원에 흰색 X를 표시합니다. 두 테마에서 같은 모양입니다. | 사진 및 동영상 위 |

`radius="rounded"`은 `ghost` 유형의 배경을 주변의 원형 아이콘 버튼처럼 원으로 만듭니다. 색상 띠나 배너에서는 `backdrop="color"`을 사용해 해당 텍스트 색상을 따르게 합니다.

:::example {id="smart-components/close/appearance" label="ghost, plain 및 media" preview=inline}
:::

### 크기

`size` • 기본값 `1/3` • [참조 문서](#속성)

컨트롤 크기 단계 `1/3`, `1/2`, `1`, `2`, `3`는 데스크톱에서 28, 32, 40, 48, 56px이고 휴대전화에서 24, 28, 36, 44, 52px입니다. 같은 크기와 `sf-button` 높이의 `sf-button-icon`과 일치합니다. 기본값 `1/3`은 28px입니다. `1` 크기의 버튼 옆에는 `size="1"`을 사용하세요.

:::example {id="smart-components/close/sizes" label="크기" preview=inline}
:::

`height`은 크기와 별개로 높이를 지정합니다. `sf-button`처럼 `low`, `default`, `high`, `highest`를 사용할 수 있습니다. 버튼은 정사각형을 유지하고 X는 크기가 바뀌지 않습니다. `size` 없는 `<sf-button-close height="low">`은 알림 닫기 버튼처럼 32px이며 좁은 영역과 휴대전화에서는 28px입니다.

## 접근성

`<sf-button-close>`은 `Tab` 순서에 포함되는 버튼으로 `Enter`와 스페이스로 누를 수 있습니다. `aria-label`가 없으면 페이지 언어의 ‘닫기’를 이름으로 사용합니다. 같은 화면에 여러 개가 있으면 ‘알림 닫기’처럼 닫을 대상을 이름에 넣으세요. `disabled`는 모든 변형에서 X를 비활성화합니다.

네이티브 버튼 안에서는 이 요소가 기호로만 쓰입니다. 스크린 리더에서 숨기고 포커스를 받지 않으며 이름과 클릭은 외부 버튼이 처리합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | 버튼 모드의 영역은 아이콘 버튼의 컨트롤 크기 단계를 따릅니다(1/3=28px, 1/2=32, 1=40, 2=48, 3=56. 휴대전화에서는 각각 24, 28, 36, 44, 52). X도 해당 단계에 맞춥니다. 1/4와 4~7은 기호 전용 크기이며 버튼에서는 가장 가까운 컨트롤 단계를 사용합니다. 선 두께는 항상 2px입니다. |
| `height` | 문자열 | `default` | `low`, `default`, `high`, `highest` | sf-button 및 sf-button-icon와 같은 높이 규칙입니다. size는 X와 버튼 영역의 크기 단계를, height는 해당 단계에서 low, default, high, highest 중 높이를 선택합니다. 영역은 정사각형을 유지하고 X의 크기는 그대로입니다. 크기 1에서 데스크톱 높이는 32/40/48/56px, 휴대전화는 28/36/44/52px입니다. size를 생략하고 높이만 지정하면 기본 크기 1을 쓰고 좁은 영역에서는 한 단계 줄입니다. 따라서 알림 닫기에 쓰는 `<sf-button-close height="low">`은 32px, 좁은 영역과 휴대전화에서는 28px입니다. 명시한 size도 좁은 영역에서 한 단계 줄어들며 data-sf-density=’normal’로 원래 단계를 복원합니다. size와 height를 모두 생략하면 이전 기본 크기를 유지합니다. |
| `appearance` | 문자열 | `ghost` | `ghost`, `plain`, `media` | 모양(C14). 기본값 `ghost`은 주변 색상의 X이며 포인터를 올리거나 누르면 `radius`에 지정한 모양의 배경이 나타납니다. `plain`은 배경 없이 X만 진해지며 포커스 링을 표시합니다. 태그·입력 지우기·행에서 제거에 사용합니다. 사진과 동영상 위에서 쓰는 `media`는 두 테마 모두 어두운 반투명 원에 흰색 X입니다. |
| `radius` | 문자열 | `default` | `default`, `rounded` | `ghost`의 배경 모양입니다. 주변의 아이콘 버튼처럼 `default`는 모서리가 둥근 정사각형, `rounded`은 원입니다. `plain`에는 배경이 없으며 `media`는 항상 원입니다. |
| `scheme` | 문자열 | `on-surface` | `on-surface`, `on-surface-variant` | X 색상은 텍스트 색 또는 한 단계 옅은 색입니다. 포인터를 올리면 `on-surface`가 됩니다. `media`에서는 항상 흰색입니다. |
| `backdrop` | 문자열 | `surface` | `surface`, `color` | X를 배치한 표면입니다. 기본값 `surface`은 페이지, 카드, 창입니다. `color`는 색상 띠나 배너이며 해당 텍스트 색을 X에 사용하고 상태 단계 8/12에서 같은 색상을 배경에 적용합니다. |
| `disabled` | 예/아니요 | 아니요 | — | 비활성 버튼에는 배경이 없고 X는 비활성 색상을 사용합니다. Tab으로 이동할 수 없습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-button-close>`, 계약 `smart.button-close` 버전 `1.4.7` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 버튼으로 읽습니다. 레이블 또는 `aria-label`을 제공하는 것이 좋습니다. 키보드: `Tab`, `Enter`, `스페이스`. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/button-close` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-button-close` |

## 함께 보기

- [아이콘 버튼](/ko/smart/actions/icon-buttons/) — 아이콘으로 실행하는 다른 액션
- [모달 창](/ko/smart/overlays/modal/) — 자체 닫기 버튼이 있는 창
- [클래스 기반 닫기 버튼](/ko/components/actions/close/) — 정적 마크업에서 같은 X 표시를 사용하는 방법
- 레시피: [‘사이트 첫 화면과 프로모션’](/ko/recipes/decorate/hero-and-promo/)
