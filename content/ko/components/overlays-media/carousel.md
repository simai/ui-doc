---
title: "캐러셀"
description: "이전·다음 버튼, 페이지 표시기 및 자동 재생을 사용해 콘텐츠를 한 번에 하나씩 표시합니다."
profile: reference
---

# 캐러셀

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel`은 [콘텐츠 슬라이더](/ko/components/overlays-media/slider/)의 이전 이름입니다. 현재 Framework의 슬라이더는 `sf-slider`으로 통합되었습니다. 캐러셀은 2027년 1월 1일까지 동작하며 처음 초기화할 때 `SF.deprecations`에 한 번 기록됩니다. 새 마크업에는 슬라이더를 사용하세요.

## 예제

:::example {id="components/carousel/overview" label="캐러셀"}
:::

## 마크업

다음과 같이 캐러셀 마크업을 슬라이더로 이전하세요.

| 이전 방식 | 권장 방식 |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| `sf-carousel-switch` 버튼 | 슬라이더 화살표 |
| `sf-carousel-pagination` 페이지 표시기 | 슬라이더 점 표시기 및 카운터 |
| `sf-carousel-rotation` 버튼 | 일시 정지를 지원하는 슬라이더 자동 재생 |
| `data-delay` | `data-autoplay-delay`(슬라이더도 이전 표기를 인식합니다) |
| `--sf-carousel--block-size` 높이 | `data-ratio` 비율(`16/9`, `4/3`, `3/2`, `1/1`, `21/9`). 슬라이드가 해당 비율의 프레임을 채웁니다. |
| `sf-carousel-switch--media` 버튼 스타일 | `sf-slider-arrows--plate` 배경 위의 화살표 |
| `sf-carousel-pagination--*` 페이지 표시기 스타일 | `sf-slider-dots--plate` 배경 위의 점 표시기 |

이전하기 전에도 캐러셀은 슬라이더와 같은 엔진으로 동작하므로 레이블과 키보드 동작, 화살표 및 점 표시기 모양은 슬라이더와 같습니다.

## 접근성

캐러셀도 슬라이더와 같은 접근성 기능을 제공합니다. 이름이 있는 영역, ‘5개 중 2번째’ 같은 슬라이드 번호, 점 표시기 전체의 Tab 정지점 하나, 자동 재생 일시 정지 버튼이 있습니다. 자세한 내용은 [슬라이더](/ko/components/overlays-media/slider/#접근성) 문서를 참고하세요.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 구성 요소 | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

컴포넌트는 자체 변수를 읽고 수정자가 값을 지정합니다. 아래 표는 스타일을 구성하는 내부 변수입니다. 변수 이름과 구조는 변경될 수 있습니다. 프로젝트 스타일은 공통 토큰으로, Smart 컴포넌트의 세부 스타일은 템플릿으로 변경하세요([컴포넌트 변수](/ko/guide/components/what-is/#컴포넌트-변수) 참조). 기본값은 블록의 기본 규칙(`.sf-carousel`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover`의 값은 `var(--sf-scrim-control-state-hover)`입니다. | `background-image` |
| `--sf-carousel-pagination--backdrop` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-carousel-pagination--primary`의 값은 `none`입니다. | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## 관련 문서

- [슬라이드 전환 엔진](/ko/components/tools/swiper/)
- [콘텐츠 슬라이더](/ko/components/overlays-media/slider/)
