---
title: "배지"
description: "항목 옆에 짧은 상태, 분류 또는 개수를 표시합니다."
profile: reference
---

# 배지

:badge[sf-badge]{value=1.15.1 variant=outline scheme=on-surface size=1/2}

배지는 항목 옆에 짧은 상태, 분류 또는 개수를 표시하는 보조 정보입니다. 버튼, 필터 또는 [알림](/ko/components/feedback/alerts/) 용도로 쓰지 마세요. 텍스트 없이 상태만 표시할 때는 [상태 점](/ko/components/feedback/dot/)를 사용하세요.

## 예제

:::example {id="components/badges/basic" label="상태 배지"}
:::

## 마크업

위 예제는 최소한의 마크업입니다. `sf-badge` → `sf-badge-text-container` → `sf-badge-text` 순서로 중첩하고 아이콘 `sf-icon`는 `sf-badge-icon-container` 안에 넣습니다.

- `sf-badge` 블록에 모양, 색상, 크기 클래스를 하나씩 지정합니다. 모양과 색상을 생략하면 보조 텍스트 색으로 채워지고, 크기를 생략하면 `1/3` 단계를 사용합니다.
- `sf-badge-text`에 넣은 텍스트는 한 줄로 표시되며 공간이 부족하면 말줄임표로 줄입니다.
- 아이콘은 선택 사항입니다. 텍스트 앞이나 뒤에 놓을 수 있습니다.

다음 클래스로 배지를 조정할 수 있습니다.

- `sf-badge--line-text`는 주변 텍스트의 줄 높이와 글자 크기를 따르는 배지입니다. 별도의 크기를 지정하지 않습니다. 한 자리 숫자는 줄 높이와 같은 지름의 원으로 표시됩니다.
- `sf-badge--disabled`는 사용할 수 없는 선택 카드나 메뉴 항목 안의 배지입니다. 배지 모양과 관계없이 비활성 색상을 사용합니다.
- `sf-badge--dot`는 숫자 없이 기준 요소의 크기에 맞는 점을 표시합니다.
- `sf-badge-spinner`는 작업이 진행되는 동안 아이콘 자리에 스피너를 표시합니다. 배지 크기는 그대로입니다.

## 변형

### 보기

`sf-badge--main`, `sf-badge--tonal`, `sf-badge--outline` • [참조](#클래스)

기본 배지는 `neutral` 색으로 은은하게 채운 회색 배지입니다. 모양 클래스를 생략해도 같습니다. `sf-badge--tonal`에 역할이나 상태를 지정하면 해당 색으로 채워집니다. `sf-badge--outline`는 제목 옆의 버전이나 유형처럼 테두리만 있는 표식입니다. `sf-badge--main`는 주의가 필요한 오류 상태의 카운터(`sf-badge--main sf-badge--error`)에만 쓰는 단색 채우기입니다. 다른 색에서는 `main`도 은은한 채우기로 표시됩니다.

:::example {id="components/badges/types" label="배지 모양"}
:::

### 색상

`sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary` • [참조](#클래스)

테마 역할 `sf-badge--neutral`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--tertiary`, `sf-badge--on-surface`와 상태 `sf-badge--info`, `sf-badge--success`, `sf-badge--warning`, `sf-badge--error`에서 색상을 가져옵니다. 색상보다 전달하려는 의미에 맞춰 상태를 선택하세요. `on-surface`에는 은은한 채우기 모양이 없습니다.

:::example {id="components/badges/overview" label="모양별 배지 색상"}
:::

### 팔레트 색상

`sf-badge--<hue>` • [참조](#클래스)

카탈로그 분류나 프로젝트 태그처럼 데이터에서 정하는 색상은 [정적 팔레트](/ko/guide/colour/palettes/#고정-팔레트)에서만 가져오고, 색조 클래스 `sf-badge--teal`, `sf-badge--pink`, `sf-badge--violet`로 지정하세요. `red`부터 `gray`까지 열여섯 이름 모두 사용할 수 있습니다. 클래스가 배경(채우기 단계 24의 색조 50, `--sf-teal-50--alfa-24`)과 텍스트 색 `--sf-on-surface`를 직접 지정하므로 배지는 밝은 테마와 어두운 테마에서 똑같이 읽힙니다. 배지에 직접 색상 코드(`#00838f`)를 넣지 마세요. 성공이나 오류 같은 상태는 상태 클래스로 나타냅니다. 상태 클래스가 있으면 색조는 적용되지 않습니다. HTML 탭에서 마크업을 확인하세요.

:::example {id="components/badges/palette" label="팔레트 색상을 사용한 배지"}
:::

### 크기

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1` • [참조](#클래스)

`sf-badge--size-1/3`, `sf-badge--size-1/2`, `sf-badge--size-1`의 높이는 데스크톱과 모바일 모두 각각 24, 28, 32px입니다. 글자 크기, 안쪽 여백, 아이콘도 함께 바뀝니다. 같은 크기에서는 모양과 관계없이 높이가 같으므로 `tonal`, `outline`, `main`를 나란히 정렬할 수 있습니다. 주변 컨트롤과 같은 크기를 선택하세요. 한 자리 카운터에는 `sf-badge--figure`를 추가하면 너비와 높이가 같은 원이 됩니다.

:::example {id="components/badges/sizes" label="배지 크기"}
:::

텍스트와 가장자리 사이의 여백은 `--sf-space-1/2`로, 다른 간격과 마찬가지로 데스크톱에서 12px, 모바일에서 8px입니다. 조밀한 `sf-badge--tight`에는 크기별 여백이 적용됩니다.

:::example {id="components/badges/tight" label="기본 배지와 조밀한 배지 비교"}
:::

### 텍스트 줄 안에서

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2` • [참조](#클래스)

`sf-badge--line-1/2`, `sf-badge--line-1`, `sf-badge--line-2`는 배지를 같은 단계의 텍스트 줄에 맞춥니다. 배지 높이는 줄 높이와 같고 글자는 한 단계 작으며 세로 여백이 추가되지 않습니다. 표 행이나 입력란 줄의 높이가 유지됩니다.

:::example {id="components/badges/line" label="텍스트 줄에 맞춘 배지"}
:::

### 아이콘

`sf-badge-icon-container`의 아이콘은 배지의 논리적 시작이나 끝에 위치하며 배지의 색상과 크기를 따릅니다. 아이콘만 있는 배지나 축약된 카운터에는 `sr-only`로 전체 텍스트를 제공합니다. `sf-badge--icon-only`를 지정하면 정사각형 배지에 아이콘만 보이고, 숨겨진 텍스트가 배지의 이름으로 남습니다.

:::example {id="components/badges/icons" label="아이콘이 있는 배지"}
:::

### 기준 요소에 연결한 배지

카운터나 점을 기준 요소 안에 넣으면 프레임워크가 위치를 정합니다. 별도의 위치 유틸리티는 필요 없습니다. 아바타 `sf-avatar`, 아이콘 버튼 `sf-icon-button`, 아이콘이나 다른 요소를 감싸는 `sf-badge-anchor`를 기준으로 사용할 수 있습니다. 배지는 기준 요소의 바로 아래 자식이어야 합니다.

```html
<span class="sf-badge sf-badge--anchored" data-count="3"></span>
```

배지의 중심은 기준 요소의 위쪽 끝에 놓입니다. 왼쪽에서 오른쪽으로 쓰면 오른쪽, 반대면 왼쪽입니다. 원형에서는 원주의 45° 지점, 둥근 모서리에서는 모서리 원호의 같은 지점, 사각형에서는 꼭짓점입니다. 배지는 기준 요소와 겹치며 크기의 절반 이하만 밖으로 나옵니다. 아바타의 상태 표시기는 아래쪽 끝에 남습니다.

:::example {id="components/badges/anchored" label="기준 요소에 연결한 배지"}
:::

아이콘을 `sf-badge-anchor`로 감싸세요. 글리프 텍스트가 리거처이므로 `sf-icon` 안에 배지를 넣지 않습니다. 래퍼 크기는 `sf-badge-anchor--size-1/3`, `--size-1/2`, `--size-1`, `--size-2`, `--size-3` 중 하나이며 기본값은 `1`입니다. 모양은 `sf-badge-anchor--square`(기본), `--rounded`(컨트롤 모서리 반경), `--round` 중에서 선택합니다. 패키지 요소에도 같은 래퍼를 쓸 수 있습니다.

:::example {id="components/badges/anchor-wrapper" label="아이콘 래퍼"}
:::

| 속성 | 동작 |
|:---|:---|
| `data-count` | 정수입니다. `0`, 빈 값 또는 음수이면 배지를 숨깁니다. |
| `data-dot` | 새 항목이 있음을 숫자 없이 점으로 표시합니다. `data-count`를 지정하지 않았을 때 나타납니다. |
| `data-cap` | 임계값입니다. 기본값은 `99`이며, 임계값을 넘으면 `99+`로 표시합니다. |
| `data-label` | 점에는 의미를 설명하는 텍스트를 지정합니다. 카운터에는 숫자 자리에 `{count}`를 넣고 `\|`로 복수형을 구분합니다. 예: `{count} 요청\|{count} 요청\|{count} 요청`. |

`SF.AnchoredBadge` 컴포넌트 스크립트는 나중에 추가하거나 변경한 배지도 자동으로 감지하므로 페이지에서는 속성만 변경하면 됩니다. `SF.AnchoredBadge.init(scope)`는 하위 트리를 즉시 처리하고, `update(badge)`는 배지 하나를 처리합니다. 여러 요소가 연결해도 페이지당 스크립트 하나만 동작합니다. 이름이 바뀔 때만 갱신하므로 같은 문구가 중복되지 않습니다.

기준 요소의 크기에 따라 배지 크기가 정해집니다.

| 기준 요소 크기 | 카운터 | 점 | 링 |
|:---|:---|:---|:---|
| `1/4`, `1/3` | 점으로 표시 | 6px | 1px |
| `1/2` | 점으로 표시 | 8px | 2px |
| `1` | 높이 16px | 12px | 2px |
| `2` | 높이 16px | 12px | 2px |
| `3` | 높이 16px | 16px | 2px |

루트 글꼴 크기가 16px일 때의 값입니다. 아이콘 버튼과 래퍼는 자체 크기 `--size-N`를 따릅니다. 아바타 `1/4`, `1/3`와 줄 높이에 맞춘 아바타 `--line-1/2`, `--line-1`에는 `1/3`가 적용되고, 아바타 `1/2`, `--line-2`에는 `1/2`가 적용됩니다. `1/3` 및 `1/2`에서는 개수가 점으로 표시되지만 접근 가능한 이름과 도구 설명에는 숫자가 남습니다. 숫자는 같은 너비를 사용합니다. 한 자리는 원형이며 두세 자리면 배지가 가로로 늘어납니다.

기준 요소 위의 카운터와 점은 밝은 테마와 어두운 테마 모두 주의를 끄는 오류 역할 색상을 사용합니다. 배경은 `--sf-error`, 숫자는 `--sf-on-error`입니다. 배지 색상 클래스는 이 색을 바꾸지 않습니다.

배지 둘레의 고리는 기준 요소가 놓인 표면색을 사용합니다. 페이지에서 `--sf-badge-ring-color`를 지정하면 그 값이 우선합니다. 다음으로 드롭다운, 상황에 맞는 메뉴, 하위 메뉴, 관리자 메뉴 패널, 시트, 팝오버, 대화상자, 토스트 등 프레임워크 표면색을 따릅니다. 그 밖에는 페이지 표면 `--sf-surface-page`를 사용합니다. 두 테마 모두에 적용됩니다.

스마트 요소 [아바타](/ko/smart/content/avatar/), [아이콘](/ko/smart/content/icons/), [아이콘 버튼](/ko/smart/actions/icon-buttons/)는 입력 `badge-count`, `badge-dot`, `badge-cap`, `badge-label`에 따라 배지를 표시합니다. [레일 메뉴](/ko/components/navigation/menu/#카운터와-레일)에서는 행의 카운터가 아이콘 위로 이동합니다.

## 접근성

- 배지는 상호작용하지 않는 텍스트입니다. 포커스를 받지 않으며 별도 역할을 지정하지 않습니다.
- 텍스트로 의미를 전달하고 색상은 보조 수단으로 사용하세요.
- 장식 아이콘은 `aria-hidden="true"`로 숨기세요. 아이콘만 있는 배지나 ‘99+’처럼 줄인 배지는 `sr-only`에 전체 텍스트를 넣고 보이는 부분은 스크린 리더에서 숨깁니다.
- 카운터에는 ‘3’ 대신 ‘새 메시지 3개’처럼 맥락을 제공하세요. 주변 텍스트나 `sr-only`로 지정할 수 있습니다.
- 기준 요소 위의 배지는 접근 가능한 이름을 자동으로 구성합니다. 숫자와 점은 스크린 리더에서 숨기고 기준 요소나 이를 감싼 링크 또는 버튼의 `aria-label`에 ‘김민지, 읽지 않은 메시지 3개’처럼 문구를 추가합니다. 점은 새 항목이 있음을 알립니다. 영어 페이지에서는 ‘3 unread’ 또는 ‘new’로 읽습니다. `99+`를 적용해도 이름에는 정확한 개수가 들어갑니다.
- 사용자가 페이지를 보는 동안 값이 바뀌면 바깥 영역의 `aria-live` 또는 `role="status"`로 변경을 알리세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-badge` |
| 구성 요소 | `sf-badge-anchor`, `sf-badge-anchor--round`, `sf-badge-anchor--rounded`, `sf-badge-anchor--size-1`, `sf-badge-anchor--size-1/2`, `sf-badge-anchor--size-1/3`, `sf-badge-anchor--size-2`, `sf-badge-anchor--size-3`, `sf-badge-anchor--square`, `sf-badge-anchored-text`, `sf-badge-divider`, `sf-badge-icon-container`, `sf-badge-spinner`, `sf-badge-text`, `sf-badge-text-container`, `sf-badge-value`, `sf-badge-value-label` |
| 수정자 | `sf-badge--anchored`, `sf-badge--disabled`, `sf-badge--dot`, `sf-badge--error`, `sf-badge--figure`, `sf-badge--icon-only`, `sf-badge--info`, `sf-badge--line-1`, `sf-badge--line-1/2`, `sf-badge--line-2`, `sf-badge--line-text`, `sf-badge--main`, `sf-badge--neutral`, `sf-badge--on-surface`, `sf-badge--outline`, `sf-badge--primary`, `sf-badge--secondary`, `sf-badge--success`, `sf-badge--tertiary`, `sf-badge--tight`, `sf-badge--tonal`, `sf-badge--warning` |
| 크기 | `sf-badge--size-1`, `sf-badge--size-1/2`, `sf-badge--size-1/3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-badge`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-badge-background-color` | 배지 채우기입니다. `sf-badge--<색조>` 색상 클래스보다 우선합니다. 해당 클래스는 채우기 단계 24의 색조 50을 사용합니다. | `var(--sf-surface-container)`. 모양, 색상 체계, 상태, 색조에 따라 달라집니다. |
| `--sf-badge-color` | 텍스트와 아이콘 색상입니다. `sf-badge--<색조>` 색상 클래스보다 우선합니다. 해당 클래스는 --sf-on-surface를 적용합니다. | `var(--sf-on-surface)`. 모양, 색상 체계, 상태, 색조에 따라 달라집니다. |
| `--sf-badge-border-color` | 두께가 지정된 테두리의 색상입니다. 기본값은 은은한 가장자리의 그래픽 색상이며 반전 영역처럼 테두리가 필요한 곳에서 보입니다. 기본 두께가 0이면 보이지 않습니다. | `var(--sf-on-neutral-container-graphic)`. 모양, 색상 체계, 상태에 따라 달라집니다. |
| `--sf-badge-border-width` | 모든 변의 테두리 두께를 길이로 지정합니다. 테두리는 배지 안쪽의 여백을 차지하므로 테두리 유무에 관계없이 같은 크기의 배지는 높이가 같습니다. | `0`. 스타일에 따라 다릅니다. |
| `--sf-badge-radius` | 모서리 반경 | `var(--sf-radius-circle)` |
| `--sf-badge-padding-inline` | 텍스트 앞뒤 여백의 기본값은 모든 크기에서 --sf-space-1/2입니다. sf-badge--tight(sf-badge tight)는 --sf-space-1/3, 한 자리 숫자와 클래스 기반 카운터는 원형을 유지하기 위해 --sf-space-1/4를 사용합니다. 아이콘 전용 배지(sf-badge--icon-only)는 세로 여백과 같은 값을 사용해 정사각형을 유지합니다. | `var(--sf-space-1/2)`. 크기와 tight 설정에 따라 달라집니다. |
| `--sf-badge-padding-block` | 텍스트 위아래 여백 | `var(--sf-ui-1/3--space-y-tightness-low)`. 크기에 따라 다릅니다. |
| `--sf-badge-gap` | 아이콘과 텍스트 사이의 간격입니다. 이름과 값이 있는 배지에서는 구분선 양옆 간격이며 값은 `--sf-space-1/3`입니다. | `var(--sf-space-1/4)` |
| `--sf-badge-ring-color` | 아바타, 아이콘, 아이콘 버튼 위에서 배지를 구분하는 고리입니다. 기준 요소가 놓인 표면색을 사용합니다. 메뉴, 목록, 시트, 대화상자, 토스트 등은 자체 표면색을 지정합니다. 페이지에서 별도로 그린 표면에는 직접 지정하세요. | `var(--sf-surface-place)` |
| `--sf-badge-divider-color` | 하나의 배지 안에서 이름과 값을 나누는 1px 구분선(‘sf-wizard | 1.5.3’). 테두리가 있는 배지에서는 테두리 색을, 채운 배지에서는 `--sf-outline`를 사용합니다. | `var(--sf-outline)`. 모양, 색상 체계, 상태에 따라 달라집니다. |

```css
.sf-badge {
  --sf-badge-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-badge`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-badge--anchor-border` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar > .sf-badge--anchored`의 값은 `var(--sf-avatar--border-top-width, var(--sf-a0))`입니다. | `--sf-badge--anchored-inset`, `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchor-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-avatar > .sf-badge--anchored`의 값은 `var(--sf-avatar--border-top-right-radius, var(--sf-avatar-radius, var(--sf-radius-circle)))`입니다. | `--sf-badge--anchored-inset` |
| `--sf-badge--anchored-count` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-micro--count-1)`입니다. | `--sf-badge--anchored-size` |
| `--sf-badge--anchored-dot` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-micro--point-1)`입니다. | `--sf-badge--anchored-size`, `--sf-badge--anchored-max`, `--sf-dot-item--size` |
| `--sf-badge--anchored-font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-text-size-1/4)`입니다. | `font-size` |
| `--sf-badge--anchored-inset` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `calc(min(var(--sf-badge--anchor-radius), 50% + var(--sf-badge--anchor-border)) * 0.29289)`입니다. | `top`, `inset-block-start`, `inset-inline-start` |
| `--sf-badge--anchored-max` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `none`입니다. | `max-width`, `max-inline-size` |
| `--sf-badge--anchored-padding` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-a4)`입니다. | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-badge--anchored-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-badge--anchored-count)`입니다. | `height`, `block-size`, `min-height`, `min-block-size`, `min-width`, `min-inline-size`, `line-height` |
| `--sf-badge--background-color` | `var(--sf-badge-background-color, var(--sf-surface-container))` | `background-image`, `background-color`, `--sf-dot-item--background-color` |
| `--sf-badge--border-bottom-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-bottom`, `padding-block-end`, `border-bottom-width`, `--sf-badge--line-box` |
| `--sf-badge--border-color` | `var(--sf-badge-border-color, transparent)` | `--sf-badge--divider-color`, `border-color` |
| `--sf-badge--border-inline-end-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-end`, `border-inline-end-width` |
| `--sf-badge--border-inline-start-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-inline-start`, `border-inline-start-width` |
| `--sf-badge--border-style` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge--outline`의 값은 `solid`입니다. | `border-style` |
| `--sf-badge--border-top-width` | `var(--sf-badge-border-width, var(--sf-a0))` | `padding-top`, `padding-block-start`, `border-top-width`, `--sf-badge--line-box` |
| `--sf-badge--color` | `var(--sf-badge-color, var(--sf-on-surface))` | `--sf-badge--value-color`, `--sf-icon--color`, `--sf-badge-text--color`, `--sf-badge--divider-color`, `color` |
| `--sf-badge--divider-color` | `var(--sf-badge-divider-color, var(--sf-outline))` | `background-color` |
| `--sf-badge--font-size` | `var(--sf-text-size-1/3)` | `font-size`, `--sf-icon--font-size`, `--sf-badge-text--font-size` |
| `--sf-badge--gap` | `var(--sf-badge-gap, var(--sf-space-1/4))` | `gap` |
| `--sf-badge--line-1` | `var(--sf-c2)` | `--sf-badge--line-height` |
| `--sf-badge--line-box` | `calc(var(--sf-badge--line-height) - max(var(--sf-a0), calc(var(--sf-badge--border-top-width) - var(--sf-badge--padding-block))) - max(var(--sf-a0), calc(var(--sf-badge--border-bottom-width) - var(--sf-badge--padding-block))))` | `line-height`, `--sf-badge-text--line-height` |
| `--sf-badge--line-height` | `var(--sf-badge--line-1/3)` | `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge-spinner--size` |
| `--sf-badge--min-size` | `calc(var(--sf-badge--line-height) + 2 * var(--sf-badge--padding-block))` | `min-height`, `min-block-size`, `min-width`, `min-inline-size` |
| `--sf-badge--padding-block` | `var(--sf-badge-padding-block, var(--sf-badge--space-y-1/3))` | `padding-top`, `padding-block-start`, `padding-bottom`, `padding-block-end`, `--sf-badge--min-size`, `--sf-badge--line-box`, `--sf-badge--padding-inline-start`, `--sf-badge--padding-inline-end` |
| `--sf-badge--padding-inline-end` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-end` |
| `--sf-badge--padding-inline-start` | `var(--sf-badge-padding-inline, var(--sf-badge--side-room))` | `padding-inline-start` |
| `--sf-badge--ring` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-badge-ring-color, var(--sf-badge--surface, var(--sf-surface-place)))`입니다. | `box-shadow`, `outline` |
| `--sf-badge--ring-fill` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-surface-place-fill, transparent)`입니다. | `box-shadow` |
| `--sf-badge--ring-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--anchored`의 값은 `var(--sf-micro--ring-1)`입니다. | `box-shadow`, `outline` |
| `--sf-badge--side-room` | `var(--sf-space-1/2)` | `--sf-badge--padding-inline-end`, `--sf-badge--padding-inline-start` |
| `--sf-badge--side-tight` | `var(--sf-space-1/3)` | `--sf-badge--side-room` |
| `--sf-badge--space-y-1` | `var(--sf-a4)` | `--sf-badge--padding-block` |
| `--sf-badge--text-max` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge:has(> .sf-badge-divider)`의 값은 `var(--sf-measure-28)`입니다. | `max-width`, `max-inline-size` |
| `--sf-badge--tonal-edge` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge:where(.sf-badge--tonal, .sf-badge--main:not(.sf-badge--error):not(.sf-badge--danger), :not(.sf-badge--main):not(.sf-badge--tonal):not(.sf-badge--outline)):is(.sf-badge--neutral, .sf-badge--on-surface)`의 값은 `var(--sf-on-neutral-container-graphic)`입니다. | `--sf-badge--border-color` |
| `--sf-badge--value-color` | `var(--sf-badge-color, var(--sf-badge--color))` | `color` |
| `--sf-badge-anchor--radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge-anchor`의 값은 `var(--sf-radius-square)`입니다. | `--sf-badge--anchor-radius` |
| `--sf-badge-spinner--size` | `var(--sf-text-size-1/3)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-badge-text--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge.sf-badge--tonal .sf-badge-text`의 값은 `var(--sf-badge-color, var(--sf-badge--color))`입니다. | `color` |
| `--sf-badge-text--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge--size-1 .sf-badge-text`의 값은 `var(--sf-badge--font-size)`입니다. | `font-size` |
| `--sf-badge-text--line-height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-badge--size-1 .sf-badge-text`의 값은 `var(--sf-badge--line-box)`입니다. | `line-height` |

## 관련 문서

- [상태 점](/ko/components/feedback/dot/)
- [알림](/ko/components/feedback/alerts/)
- [스마트 배지 컴포넌트](/ko/smart/feedback/badges/)
