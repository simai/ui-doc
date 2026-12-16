---
title: "아이콘"
description: "Material Symbols 기호를 표시하고 크기, 굵기 및 색상을 Framework 체계에 맞춥니다."
profile: reference
---

# 아이콘

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.2]{variant=outline scheme=on-surface size=1/2}

아이콘은 ‘삭제’ 옆 휴지통이나 ‘설정’ 옆 톱니바퀴처럼 동작이나 섹션을 쉽게 식별하게 합니다. 레이블 옆이나 널리 알려진 기호로 동작을 설명할 수 있는 버튼 안에 사용하세요. 독립적으로 강조할 때는 [강조 아이콘](/ko/components/content/featured-icon/)을 사용하세요.

## 예제

:::example {id="components/icons/overview" label="아이콘의 의미"}
:::

## 마크업

기본 마크업 `<i class="sf-icon" aria-hidden="true">favorite</i>`은 `sf-icon` 클래스가 있는 요소 안에 기호 이름을 넣습니다.

- Material Symbols 카탈로그에서 이름을 선택해 라틴 문자로 작성하고 단어를 `_`로 구분합니다. 예: `arrow_upward`, `check_circle`.
- 크기 클래스를 생략하면 `3` 단계가 적용됩니다. 버튼, 입력 필드 및 다른 컴포넌트 안에서는 바깥 컴포넌트가 크기를 결정합니다.
- 아이콘은 텍스트 색상(`currentColor`)을 상속합니다. 색상 유틸리티를 아이콘 자체나 상위 요소에 적용해 변경할 수 있습니다.
- 글꼴이 준비되면 Framework 아이콘 로더가 `sf-icon-loaded` 클래스를 지정합니다. 로드 전에는 아이콘을 숨겨 기호 이름이 잠깐 노출되지 않게 합니다. 이 클래스는 직접 작성하지 마세요.

## 변형

### 글꼴 패밀리

`sf-icon--rounded`, `sf-icon--sharp` • [참조](#클래스)

별도 클래스를 지정하지 않으면 Outlined를 사용합니다. `sf-icon--rounded`은 끝이 둥근 Rounded, `sf-icon--sharp`는 모서리가 각진 Sharp를 사용합니다. 인터페이스 전체에서 같은 패밀리를 사용하세요.

:::example {id="components/icons/families" label="아이콘 패밀리"}
:::

### 글꼴 스타일

`sf-icon--weight-thin` • [참조](#클래스)

선 굵기는 `sf-icon--weight-thin`, `-extra-light`, `-light`, `-regular`(기본값), `-medium`, `-semi-bold`, `-bold`로 지정합니다. 인접한 텍스트와 비슷한 굵기를 선택하세요.

:::example {id="components/icons/weights" label="아이콘 굵기"}
:::

### 채우기

`sf-icon--filled` • [참조](#클래스)

`sf-icon--filled`은 기호를 채웁니다. 즐겨찾기처럼 선택 여부를 표시할 때 선택 상태는 채움, 미선택 상태는 윤곽선으로 표현할 수 있습니다.

:::example {id="components/icons/fill" label="윤곽선과 채움 아이콘"}
:::

### 크기

기본 아이콘은 크기 1 버튼과 같은 24px이며 휴대전화에서는 20px입니다. `sf-icon--size-1/4`~`sf-icon--size-7`는 이전 크기 체계입니다. `1`~`4`는 크기 1/3, 1/2, 1, 2 버튼의 아이콘으로 데스크톱에서 16, 20, 24, 28px입니다. 나머지 단계는 휴대전화에서 한 단계 작아집니다. 이 번호들은 2027년 1월 1일까지 기본으로 동작합니다.

:::example {id="components/icons/sizes" label="이전 체계의 아이콘 크기"}
:::

새 크기는 컨트롤 크기 체계를 따릅니다. 영역 또는 `<html>`에 `data-sf-icon-scale="ladder"` 속성을 지정해 활성화하세요. `sf-icon--size-1/3`, `1/2`, `1`, `2`, `3`은 16, 20, 24, 28, 36px에 해당합니다. 휴대전화와 조밀한 영역에서는 각각 한 단계 작은 12, 16, 20, 24, 28px로 표시되므로 중복되는 크기가 없습니다. 글꼴의 광학 크기도 기호 크기에 맞춰 조정됩니다.

:::example {id="components/icons/ladder" label="크기 체계"}
:::

텍스트 줄 부근의 아이콘은 줄 가운데에 맞춰져 줄 높이를 늘리지 않습니다. 레이블과의 간격은 12px(`gap-1/2`, 휴대전화와 조밀한 영역에서는 8px)이며 문장 안에서 단어와 아이콘의 간격은 4px입니다.

### 색상

색상 유틸리티에서 `color-on-surface`은 주요 텍스트, `color-on-surface-variant`는 보조 텍스트, `color-primary`은 강조, `color-success`, `color-warning`, `color-error`은 상태 색상입니다.

:::example {id="components/icons/color" label="아이콘 색상"}
:::

### 회전

`sf-icon--rotate-315` • [참조](#클래스)

`sf-icon--rotate-45`~`sf-icon--rotate-315`는 기호 중심을 기준으로 45도씩 회전합니다. 화살표 하나로 여러 방향을 표시할 수 있습니다.

:::example {id="components/icons/rotation" label="아이콘 회전"}
:::

## 접근성

- 인접 텍스트가 의미를 전달하면 `aria-hidden="true"`로 아이콘을 숨기세요.
- 레이블이 없는 의미 있는 아이콘에는 `role="img"`과 짧은 `aria-label`를 지정하세요. 버튼 안에서는 아이콘을 숨기고 버튼 자체에 이름을 제공합니다.
- 상태는 아이콘 색상 외에도 인접 텍스트나 접근 가능한 이름으로 전달하세요.
- 오른쪽에서 왼쪽으로 쓰는 페이지에서는 방향 화살표, 꺾쇠, 보내기 및 실행 취소 기호를 자동으로 반전합니다. 아이콘의 `data-mirror="off"`, `"on"` 또는 `"auto"` 속성으로 이 동작을 변경할 수 있습니다.
- 어두운 테마에서는 밝은 선이 더 굵게 보이지 않도록 기호를 약간 가늘게 그립니다(GRAD 축 −25).

## JavaScript

Loader는 페이지의 아이콘을 찾아 필요한 기호만 담은 글꼴을 아이콘 서비스에 요청합니다. 요청할 때마다 그 시점까지 찾은 기호를 글꼴 하나에 담습니다. 트리 노드 아이콘이나 서버에서 받은 메뉴 항목처럼 나중에 추가하는 데이터에 새 기호가 있으면 두 번째 요청이 필요합니다. 나중에 사용할 기호를 미리 선언하면 첫 요청에 포함할 수 있습니다.

```html
<script>
  window.SF_BOOT_CONFIG = {
    icons: {preload: ['article', 'library_books', {icon: 'star', filled: true}]},
  };
</script>
```

항목에는 아이콘 이름이나 `{icon, weight, filled, grade, opticalSize, type}` 객체를 사용합니다. 실행 중에 필요한 아이콘을 결정하는 컴포넌트는 같은 형식으로 `SF.Loader.preloadIcons([...])`에 전달합니다.

글꼴을 로드하는 동안 페이지 루트에 `data-sf-icons="subset-pending"`이 지정되고 아이콘은 숨겨집니다. 이 속성과 `sf-icon-loaded` 클래스는 Loader가 관리하므로 직접 지정하지 마세요.

### 아이콘 서비스 없이 사용

아이콘 서비스는 로딩을 빠르게 해 주는 선택 사항입니다. 다음 네 가지 설정을 이용할 수 있습니다. Loader는 시작할 때 설정을 읽으므로 `core.js` 전에 지정하세요.

```html
<script>
  window.sfPath = '/fw/';
  window.SF_BOOT_CONFIG = {icons: {enabled: false}};
</script>
```

- `icons.enabled = false`은 부분 글꼴을 사용하지 않으므로 요청하거나 `subset-pending`를 기다리지 않습니다. 스타일시트가 패키지의 전체 Material Symbols 글꼴(`<sfPath>/component/icons/fonts/`)을 불러옵니다. 인터넷에 연결할 수 없는 애플리케이션에서도 로컬 파일로 아이콘을 표시하며 전체 글꼴 크기는 약 409KB입니다. 글꼴을 로드한 뒤 아이콘에 `sf-icon-loaded`를 지정해 표시하므로 리거처 텍스트(`error`, `upload_file`)가 잠깐 노출되지 않습니다. 나중에 추가된 아이콘과 `<sf-icon>`에도 같은 표시를 적용합니다.
- `icons.subsetHost = 'https://icons.example.com'`은 자체 부분 글꼴 서비스를 연결합니다.
- `icons.fallbackFonts = {outlined, rounded, sharp}`(글꼴 하나는 `icons.fallbackFontUrl`)은 전체 글꼴이 `<sfPath>/component/icons/fonts/` 이외의 경로에 있을 때 해당 위치를 지정합니다.
- `icons.staticSubset = {icons: [...], weights, fill, grade, optical_size, type}`은 빌드 시 아는 아이콘 목록입니다. 페이지를 검색하지 않고 이 목록으로 한 번 요청합니다. 서비스 요청은 여전히 필요하므로 초기화 최적화에 해당합니다.

배포 패키지의 로컬 경로는 `component/icons/fonts/MaterialSymbols-Outlined.woff2`과 `rounded` 및 `sharp` 스타일의 OTF 파일 두 개를 가리킵니다.

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-icon` |
| 구성 요소 | `sf-icon-bold`, `sf-icon-extra-light`, `sf-icon-filled`, `sf-icon-light`, `sf-icon-loaded`, `sf-icon-medium`, `sf-icon-regular`, `sf-icon-rounded`, `sf-icon-semi-bold`, `sf-icon-shape`, `sf-icon-solid`, `sf-icon-thin` |
| 수정자 | `sf-icon--filled`, `sf-icon--rotate-135`, `sf-icon--rotate-180`, `sf-icon--rotate-225`, `sf-icon--rotate-270`, `sf-icon--rotate-315`, `sf-icon--rotate-90`, `sf-icon--rounded`, `sf-icon--sharp`, `sf-icon--weight-bold`, `sf-icon--weight-extra-light`, `sf-icon--weight-light`, `sf-icon--weight-medium`, `sf-icon--weight-regular`, `sf-icon--weight-semi-bold`, `sf-icon--weight-thin` |
| 크기 | `sf-icon--size-1`, `sf-icon--size-1/2`, `sf-icon--size-1/3`, `sf-icon--size-1/4`, `sf-icon--size-2`, `sf-icon--size-3`, `sf-icon--size-4`, `sf-icon--size-5`, `sf-icon--size-6`, `sf-icon--size-7` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-icon`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-icon-color` | 바깥 컴포넌트가 별도로 지정하지 않을 때 적용하는 기호 색상입니다. 버튼, 필드 및 메뉴는 자체 아이콘 색상을 지정합니다. 그 밖에는 `currentColor`을 따릅니다. | `currentColor` |
| `--sf-icon-glyph-size` | 기호의 글꼴 크기와 너비 및 높이 | `var(--sf-icon-size-3)`. 크기에 따라 다릅니다. |
| `--sf-icon-weight` | 글꼴 굵기 축(wght) 값, 100~700 | `var(--sf-weight--regular)`. weight에 따라 다릅니다. |
| `--sf-icon-fill` | 글꼴 채움 축(FILL)입니다. 0은 윤곽선, 1은 채움입니다. | `0`. filled에 따라 다릅니다. |
| `--sf-icon-line-height` | 인라인 블록으로 표시하는 기호 | `1` |

```css
.sf-icon {
  --sf-icon-color: currentColor;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-icon`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-icon--fill` | `0` | `font-variation-settings` |
| `--sf-icon--font-family` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:root[data-sf-icons=subset-pending] .sf-icon`의 값은 `"Material Symbols Outlined Subset"`입니다. | `font-family` |
| `--sf-icon--font-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon--size-1/4`의 값은 `var(--sf-icon-size-1/4)`입니다. | `font-size`, `width`, `inline-size` |
| `--sf-icon--grade` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.theme-dark`의 값은 `-25`입니다. | `font-variation-settings` |
| `--sf-icon--height` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon--size-1/4`의 값은 `var(--sf-icon-size-1/4)`입니다. | `height`, `vertical-align` |
| `--sf-icon--ladder-1` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[data-sf-icon-scale=ladder]`의 값은 `var(--sf-c0)`입니다. | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-2` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[data-sf-icon-scale=ladder]`의 값은 `var(--sf-c2)`입니다. | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--ladder-3` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `[data-sf-icon-scale=ladder]`의 값은 `var(--sf-c4)`입니다. | `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height` |
| `--sf-icon--line-height` | `1` | `line-height` |
| `--sf-icon--optical-size` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon--size-1/4`의 값은 `20`입니다. | `font-variation-settings` |
| `--sf-icon--text-middle` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `:where(:has(> .sf-icon))`의 값은 `var(--sf-text--middle)`입니다. | `vertical-align` |
| `--sf-icon--weight` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon--weight-thin`의 값은 `var(--sf-weight--thin)`입니다. | `font-weight` |
| `--sf-icon--width` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-icon--size-1/4`의 값은 `var(--sf-icon-size-1/4)`입니다. | `width` |

## 관련 문서

- [강조 아이콘](/ko/components/content/featured-icon/)
- [아이콘 버튼](/ko/components/actions/icon-buttons/)
- [아이콘 Smart 컴포넌트](/ko/smart/content/icons/)
