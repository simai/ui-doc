---
title: "콘텐츠 슬라이더"
description: "화살표, 점, 썸네일로 슬라이드를 순서대로 보여 줍니다."
---

# 콘텐츠 슬라이더

:badge[sf-slider]{variant=outline scheme=on-surface size=1/2} :badge[1.5.0]{variant=outline scheme=on-surface size=1/2}

콘텐츠 슬라이더는 슬라이드를 한 번에 하나씩 표시합니다. 화살표, 점, 썸네일 또는 스와이프로 이동합니다. 순서대로 볼 자료에 사용하고, 서로 비교할 자료는 페이지에 나란히 배치하세요.

클래스 기반 구현은 [콘텐츠 슬라이더](/ko/components/overlays-media/slider/)을 참조하세요. `<sf-slider>`가 전달받은 슬라이드를 감싸는 마크업을 만들고 슬라이더의 동작을 연결합니다.

## 예제

:::example {id="smart-components/slider/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

`slot="slide"`이 지정된 각 직접 자식 요소가 슬라이드 하나가 됩니다.

```html
<sf-slider>
  <article slot="slide">첫 번째 슬라이드</article>
  <article slot="slide">두 번째 슬라이드</article>
</sf-slider>
```

카드 하나의 제목, 본문, 작업은 같은 자식 요소 안에 두세요. 요소 사이의 공백과 주석은 슬라이드로 취급되지 않습니다. `slide-class`은 각 슬라이드의 래퍼에 유틸리티를 추가합니다.

## 변형

### 이미지와 카드

`root-class` • [참조 문서](#속성)

슬라이더에는 두 가지 유형이 있으며 탐색 컨트롤의 위치가 다릅니다.

- **이미지** 유형은 별도 클래스가 없습니다. 화살표와 점은 이미지 위에 그림자가 있는 배경과 함께 배치되어 사진에 관계없이 잘 보입니다. 슬라이드 영역은 첫 프레임부터 `ratio`의 비율을 유지합니다.
- **카드** 유형은 `root-class="sf-slider--content"`을 지정합니다. 뉴스, 후기, 상품 등에 사용합니다. 카드 아래 한 줄의 시작 부분에 현재 위치, 끝부분에 회색 화살표를 표시합니다. 다음 카드 가장자리가 살짝 보여 옆으로 넘길 수 있음을 알립니다.

:::example {id="smart-components/slider/navigation-position" label="이미지와 카드"}
:::

### 화살표

`arrows`, `button-type`, `button-size` • [참조 문서](#속성)

`arrows`은 화살표를 켭니다. 기본적으로 켜져 있습니다. `button-type`를 지정하지 않으면 페이지의 주 작업을 방해하지 않는 회색 아이콘 버튼을 표시합니다. `button-type`으로 `primary`, `dark`, `light` 중 다른 모양을 선택하고 `button-size`로 버튼 크기를 설정합니다.

:::example {id="smart-components/slider/arrows" label="화살표 모양"}
:::

### 점 및 카운터

`dots`, `dots-type` • [참조 문서](#속성)

`dots`은 점을 켜며 기본적으로 켜져 있습니다. 점의 크기는 8px이고 현재 슬라이드는 24 × 8px의 긴 표시로 나타납니다. 슬라이드가 7개 이하면 점을, 8개 이상이면 ‘2 / 12’ 형식의 위치를 표시합니다. 이미지 위에는 배경을 깔고 카드 아래에는 배경 없이 표시합니다. 색상 배경에서 점의 배경은 `dots-type`로 지정합니다.

:::example {id="smart-components/slider/dots-type" label="점 및 카운터"}
:::

### 썸네일

`thumbs`, `thumbs-class`, `thumb-class` • [참조 문서](#속성)

`thumbs`은 슬라이드 아래에 썸네일 띠를 추가합니다. 슬라이드에 이미지나 동영상이 있으면 이를 표시하고, 없으면 슬라이드 사본을 표시합니다. `thumbs-class` 및 `thumb-class`으로 띠와 개별 썸네일에 유틸리티를 추가합니다.

:::example {id="components/slider/smart-thumbnails" label="썸네일이 있는 슬라이더"}
:::

### 반복

`loop` • [참조 문서](#속성)

`loop`은 마지막과 처음을 이어 순환하도록 합니다.

:::example {id="smart-components/slider/loop" label="끝에서 멈추는 슬라이더와 순환 슬라이더"}
:::

### 스타일

`slide-class`, `thumbs-class`, `thumb-class` • [참조 문서](#속성)

`root-class`, `slide-class`, `thumbs-class`, `thumb-class`에는 SIMAI Framework 유틸리티를 지정할 수 있습니다. 별도 스타일 대신 유틸리티로 색상 역할, 여백, 모서리 반경을 지정하세요. 프레임 안 카드의 반경은 프레임 반경에서 안쪽 여백을 뺀 값이며 최소 4입니다. 모양만 바꾸면 현재 슬라이드와 포커스는 유지됩니다.

:::example {id="components/slider/smart-customization" label="스타일"}
:::

## 상태

### 첫 슬라이드와 마지막 슬라이드

`loop` • [참조 문서](#속성)

`loop`을 생략하면 첫 슬라이드와 마지막 슬라이드가 구분되며 양 끝에서 더 진행할 수 없는 방향의 화살표가 비활성화됩니다.

:::example {id="smart-components/slider/state-edge" label="첫 슬라이드가 표시된 상태"}
:::

## 동작

### 자동 재생과 일시 정지

`data-autoplay`, `data-autoplay-delay`

`data-autoplay="true"`은 자동 재생을 켜고 `data-autoplay-delay`는 슬라이드 사이의 간격을 밀리초로 지정합니다. 자동 재생 시 슬라이더는 ‘자동 재생 중지’ 버튼을 표시합니다. 일시 정지 버튼이 보이지 않으면 자동 재생하지 않습니다. 중지하면 버튼 이름이 ‘자동 재생 시작’으로 바뀝니다. 포커스가 슬라이더 안으로 들어오면 버튼을 다시 누를 때까지 중지합니다. 마우스를 올리거나 브라우저 탭이 숨겨지면 일시적으로 멈춥니다. 시스템의 동작 줄이기가 켜져 있으면 즉시 전환하며 자동 재생을 시작하지 않습니다.

:::example {id="smart-components/slider/autoplay" label="일시 정지할 수 있는 자동 재생"}
:::

### 애니메이션

`space-between`, `speed` • [참조 문서](#속성)

`space-between`과 `speed`를 생략하면 슬라이드 간격과 전환 시간에 SIMAI Framework 토큰을 사용합니다. 속성에 숫자를 지정하면 기본값을 재정의합니다.

### 코드에서 제어하기

`slideNext()`와 `slidePrev()`는 다음과 이전 슬라이드로 이동합니다. 슬라이드가 바뀌면 `change` 이벤트가 버블링됩니다. `event.detail`에서 `activeIndex`는 현재 슬라이드 번호, `previousIndex`는 이전 번호, `realIndex`는 `loop`이 추가한 복사본을 제외한 번호입니다. 컨테이너 크기를 변경한 뒤 `refresh()`를 호출하면 레이아웃을 다시 계산합니다.

:::example {id="smart-components/slider/from-code" label="코드에서 슬라이드 넘기기" preview=sandbox log="change" log_open=false}
:::

## 접근성

- 슬라이더는 ‘캐러셀’로 설명되는 영역입니다. 스크린 리더는 영역 이름과 ‘슬라이드, 5개 중 2번째’처럼 현재 위치를 읽습니다. `aria-label`에 ‘회사 소식’처럼 영역 이름을 지정하세요. 생략하면 기본 이름 ‘슬라이드’를 사용합니다.
- 자동 재생 시에는 항상 일시 정지 버튼이 보입니다. 자동으로 넘어가는 동안에는 슬라이드 변경을 음성으로 안내하지 않습니다.
- 점 전체는 `Tab`의 정지점 하나입니다. 이후 `←`와 `→` 방향키로 슬라이드를 넘깁니다.
- 화살표는 `Tab` 순서에 포함되는 버튼이며 접근성 이름은 ‘이전 슬라이드’와 ‘다음 슬라이드’입니다. 점은 ‘N번째 슬라이드로 이동’이라고 읽습니다.
- 보이지 않는 슬라이드는 포커스를 받지 않으며 보조 기술에도 노출되지 않습니다. 그 안의 링크와 버튼은 `Tab` 순서에서 제외됩니다.
- 중요한 정보의 유일한 사본을 자동 재생 슬라이드에만 두지 마세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `button-type` | 문자열 | `secondary` | — | 화살표 모양입니다. 기본값 secondary는 차분한 회색 아이콘 버튼으로, 이미지 위에서는 그림자가 있는 배경을 사용하고 카드 아래에서는 tonal on-surface를 사용합니다. primary는 primary 채움, dark는 on-surface 채움, light는 ghost on-surface입니다. |
| `button-size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 화살표 버튼의 크기는 `sf-icon-button`의 크기를 따릅니다. |
| `dots` | 예/아니요 | 예 | — | — |
| `dots-type` | 문자열 | `primary-container` | `primary-container`, `primary`, `surface-container`, `surface-inverse`, `primary-dark`, `primary-light`, `light`, `dark`, `clear` | 점 표시기의 색상 역할입니다. 생략하면 이미지 위에서는 그림자가 있는 배경을, 카드 아래에서는 투명 배경을 사용합니다. 점은 8px, 현재 위치는 24 × 8px이며 8장부터 ‘2 / 12’와 같은 숫자를 표시합니다. primary-container는 같은 이름의 배경에 on-primary-container 점, primary는 primary 배경에 on-primary 점, surface-container는 살짝 떠 보이는 중립 배경에 on-surface 점, surface-inverse는 반전 배경에 on-surface-inverse 점을 사용합니다. 이전 이름은 2027-01-01까지 지원합니다. primary-dark는 primary-container, primary-light는 primary, light와 clear는 surface-container, dark는 surface-inverse에 해당합니다. |
| `dots-size` | 문자열 | `2` | `1`, `2` | 점 표시기의 크기 단계입니다. |
| `thumbs` | 예/아니요 | 아니요 | — | — |
| `thumbs-class` | 문자열 | 비어 있음 | — | — |
| `thumb-class` | 문자열 | 비어 있음 | — | — |
| `arrows` | 예/아니요 | 예 | — | — |
| `loop` | 예/아니요 | 아니요 | — | — |
| `space-between` | 숫자 | `12` | — | — |
| `speed` | 숫자 | `450` | — | — |
| `slide-class` | 문자열 | 비어 있음 | — | — |
| `ratio` | 문자열 | `16/9` | `16/9`, `4/3`, `3/2`, `1/1`, `21/9`, `auto` | 이미지 슬라이더의 프레임입니다. 로직이 로드되기 전 첫 프레임부터 이 비율을 유지하여 페이지가 밀리지 않게 합니다. auto는 슬라이드 자체 높이를 사용합니다. 카드 슬라이더(root-class sf-slider--content)는 카드 높이를 사용하며 이 설정을 무시합니다. |
| `indicator` | 문자열 | `under` | `under`, `inside` | 이미지 또는 히어로 슬라이더에서 위치 표시기(점 또는 8장부터 ‘2 / 12’)와 일시 정지 버튼을 배치할 곳입니다. 기본값 `under`는 이미지 아래에 간격을 두고 배치합니다. `inside`는 이미지 아래쪽 가장자리에서 `--sf-space-2` 위에 배경이나 어두운 덮개 없이 겹쳐 표시하며 숫자는 끝 모서리에 둡니다. 카드 슬라이더(`root-class="sf-slider--content"`)와 썸네일 슬라이더는 이미지 아래에 둡니다. |
| `indicator-ink` | 문자열 | `auto` | `auto`, `light`, `dark`, `outline` | 이미지 위 위치 표시기의 색상입니다(`indicator="inside"`). 기본값 `auto`에서는 슬라이드 전환, 이미지 로드, 크기 변경 때마다 점 아래의 이미지 띠를 측정합니다. 더 잘 보이는 밝은색(`--sf-on-surface-media`) 또는 어두운색(`--sf-surface-media-active`)을 골라 `--sf-duration-normal`로 전환합니다. CORS를 허용하지 않은 외부 이미지, 동영상, 배경 이미지, 아직 로드되지 않은 이미지처럼 측정할 수 없는 경우에는 `outline`을 사용합니다. 밝고 어두운 부분의 대비가 3:1인 복잡한 띠(가는 줄무늬 포함)와 어느 색도 3:1에 이르지 못하는 띠에도 같은 처리를 합니다. `light`, `dark`은 지정한 색을 고정합니다. `outline`는 불투명한 밝은 점에 어두운 1px 테두리를 더해 이미지 어디서나 둘 중 하나가 3:1 이상 대비되게 합니다. 공개 변수 `--sf-slider-indicator-ink`이 모든 설정보다 우선합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |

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
| `refresh()` | 객체 | 슬라이드가 변경되면 data 속성을 전달하고 기존 이벤트 연결을 유지하면서 Swiper를 다시 생성합니다. 태그를 반환합니다. |
| `slideNext()` | 객체 | 다음 화살표처럼 다음 슬라이드로 이동합니다. 태그를 반환합니다. |
| `slidePrev()` | 객체 | 이전 화살표처럼 이전 슬라이드로 이동합니다. 태그를 반환합니다. |
| `getSlider()` | 객체 또는 비어 있음 | 슬라이더의 기반이 되는 Swiper 인스턴스입니다. 연결되기 전에는 null입니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ activeIndex: number, realIndex: number, previousIndex: number }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-slider>`, 계약 `smart.slider` 버전 `1.5.0` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 페이지 영역으로 읽힙니다. 레이블 또는 `aria-label` 사용을 권장합니다. 키보드에서는 `Tab`를 사용합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/slider` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-slider` |

## 함께 보기

- [클래스로 구성한 콘텐츠 슬라이더](/ko/components/overlays-media/slider/)은 정적 마크업에서 사용하는 같은 슬라이더입니다.
