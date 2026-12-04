---
title: "콘텐츠 슬라이더"
description: "화살표, 점 표시기 및 썸네일을 사용해 같은 수준의 슬라이드를 한 번에 하나씩 표시합니다."
profile: reference
---

# 콘텐츠 슬라이더

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[2.2.0]{variant=outline scheme=on-surface size=1/2}

콘텐츠 슬라이더는 이미지, 카드 등 같은 수준의 콘텐츠를 한 번에 하나씩 표시합니다. 화살표와 점 표시기로 이동하세요. 모든 항목을 동시에 볼 필요가 없을 때 적합하며 일반 목록이나 그리드를 무조건 대체하지 마세요.

정적 마크업 및 서버 템플릿에는 클래스 기반 슬라이더를 사용하세요. [Smart 슬라이더](/ko/smart/content/slider/) `<sf-slider>`는 같은 마크업을 생성하고 썸네일 갤러리를 추가합니다. 캐러셀 `sf-carousel`은 이 슬라이더의 [이전 이름](/ko/components/overlays-media/carousel/)입니다. 제공되는 화살표와 점 표시기가 맞지 않는 자체 트랙이 필요할 때만 [슬라이드 전환 엔진](/ko/components/tools/swiper/)을 직접 사용하세요.

## 예제

:::example {id="components/slider/overview" label="화살표가 있는 슬라이더"}
:::

## 마크업

기본 구조는 `sf-slider` → `sf-slider-main swiper` → `swiper-wrapper` → `swiper-slide` → `sf-slider-slide`입니다. 옆의 `sf-slider-controls`에는 화살표 `sf-slider-arrows`과 점 표시기 `sf-slider-dots`을 놓습니다.

- 스크립트는 `.sf-slider`로 슬라이더를 찾고 `swiper` 컴포넌트의 [슬라이드 전환 엔진](/ko/components/tools/swiper/) 엔진으로 초기화합니다. `swiper`, `swiper-wrapper`, `swiper-slide` 클래스가 엔진에 필요합니다.
- 화살표에는 `sf-slider-button-prev` 및 `sf-slider-button-next` 클래스와 각각의 `aria-label`가 있는 아이콘 버튼(`sf-icon-button`)을 사용하세요.
- 점 표시기는 빈 `sf-slider-dots ... sf-slider-pagination`로 만들면 스크립트가 슬라이드 수에 맞춰 `sf-slider-dots-dot` 버튼을 추가합니다.
- 마우스, 터치 또는 펜으로 슬라이드를 끌 수 있습니다. 슬라이드 너비의 15%를 넘게 끌거나 빠르게 쓸면 옆 슬라이드로 이동하고 그렇지 않으면 원래 위치로 돌아갑니다. 세로 동작은 페이지를 스크롤하고 드래그 직후에는 아래 링크가 실행되지 않습니다. 내부 필드의 키 입력은 유지됩니다. `data-swiper-allow-touch-move="false"`은 모든 드래그를, `data-swiper-simulate-touch="false"`는 마우스 드래그만 끕니다.
- 스크립트는 보이지 않는 슬라이드에 `inert`을 적용하여 내부 링크와 버튼이 포커스를 받지 않게 합니다.
- `sf-slider-thumbnails` 트랙의 `sf-slider-thumbnail` 썸네일은 버튼입니다. 각 이름은 이미지의 `alt`에서 가져오며 현재 썸네일은 `aria-current`로 표시합니다. 트랙 전체가 하나의 Tab 정지점이고 방향키, Home, End로 슬라이드를 이동합니다. 완성형 썸네일 갤러리는 [Smart 슬라이더](/ko/smart/content/slider/)에서 제공합니다.
- `data-ratio`(`16/9`, `4/3`, `3/2`, `1/1`, `21/9`)로 이미지 슬라이드 트랙의 비율을 유지합니다.
- `data-autoplay`은 보이는 일시 정지 버튼 `sf-slider-rotation`가 있을 때만 자동으로 슬라이드를 넘깁니다. 내부에 포커스가 있으면 멈추고 동작 줄이기 설정에서는 시작하지 않습니다. 버튼 레이블은 `data-pause-label`과 `data-play-label`로 지정합니다.

## 변형

### 탐색 컨트롤 위치

`sf-slider--content` • [참조](#클래스)

기본값은 이미지와 같은 미디어 위에 화살표와 점을 겹쳐 표시합니다. `sf-slider--content`은 동작과 텍스트가 있는 카드에 맞춰 컨트롤을 한 줄로 슬라이드 아래에 배치하고 카드의 원래 높이를 유지합니다. 다음 카드 일부가 보입니다. `data-slides-per-view`으로 개수를 지정하지 않으면 기본 1.15장, `sm` 너비부터 2.2장이 표시됩니다.

:::example {id="components/slider/content" label="탐색 컨트롤 위치"}
:::

### 화살표

`sf-slider-arrows`, `sf-slider-arrows--plate`, `sf-slider-arrows--light`, `sf-slider-arrows--dark` • [참조](#클래스)

기본 `sf-slider-arrows`은 배경이 없는 차분한 화살표로 페이지 배경에 놓인 카드에 적합합니다. `sf-slider-arrows--plate`는 어떤 이미지 위에서도 보이도록 그림자가 있는 표면에 화살표를 배치합니다. `sf-slider-arrows--light`은 두 테마에서 모두 밝은 원과 어두운 화살표를 표시하며 그 위에 호버와 누름 효과를 적용합니다. `sf-slider-arrows--dark`는 어두운 원을 사용합니다.

:::example {id="components/slider/arrows" label="화살표"}
:::

### 점 및 카운터

`sf-slider-dots--plate`, `sf-slider-dots--bare` • [참조](#클래스)

점은 모든 크기에서 8px이며 현재 점은 기본 강조색의 24×8px 막대가 됩니다. `sf-slider-dots--plate`은 이미지 위 배경에, `sf-slider-dots--bare`는 카드 아래 줄 시작에 배치합니다. 전체 표시기가 하나의 Tab 정지점이며 방향키, Home, End로 이동합니다. 슬라이드가 8개 이상이면 점 대신 ‘2 / 12’ 형식의 카운터(`sf-slider-dots--count`)를 표시합니다.

:::example {id="components/slider/dots" label="배경 위와 카드 아래의 점 표시기"}
:::

### 이미지 안에 위치 표시

`data-indicator="inside"` • [콘텐츠 슬라이더](/ko/smart/content/slider/)

이미지 또는 히어로 슬라이더의 블록에 `data-indicator="inside"`을 지정하면 점(`sf-slider-dots--bare`)과 일시 정지 버튼이 이미지 아래쪽 가장자리에서 `--sf-slider-dots-offset-block`(기본값 `--sf-space-2`)만큼 위에 놓입니다. 배경이나 음영 없이 한 줄에 표시하며 ‘2 / 12’ 카운터는 끝 모서리에 놓습니다. 속성이 없으면 이미지 아래에 표시합니다. 카드 슬라이더(`sf-slider--content`)와 썸네일 슬라이더는 항상 이미지 아래에 배치합니다.

슬라이드 변경, 이미지 로드 및 크기 변경 시 슬라이더가 점 아래의 이미지 영역을 측정해 더 잘 보이는 밝은 `--sf-on-surface-media` 또는 어두운 `--sf-surface-media-active` 색상을 선택합니다. CORS 없는 타 사이트 이미지, 동영상, 배경 이미지처럼 측정할 수 없거나 무늬가 복잡하면 밝은 점과 어두운 1px 링을 사용합니다. `data-indicator-ink="light"`, `"dark"` 또는 `"outline"`로 자동 측정 없이 색상을 지정할 수 있으며 `--sf-slider-indicator-ink` 변수가 모든 설정에 우선합니다.

[콘텐츠 슬라이더](/ko/smart/content/slider/)에서는 같은 설정을 `indicator="inside"`와 `indicator-ink` 속성으로 지정합니다. 예제도 이 방식을 사용합니다.

:::example {id="components/slider/inside" label="이미지 위의 점 표시기"}
:::

### 반복

기본값은 첫 슬라이드와 마지막 슬라이드에서 멈춥니다. 시작과 끝이 중요하지 않을 때만 `data-loop="true"`로 순환시키세요.

:::example {id="components/slider/loop" label="끝에서 멈추는 슬라이더와 순환 슬라이더"}
:::

### 자동 재생, 비율 및 카운터

`data-autoplay`이 있는 슬라이더는 `sf-slider-rotation-place` 안에 `sf-slider-rotation` 일시 정지 버튼이 있어야 자동 재생됩니다. 이미지 위에서는 버튼을 위쪽 끝 모서리의 배경에 표시합니다. `data-ratio="16/9"`는 트랙의 비율을 유지하며 슬라이드는 프레임을 채웁니다. 슬라이드가 8개 이상이면 점 대신 ‘2 / 12’ 카운터가 표시됩니다.

:::example {id="components/slider/autoplay" label="비율과 일시 정지 버튼이 있는 슬라이드 여덟 개 16/9"}
:::

## 상태

스크립트는 트랙 위치에 따라 화살표와 점의 상태를 설정합니다. 호버 효과는 자동 표시됩니다.

### 첫 슬라이드와 마지막 슬라이드

첫 슬라이드에서는 이전 화살표, 마지막 슬라이드에서는 다음 화살표에 `swiper-button-disabled` 클래스가 적용되어 흐리게 표시됩니다. `data-loop="true"`로 순환하면 양쪽 끝이 없습니다. 현재 슬라이드의 점에는 `active` 클래스가 추가됩니다.

:::example {id="components/slider/state-boundary" label="첫 슬라이드가 표시된 상태"}
:::

### 포커스

Tab 키로 이동하면 화살표와 점에 `:focus-visible`에 따른 포커스 링이 표시됩니다. 예제에서는 `focus-visible` 클래스로 이 상태를 보여 줍니다.

:::example {id="components/slider/state-focus" label="포커스를 받은 화살표와 점"}
:::

## 접근성

- 화살표에는 `aria-label`로 ‘이전 슬라이드’, ‘다음 슬라이드’ 등의 이름을 제공하세요. 점에는 페이지 언어로 ‘슬라이드 1로 이동’ 등의 이름이 자동 지정되고 현재 점은 `aria-current="true"`로 표시됩니다.
- 슬라이더는 ‘캐러셀’ 역할 설명과 이름이 있는 영역(`role="region"`)입니다. 페이지의 `aria-label` 또는 `aria-labelledby`을 우선하고, 없으면 `data-label`, 모두 없으면 ‘슬라이드’를 사용합니다.
- 각 슬라이드는 ‘슬라이드’ 역할 설명과 ‘5개 중 2번째’ 같은 순서 이름을 가진 그룹입니다. `data-slide-label`(`{n}`, `{count}`)과 `data-slide-roledescription`로 표현을 변경할 수 있습니다.
- 마크업의 슬라이드 순서가 읽기 순서입니다. 중요한 정보를 슬라이더 안에만 두지 마세요.
- 보이는 슬라이드는 Tab 순서에 유지하고 숨긴 슬라이드는 제외합니다.
- `prefers-reduced-motion` 설정에서는 전환 애니메이션과 자동 재생이 꺼집니다.
- 자동 재생(`data-autoplay="true"`)에는 보이는 일시 정지 버튼이 필요합니다. 슬라이더 안에 포커스가 있거나 브라우저 탭이 숨겨지면 자동 재생이 멈춥니다. 버튼은 아이콘과 이름을 ‘자동 재생 중지’ 또는 ‘자동 재생 시작’으로 전환합니다.

## JavaScript

`sf-slider` 또는 `sf-slider-main`의 `data-*` 속성에서 다음 설정을 읽습니다.

| 속성 | 설정 대상 |
|:---|:---|
| `data-loop` | 순환 재생 |
| `data-slides-per-view` | 동시에 표시할 슬라이드 수(기본값 1) |
| `data-speed` | 전환 시간(밀리초), 기본값 `--sf-slider--duration` |
| `data-autoplay`, `data-autoplay-delay` | 자동 재생 및 슬라이드 사이 대기 시간(기본값 3,000밀리초) |
| `data-swiper-keyboard="true"` | 트랙에 포커스가 있을 때 키보드 방향키로 슬라이드 이동 |
| `data-swiper-initial-slide` | 처음 열 때의 슬라이드 번호, 0부터 시작 |
| `data-swiper-options` | JSON 객체 형식의 엔진 매개변수(예: `breakpoints`) |

`SF.Slider`은 코드에서 슬라이더를 제어합니다. `root`는 `sf-slider` 요소입니다.

| 함수 | 동작 |
|:---|:---|
| `SF.Slider.bind(root)` | 슬라이더를 초기화하고 Swiper 인스턴스를 반환합니다. |
| `SF.Slider.refresh(root)` | 슬라이드 변경 후 다시 계산합니다. |
| `SF.Slider.unbind(root)` | 슬라이더를 해제합니다. |

Swiper 엔진 로드 전에는 `bind`이 `null`를 반환합니다. 엔진이 준비되면 스크립트가 슬라이더를 자동 초기화합니다. 인스턴스는 `slideChange`, `transitionEnd`, `autoplayStart` 및 `autoplayStop` 이벤트와 `slideTo(index)`, `slideNext()`, `slidePrev()` 메서드를 제공합니다. 예제 페이지는 인스턴스를 기다린 뒤 `slideChange` 이벤트에 맞춰 현재 슬라이드의 번호를 표시합니다.

:::example {id="components/slider/slide-change" label="슬라이드 번호" preview=sandbox}
:::

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-slider` |
| 구성 요소 | `sf-slider-arrows`, `sf-slider-arrows--dark`, `sf-slider-arrows--light`, `sf-slider-arrows--plate`, `sf-slider-button-next`, `sf-slider-button-prev`, `sf-slider-controls`, `sf-slider-dots`, `sf-slider-dots--bare`, `sf-slider-dots--clear`, `sf-slider-dots--count`, `sf-slider-dots--dark`, `sf-slider-dots--framed`, `sf-slider-dots--light`, `sf-slider-dots--plate`, `sf-slider-dots--primary`, `sf-slider-dots--size-1`, `sf-slider-dots--size-2`, `sf-slider-dots--timed`, `sf-slider-dots-current`, `sf-slider-dots-dot`, `sf-slider-dots-total`, `sf-slider-main`, `sf-slider-pagination`, `sf-slider-rotation-place`, `sf-slider-slide`, `sf-slider-thumbnail`, `sf-slider-thumbnails` |
| 수정자 | `sf-slider--content` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-slider`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-slider-gap` | 슬라이드, 컨트롤 버튼 및 썸네일 사이 간격 | `var(--sf-space-1)` |
| `--sf-slider-arrow-offset-inline` | 이미지 위 화살표와 가장자리 사이의 거리(component.slider 2.0.0부터 --sf-space-2) | `var(--sf-space-2)` |
| `--sf-slider-dots-offset-block` | 이미지 내부에 표시할 때 위치 표시기 및 일시 정지 버튼과 이미지 아래쪽 가장자리 사이의 거리(data-indicator=’inside’, component.slider 2.2.0)입니다. 이미지 아래에 배치할 때는 블록 간격 --sf-slider-gap을 사용합니다. | `var(--sf-space-2)` |
| `--sf-slider-thumbnail-size` | 정사각형 썸네일의 한 변 길이 | `var(--sf-d2)` |
| `--sf-slider-thumbnail-radius` | 썸네일 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-slider-indicator-ink` | 이미지 내부에 표시하는 위치 표시기의 사용자 지정 색상(data-indicator=’inside’)입니다. 생략하면 이미지를 측정하여 --sf-on-surface-media 또는 --sf-surface-media-active를 사용합니다(component.slider 2.1.0). | `var(--sf-on-surface-media)`. indicator-ink 및 이미지 측정 결과에 따라 다릅니다. |

```css
.sf-slider {
  --sf-slider-thumbnail-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-slider`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-slider--duration` | `var(--sf-duration-normal)` | — |
| `--sf-slider--ratio` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-ratio="16/9"]`의 값은 `16 / 9`입니다. | `aspect-ratio` |
| `--sf-slider--space-between` | `var(--sf-space-1/2)` | — |
| `--sf-slider-arrows--backdrop-filter` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-arrows--light`의 값은 `var(--sf-ui-blur-medium)`입니다. | `backdrop-filter` |
| `--sf-slider-arrows--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-arrows--light`의 값은 `var(--sf-shadow-raised)`입니다. | `box-shadow` |
| `--sf-slider-dots--backdrop-filter` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`의 값은 `var(--sf-ui-blur-medium)`입니다. | `backdrop-filter` |
| `--sf-slider-dots--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`의 값은 `var(--sf-primary)`입니다. | `background-color` |
| `--sf-slider-dots--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots--framed`의 값은 `var(--sf-radius-3)`입니다. | `border-end-end-radius` |
| `--sf-slider-dots--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots--framed`의 값은 `var(--sf-radius-3)`입니다. | `border-end-start-radius` |
| `--sf-slider-dots--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots--framed`의 값은 `var(--sf-radius-3)`입니다. | `border-start-end-radius` |
| `--sf-slider-dots--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots--framed`의 값은 `var(--sf-radius-3)`입니다. | `border-start-start-radius` |
| `--sf-slider-dots--box-shadow` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--clear.sf-slider-dots--framed.sf-slider-dots--dark`의 값은 `var(--sf-shadow-raised)`입니다. | `box-shadow` |
| `--sf-slider-dots--fill-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails)) .sf-slider-dots--timed.sf-slider-dots--bare`의 값은 `var(--sf-slider-indicator-ink, var(--sf-slider-indicator--ink))`입니다. | `background-color` |
| `--sf-slider-dots--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-space-1/3)`입니다. | `gap`, `width`, `outline` |
| `--sf-slider-dots--padding-bottom` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`의 값은 `var(--sf-ui-1--space-y)`입니다. | `padding-bottom` |
| `--sf-slider-dots--padding-inline-end` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`의 값은 `var(--sf-ui-1--space-y)`입니다. | `padding-inline-end` |
| `--sf-slider-dots--padding-inline-start` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`의 값은 `var(--sf-ui-1--space-y)`입니다. | `padding-inline-start` |
| `--sf-slider-dots--padding-top` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots.sf-slider-dots--size-1.sf-slider-dots--primary.sf-slider-dots--framed.sf-slider-dots--light`의 값은 `var(--sf-ui-1--space-y)`입니다. | `padding-top` |
| `--sf-slider-dots-dot--active-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots:is(.sf-slider-dots--plate, .sf-slider-dots--bare)`의 값은 `var(--sf-primary)`입니다. | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `color` |
| `--sf-slider-dots-dot--active-width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-c2)`입니다. | `width` |
| `--sf-slider-dots-dot--background-color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots .sf-slider-dots-dot`의 값은 `transparent`입니다. | `background-color` |
| `--sf-slider-dots-dot--border-end-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots .sf-slider-dots-dot`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-end-radius` |
| `--sf-slider-dots-dot--border-end-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots .sf-slider-dots-dot`의 값은 `var(--sf-radius-circle)`입니다. | `border-end-start-radius` |
| `--sf-slider-dots-dot--border-start-end-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots .sf-slider-dots-dot`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-end-radius` |
| `--sf-slider-dots-dot--border-start-start-radius` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots .sf-slider-dots-dot`의 값은 `var(--sf-radius-circle)`입니다. | `border-start-start-radius` |
| `--sf-slider-dots-dot--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-on-surface)`입니다. | `--sf-slider-dots-dot--background-color`, `--sf-slider-dots--fill-color`, `--sf-slider-dots-dot--active-color`, `color` |
| `--sf-slider-dots-dot--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-a8)`입니다. | `padding-top`, `padding-bottom`, `height`, `inline-size` |
| `--sf-slider-dots-dot--target-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-ui-1/3--control-height)`입니다. | `padding-inline-start`, `padding-top`, `padding-inline-end`, `padding-bottom`, `height`, `margin-bottom`, `margin-block-end`, `min-height`, `min-block-size` |
| `--sf-slider-dots-dot--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider-dots`의 값은 `var(--sf-a8)`입니다. | `padding-inline-start`, `padding-inline-end`, `width` |
| `--sf-slider-indicator--dot-opacity` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`의 값은 `var(--sf-opacity-80)`입니다. | `opacity` |
| `--sf-slider-indicator--ink` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`의 값은 `var(--sf-slider-indicator--ink-light)`입니다. | `--sf-slider-dots-dot--color`, `--sf-slider-dots-dot--active-color`, `--sf-slider-dots--fill-color`, `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-dark` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`의 값은 `var(--sf-surface-media-active)`입니다. | `--sf-slider-indicator--ring`, `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ink-light` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`의 값은 `var(--sf-on-surface-media)`입니다. | `--sf-slider-indicator--ink` |
| `--sf-slider-indicator--ring` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-slider[data-indicator=inside]:not(.sf-slider--content):not(:has(> .sf-slider-thumbnails))`의 값은 `var(--sf-slider-indicator--ink-dark)`입니다. | `box-shadow`, `text-shadow` |
| `--sf-slider-thumbnails--space-between` | `var(--sf-space-1/2)` | — |

## 관련 문서

- [슬라이드 전환 엔진](/ko/components/tools/swiper/)
- [Smart 슬라이더](/ko/smart/content/slider/)
