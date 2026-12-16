---
title: "표시 및 숨기기"
description: "이 컴포넌트는 2027년 1월 1일까지 지원됩니다. 펼칠 수 있는 섹션에는 아코디언을, 단순한 블록에는 details와 summary를 사용하세요."
profile: reference
---

# 표시 및 숨기기

:badge[sf-hide-show]{variant=outline scheme=on-surface size=1/2} :badge[1.0.2]{variant=outline scheme=on-surface size=1/2}

`sf-hide-show`은 SIMAI Framework에서 지원 종료 예정입니다. 2027년 1월 1일까지는 기존과 같은 모양과 동작을 유지하며, 페이지에서 처음 사용하면 `SF.deprecations`에 기록됩니다. 새 마크업에는 다음 방식을 사용하세요.

| 이전 방식 | 권장 방식 |
|:---|:---|
| `sf-hide-show`을 사용하는 접이식 섹션 또는 섹션 그룹 | [아코디언](/ko/components/content/accordion/) |
| 간단한 ‘표시/숨기기’ 블록 | 기본 HTML 요소 `details` 및 `summary` |

아래는 기존 페이지에서 사용 중인 이전 마크업입니다.

## 예제

:::example {id="components/hide-show/overview" label="‘표시’ 및 ‘숨기기’"}
:::

## 마크업

위 예제의 기본 마크업은 루트 `sf-hide-show`, `data-action` 속성이 있는 버튼, 그리고 같은 루트 안에서 `data-content` 속성이 지정된 콘텐츠로 구성됩니다.

- `data-action`에는 `show`, `hide` 또는 `toggle`를 지정할 수 있습니다. 버튼과 콘텐츠는 같은 루트 안에 있어야 합니다. 중첩된 `sf-hide-show`은 자신의 구성 요소만 제어합니다.
- 여러 콘텐츠 영역을 지정하면 모두 함께 표시되거나 숨겨집니다. `data-content`이 없으면 루트의 하위 요소 중 버튼을 제외한 모든 요소가 콘텐츠로 간주됩니다.
- 스크립트는 루트의 `data-state`에 현재 상태를 `shown` 또는 `hidden`으로 기록합니다.
- 별도의 컴포넌트 CSS는 없습니다. 숨김 처리는 HTML 기본 속성 `hidden`이 담당하며 레이아웃에는 유틸리티를 사용합니다.

## 변형

### 버튼

표시와 숨기기에 서로 다른 레이블을 사용할 때는 `show`과 `hide` 버튼을 한 쌍으로 구성하세요. 스크립트는 이미 실행된 동작의 버튼을 숨기고 다른 버튼으로 포커스를 옮깁니다. `toggle` 버튼 하나를 사용하면 그 자리에서 상태만 전환합니다.

:::example {id="components/hide-show/toggle" label="단일 토글 버튼"}
:::

## 상태

### 숨김

처음부터 콘텐츠를 숨기려면 루트에 `data-state="hidden"`을 지정하거나 콘텐츠에 `hidden` 속성을 추가하세요. 스크립트 실행 전에도 콘텐츠가 잠깐 나타나지 않습니다.

:::example {id="components/hide-show/initial-hidden" label="숨김"}
:::

## 접근성

- 각 버튼의 `aria-controls`에는 제어하는 콘텐츠의 `id` 목록이, `aria-expanded`에는 현재 상태가 설정됩니다. 콘텐츠에 `id`가 없으면 스크립트가 생성합니다.
- 숨겨진 콘텐츠에는 `hidden` 속성이 지정되어 화면에 표시되지 않으며 스크린 리더도 읽지 않습니다.
- 한 쌍의 버튼 중 클릭한 버튼이 숨겨지면 포커스가 다른 버튼으로 이동합니다.
- 버튼의 텍스트로 동작이나 대상을 명확히 알리세요. 예를 들어 ‘더 보기’보다 ‘약관 표시’가 구체적입니다.

## JavaScript

컴포넌트 스크립트는 페이지가 로드될 때와 마크업이 추가될 때 `.sf-hide-show` 루트를 찾습니다. 상태가 바뀌기 전 루트에서 버블링 이벤트 `sf-hide-show:change`가 발생합니다. `detail`에는 `action`(`show`, `hide` 또는 `toggle`), `hidden`, 새 상태인 `shown`가 포함됩니다. `preventDefault()`을 호출하면 변경을 취소할 수 있습니다.

:::example {id="components/hide-show/cancel" label="숨기기 취소"}
:::

```js
document.querySelector('#filters').addEventListener('sf-hide-show:change', (event) => {
  if (event.detail.hidden && hasUnsavedChanges()) event.preventDefault();
});
```

컴포넌트는 `HideShow` 클래스를 등록합니다. `new HideShow(root).init()`은 루트를 수동으로 초기화하고 `show()`, `hide()`, `toggle()` 메서드는 같은 이벤트를 발생시키며 상태를 변경합니다. `SF.Loader.ready('HideShow', callback)`은 `sf-loader-init` 이벤트 후 클래스를 전달합니다. `sf-show`, `sf-hide`, `sf-hide-show-content` 클래스는 각각 `data-action="show"`, `data-action="hide"`, `data-content`의 별칭입니다.

## 관련 문서

- [아코디언](/ko/components/content/accordion/)
