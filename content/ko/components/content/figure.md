---
title: "그림"
description: "설명이 있는 이미지, 동영상 또는 삽화를 표시합니다. 프레임 비율과 채우기 또는 맞춤 방식을 지정할 수 있습니다."
profile: reference
---

# 그림

:badge[sf-figure]{variant=outline scheme=on-surface size=1/2} :badge[1.7.0]{variant=outline scheme=on-surface size=1/2}

이미지, 동영상 또는 삽화를 지정한 비율로 표시하고 아래에 설명을 붙입니다. 글에 이미지 설명을 넣거나 갤러리에서 같은 비율의 프레임이 필요할 때 사용하세요. HTML 기본 요소인 `figure`와 `figcaption`를 사용하며 자체 JavaScript는 없습니다.

## 예제

:::example {id="components/figure/overview" label="그림 16:9 설명 포함"}
:::

## 마크업

기본 구조는 `<figure class="sf-figure">` 안에 그림을 포함한 `<div class="sf-figure-media">`와 선택 사항인 `<figcaption class="sf-figure-caption">`를 넣는 것입니다.

- `.sf-figure`은 미디어와 그 아래 설명을 작은 간격으로 세로 배치합니다.
- `.sf-figure-media`은 미디어 프레임입니다. 표면 모서리의 둥근 경계를 따라 콘텐츠를 잘라 냅니다. 안에 있는 `img`, `video`, `svg`, `canvas`, `iframe` 또는 `picture`는 전체 너비를 차지합니다.
- `.sf-figure-caption`은 페이지의 작은 텍스트와 `--sf-on-surface-variant` 역할을 사용하는 선택적 설명입니다. 촬영자를 같은 줄에 표시할 때는 가운뎃점으로 구분하세요. 예: ‘보수 공사를 마친 카잔의 창고 · 사진 A. 페트로프’.

`width`과 `height`를 이미지에 지정해 로드 전에 공간을 확보하세요. 장식용 이미지에는 빈 `alt`을 사용합니다.

이 컴포넌트는 `content.figure` 콘텐츠 블록(`props.ratio`: `auto`, `1/1`, `4/3`, `3/2`, `16/9`, `21/9`; `props.fit`: `cover` 또는 `contain`)을 표시하며 `content.media`에서도 이미지 표시에 사용됩니다. [콘텐츠 블록](/ko/guide/layouts/content-and-data/content-types/)을 참고하세요.

## 변형

### 비율 및 맞춤 방식

`sf-figure--ratio-1x1`, `sf-figure--contain` • [참조](#클래스)

비율을 지정하지 않으면 원본 미디어의 비율을 따릅니다. `sf-figure--ratio-1x1`, `-4x3`, `-3x2`, `-16x9` 또는 `-21x9`로 프레임 비율을 지정하면 미디어가 프레임을 채우고 가장자리가 잘립니다. `sf-figure--contain`을 사용하면 전체 미디어가 프레임에 맞춰지며 남은 공간에는 배경색(`--sf-surface-container`)이 표시됩니다. 로고나 도표를 잘림 없이 표시할 때 적합합니다.

:::example {id="components/figure/ratios" label="같은 이미지의 다섯 가지 비율"}
:::

:::example {id="components/figure/contain" label="프레임 채우기 및 전체 맞춤"}
:::

### 이미지 위에 설명 표시

`sf-figure--caption-over`, `sf-figure--caption-plate` • [참조](#클래스)

기본값으로 설명은 이미지 아래에 표시됩니다. 이미지 위에 올리는 방식은 두 가지입니다. `sf-figure--caption-over`은 아래쪽에 흰색 텍스트를 표시하고 위로 갈수록 옅어지는 어두운 그라데이션을 더합니다. `sf-figure--caption-plate`는 설명 뒤에 균일한 어두운 띠를 표시하므로 긴 설명과 복잡한 이미지에 적합합니다. 두 스타일 모두 밝거나 어두운 사진에서 양쪽 테마에 걸쳐 4.5:1 대비를 유지합니다. 설명이 이미지보다 높으면 전체 요소가 늘어나 페이지의 다른 영역으로 넘치지 않습니다.

:::example {id="components/figure/caption-over" label="이미지 위에 설명 표시"}
:::

### 촬영자 표시

:::example {id="components/figure/author" label="촬영자를 포함한 설명"}
:::

### 이미지 없음

`sf-figure--expressive` • [참조](#클래스)

이미지가 없는 프레임은 `--sf-surface-container` 단색 배경의 자리표시자입니다. 그림에 `sf-figure--expressive`를 지정하거나 페이지 루트 또는 컨테이너에 `data-sf-style="expressive"`을 적용하면 장식 수준이 높아져 표지처럼 표시됩니다. 그림이나 상위 요소의 `sf-hue-<이름>` 색조(없으면 기본 색상)를 사용해 한 모서리에서 반대쪽 모서리로 인접 색상 단계가 이어집니다. 기본 수준 `data-sf-style="strict"`에서는 단색 배경을 유지합니다.

:::example {id="components/figure/placeholder" label="이미지 없는 자리표시자와 표지"}
:::

### 타일

`sf-figure--tile`, `sf-figure--ratio-auto` • [참조](#클래스)

`sf-figure--tile`은 갤러리, 파일 업로드 또는 채팅 미리보기에서 사용하는 이미지 타일입니다. 같은 모음의 타일은 기본적으로 1:1 비율을 유지하며 비율 클래스로 변경할 수 있습니다. `sf-figure--ratio-auto`를 사용하면 각 이미지의 원본 비율을 유지합니다. 이미지가 도착하기 전부터 모양과 배경, 모서리 반경이 유지되므로 콘텐츠가 밀리지 않습니다. `sf-figure-grid`은 최소 타일 너비 160px를 기준으로 가능한 만큼 열을 만들되 최소 두 열을 유지합니다. `sf-figure-grid--s`는 96px와 최소 세 열, `sf-figure-grid--l`는 240px와 최소 한 열을 사용합니다. 타일 간격은 8px입니다.

:::example {id="components/figure/tiles" label="그리드의 이미지 타일"}
:::

## 접근성

기본 HTML `figure` 및 `figcaption`로 이미지와 설명을 연결합니다. 강제 색상 모드에서는 프레임 테두리가 `CanvasText` 색상으로 표시됩니다.
## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-figure` |
| 구성 요소 | `sf-figure-caption`, `sf-figure-grid`, `sf-figure-grid--l`, `sf-figure-grid--masonry`, `sf-figure-grid--s`, `sf-figure-grid--selecting`, `sf-figure-media`, `sf-figure-pick` |
| 수정자 | `sf-figure--caption-over`, `sf-figure--caption-plate`, `sf-figure--contain`, `sf-figure--expressive`, `sf-figure--ratio-16x9`, `sf-figure--ratio-1x1`, `sf-figure--ratio-21x9`, `sf-figure--ratio-3x2`, `sf-figure--ratio-3x4`, `sf-figure--ratio-4x3`, `sf-figure--ratio-auto`, `sf-figure--selected`, `sf-figure--tile` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-figure`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-figure-background-color` | 미디어 블록 배경색입니다. 이미지나 동영상을 전체 맞춤으로 표시할 때 주변에 보입니다. | `var(--sf-surface-container)` |
| `--sf-figure-border-color` | 미디어 프레임 테두리 색상 | `var(--sf-outline-variant)` |
| `--sf-figure-border-width` | 미디어 프레임 테두리 두께입니다. 값을 설정하지 않으면 테두리가 없습니다. | `var(--sf-0)` |
| `--sf-figure-radius` | 미디어 프레임 모서리 반경 | `var(--sf-radius--surface)` |
| `--sf-figure-caption-color` | 설명 텍스트 색상 | `var(--sf-on-surface-variant)` |
| `--sf-figure-gap` | 미디어와 설명 사이 간격입니다. 화면 너비와 관계없이 8px이며 조밀한 모드에서는 4px입니다. | `var(--sf-space-1\/3)` |

```css
.sf-figure {
  --sf-figure-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-figure`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-figure--on` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure-media:not(:has(> :is(img, video, svg, canvas, iframe, picture)))`의 값은 `var(--sf-style--expressive, 0)`입니다. | `background-size` |
| `--sf-figure--ramp` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure.sf-figure--caption-over > .sf-figure-caption`의 값은 `calc(var(--sf-space-4) * 4)`입니다. | `padding-top`, `padding-block-start`, `background-image` |
| `--sf-figure--ratio` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure--ratio-1x1`의 값은 `1 / 1`입니다. | `aspect-ratio` |
| `--sf-figure-grid--columns` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure-grid`의 값은 `2`입니다. | `grid-template-columns` |
| `--sf-figure-grid--gap` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure-grid`의 값은 `var(--sf-space-1/3)`입니다. | `grid-template-columns`, `grid-gap`, `gap` |
| `--sf-figure-grid--tile` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-figure-grid`의 값은 `var(--sf-f0)`입니다. | `grid-template-columns` |
