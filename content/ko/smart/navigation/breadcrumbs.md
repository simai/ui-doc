---
title: "이동 경로"
description: "사이트 루트에서 현재 페이지까지의 경로를 표시하고 긴 경로는 접습니다."
---

# 이동 경로

:badge[sf-breadcrumbs]{variant=outline scheme=on-surface size=1/2} :badge[1.2.11]{variant=outline scheme=on-surface size=1/2}

이동 경로는 상위 섹션 링크와 마지막의 현재 페이지 이름으로 사이트 계층에서 페이지 위치를 보여 줍니다. 긴 경로는 자동으로 접힙니다. 문자열이나 구조화된 데이터로 경로를 지정하세요. 사용자가 상위 섹션으로 돌아갈 필요가 있는 3단계 이상의 페이지에 적합합니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [이동 경로](/ko/components/navigation/breadcrumbs/)을 사용하세요.

## 예제

:::example {id="smart-components/breadcrumbs/overview" label="상품으로 이동하는 경로" preview=sandbox log="sf-breadcrumbs-press" log_console=true log_open=false}
:::

## 마크업

`items`로 경로 항목을 지정합니다.

```html
<sf-breadcrumbs aria-label="상품으로 이동하는 경로" items="카탈로그::href=/catalog|조명"></sf-breadcrumbs>
```

축약 표기는 `|`로 항목을 나누고 `::` 뒤에 항목 필드를 쉼표로 구분해 쓰는 문자열입니다(`카탈로그::href=/catalog|조명`). 필드는 `href`, `icon`, `target`, `rel`, `aria-label`와 플래그 `disabled`입니다. 전체 표기는 같은 필드와 `label` 레이블이 담긴 JSON 배열입니다. 같은 속성을 지정한 자식 `<sf-breadcrumbs-item>` 요소로도 전달할 수 있습니다.

마지막 항목은 현재 페이지입니다. 링크 대신 텍스트로 표시하고 `aria-current="page"`를 설정합니다. `href`가 있는 항목은 링크, 주소가 없는 항목은 버튼입니다. 버튼 클릭은 애플리케이션에서 이벤트로 처리합니다.

## 변형

### 아이콘

`separator-icon`, `home-label`, `home-icon` • [참조 문서](#속성)

항목의 `icon` 필드로 아이콘을 지정합니다. `separator-icon`는 구분 기호를 변경하며 기본값은 `chevron_right`입니다. 첫 항목에 자체 레이블이 없으면 `home-label` 및 `home-icon`가 이름을 제공합니다.

:::example {id="smart-components/breadcrumbs/icons" label="아이콘"}
:::

### 긴 경로

`max-items` • 기본값 `0` • [참조 문서](#속성)

경로가 한 줄에 들어가지 않으면 가운데 항목을 ‘…’ 버튼으로 접고 첫 항목과 마지막 몇 항목을 남깁니다. 버튼을 누르면 이벤트의 `item.hiddenItems`에 숨겨진 항목을 전달합니다. 선택적 `max-items`를 3 이상으로 지정하면 항목 수가 이 값을 초과해도 접습니다. `0`(기본값)이면 개수 제한이 없습니다.

:::example {id="smart-components/breadcrumbs/long-path" label="긴 경로"}
:::

### 현재 페이지

`current` • 기본값 `last` • [참조 문서](#속성)

`current="last"`는 마지막 항목을 현재 페이지로 표시하고 링크를 만들지 않습니다. `current="none"`는 페이지 제목 위에 상위 섹션만 표시합니다. 현재 페이지 이름은 제목에서 제공하며 주소가 있는 각 항목은 링크입니다. `sf-header-page` 페이지 헤더에서는 이 방식이 기본값입니다.

:::example {id="smart-components/breadcrumbs/current" label="현재 페이지를 포함하는 경로와 제목 위의 상위 경로"}
:::

### 같은 수준의 섹션

`siblings` • [참조 문서](#속성)

`siblings`는 항목 뒤에 화살표 버튼을 추가해 같은 수준 섹션 메뉴를 엽니다. 예를 들어 카탈로그까지 올라가지 않고 ‘프라이팬’에서 ‘냄비’로 이동할 수 있습니다. 각 항목의 `siblings` 필드에 `{label, href}` 목록으로 지정하며 같은 수준 항목이 없으면 버튼을 표시하지 않습니다.

:::example {id="smart-components/breadcrumbs/siblings" label="같은 수준의 섹션 메뉴"}
:::

## 상태

### 사용할 수 없는 항목

항목 필드에 `disabled` 플래그를 설정하면 비활성화됩니다.

:::example {id="smart-components/breadcrumbs/state-disabled" label="사용할 수 없는 항목"}
:::

## 동작

### 경로 항목 누르기

항목을 누르면 취소 가능하고 버블링되는 `sf-breadcrumbs-press` 이벤트가 발생합니다. `event.detail`의 `item`에는 항목 데이터(`label`, `href`, `value`, `ellipsis` 등), `index`에는 표시된 순서, `items`에는 표시된 전체 항목이 있습니다. ‘…’ 버튼의 `item`에는 `ellipsis: true` 및 `hiddenItems`가 있습니다. `onItemClick(handler)` 도우미는 핸들러에 항목 데이터, `detail`, 이벤트를 전달합니다(`(item, detail, event)`).

`event.preventDefault()`는 ‘…’ 펼치기만 취소합니다. `href`가 있는 항목은 일반 링크이므로 링크 이동은 취소되지 않습니다.

단일 페이지 애플리케이션에서는 `href` 없이 `value`를 지정해 항목을 버튼으로 표시하고 페이지에서 이동을 처리하세요.

```js
const crumbs = document.querySelector('sf-breadcrumbs');
crumbs.onItemClick((item) => {
  if (item.href || item.ellipsis) return;
  router.navigate(item.value);
});
```

예제는 `href` 없이 `value`로 경로 항목을 지정합니다. 페이지의 간단한 라우터가 새로고침 없이 선택한 섹션을 표시합니다.

:::example {id="smart-components/breadcrumbs/router" label="새로고침 없이 이동하기" preview=sandbox log="sf-breadcrumbs-press" log_open=false}
:::

## 접근성

- 루트는 접근 가능한 이름이 있는 `nav` 랜드마크입니다. 러시아어 페이지에서 기본 이름은 ‘이동 경로’에 해당합니다. 한 페이지에 경로가 여러 개라면 `aria-label`로 각각 이름을 지정하세요.
- ‘…’ 버튼의 기본 접근 가능한 이름은 페이지 언어를 따릅니다(러시아어는 ‘숨겨진 이동 경로 표시’에 해당). `expand-label`로 이름을 바꿀 수 있습니다.
- 링크와 ‘…’ 버튼은 일반 `Tab` 정지점입니다. 현재 페이지는 포커스를 받지 않고 `aria-current="page"`로 표시됩니다.
- 구분 기호와 아이콘은 보조 기술에서 숨깁니다. 아이콘만 있는 항목은 `aria-label` 필드로 이름을 제공합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `current` | 문자열 | `last` | `last`, `none` | 어떤 항목을 현재 페이지로 볼지 지정합니다. last는 current로 표시된 항목을, 없으면 current: false가 아닌 마지막 항목을 사용합니다. none은 페이지 제목 위에 상위 경로만 표시하고 주소가 있는 각 항목을 링크로 만듭니다. sf-header-page의 path 슬롯에서는 none이 기본값입니다. |
| `siblings` | 예/아니요 | 아니요 | — | 항목 뒤 버튼으로 같은 수준 항목(items[].siblings) 메뉴를 제공합니다. 기본값은 꺼짐입니다. |
| `separator-icon` | 문자열 | `chevron_right` | — | — |
| `home-icon` | 문자열 | `home` | — | — |
| `home-label` | 문자열 | 비어 있음 | — | — |
| `item-class` | 문자열 | 비어 있음 | — | — |
| `link-class` | 문자열 | 비어 있음 | — | — |
| `current-class` | 문자열 | 비어 있음 | — | — |
| `separator-class` | 문자열 | 비어 있음 | — | — |
| `container-class` | 문자열 | 비어 있음 | — | — |
| `expand-label` | 문자열 | — | — | 비워 두면 페이지 언어의 기본 문구를 사용합니다(영어는 ‘Show hidden breadcrumbs’). |
| `expand-on-ellipsis` | 예/아니요 | 예 | — | ‘…’ 클릭 시 옆에 메뉴를 열어 숨긴 항목을 표시할지 지정합니다. false이면 페이지에서 sf-breadcrumbs-press를 처리합니다. |
| `max-items` | 정수 | `0` | 0 이상 | 표시할 항목 수(3 이상)입니다. 시작 항목, ‘…’, 끝 항목을 표시합니다. 기본값 0에서는 개수 제한 없이 한 줄에 들어가지 않을 때만 접습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 비워 두면 페이지 언어의 기본 이름을 사용합니다(영어는 ‘Breadcrumb’). |
| `items` | 목록 | `[]` | — | — |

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
| `getCapturedItems()` | 목록: 객체 | 수집한 자식 sf-breadcrumbs-item를 일반 항목 객체(label, href, icon, current, active, disabled, ellipsis, target, rel, itemClass, containerClass, ariaLabel, value, hiddenItems)로 읽습니다. |
| `getDisplayItems(items?: array)` | 목록: 객체 | 화면에 표시된 상태의 항목을 반환합니다. 펼치지 않은 상태에서는 max-items와 가용 공간 때문에 접힌 항목을 하나의 말줄임표 항목 안에 보관합니다. 표시 항목의 순서를 다시 매기며 현재 항목은 최대 하나입니다. |
| `setState(nextState?: object)` | 객체 | 각 키를 태그 속성으로 기록합니다(camelCase는 kebab-case로 변환). 배열은 JSON, true는 빈 속성으로 설정하고 false/null/undefined는 속성을 제거합니다. 태그를 반환합니다. |
| `onItemClick(handler: function, options?: object\|boolean)` | 객체 | sf-breadcrumbs-press 핸들러를 추가하며 (item, detail, event)를 전달합니다. 태그를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-breadcrumbs-press` | `{ item: object, index: number, items: array }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-breadcrumbs>`, 계약 `smart.breadcrumbs` 버전 `1.2.11` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드를 불러오는 동안 컴포넌트 위치에 ‘행’ 자리표시자가 표시됩니다(서버에서 `data-sf-skeleton="line"` 출력). 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참고하세요. |
| 접근성 | 스크린 리더는 탐색 영역으로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. `Tab`로 이동하며 링크에서는 `Enter`, ‘…’ 버튼에서는 `Enter` 또는 `스페이스`를 사용합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/breadcrumbs` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-breadcrumbs` |

## 함께 보기

- [단계](/ko/smart/navigation/steps/) — 순차적인 프로세스 단계.
- [트리](/ko/smart/navigation/tree/) — 전체 섹션 계층을 한눈에 표시.
- [클래스 기반 이동 경로](/ko/components/navigation/breadcrumbs/) — 정적 마크업으로 구현한 같은 경로.
- 레시피: [‘관리자 화면 골격’](/ko/recipes/navigate/admin-frame/), [‘게시물 카드’](/ko/recipes/edit/record-card/), [‘레코드 목록’](/ko/recipes/find/resource-list/)
