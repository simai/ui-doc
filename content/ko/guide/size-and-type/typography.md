---
title: "타이포그래피"
description: "텍스트의 용도에 맞는 역할을 선택하면 글자 크기, 줄 높이, 글꼴과 굵기를 인터페이스 전체에 일관되게 적용할 수 있습니다."
---

# 타이포그래피

Framework에서 텍스트에 적용할 스타일은 역할에 따라 결정됩니다. 마크업에서 텍스트의 용도를 지정하면 역할이 글자 크기와 줄 높이, 굵기를 정합니다. 역할 변수를 바꾸면 인터페이스 전체에 같은 변경을 적용할 수 있습니다.

## 텍스트 역할 선택하기

먼저 **텍스트의 용도**를 정합니다. 제목, 본문, 레이블 역할에는 각각 글자 크기, 줄 높이, 글꼴, 굵기가 지정되어 있고 화면 크기에 따라 필요한 값이 바뀝니다. 프로젝트에서 역할의 글꼴이나 크기를 재정의하면 그 역할을 쓰는 곳에 모두 반영됩니다.

역할은 네 계열로 나뉩니다.

| 역할 | 용도 | 크기 | 클래스 | 척도 단계 |
|:---|:---|:---|:---|:---|
| Label(레이블) | 컨트롤 레이블, 주석, 보조 텍스트 | small, medium, large | `.sf-label-small` … `.sf-label-large` | 1/4, 1/3, 1/2([화면 너비에 관계없이 고정](#레이블과-본문의-차이)) |
| Body(본문) | 단락 | small, medium, large | `.sf-body-small` … `.sf-body-large` | 1/2, 1, 2 |
| Heading(제목) | 문서 제목 | 1–6 | `.sf-h-1` … `.sf-h-6`, `h1`–`h6` | 6, 5, 3, 2, 1, 1([제목 척도](#제목-척도)) |
| Display(강조) | 짧고 큰 문구나 숫자 | 1–6 | `.sf-display-1` … `.sf-display-6` | 12, 11, 10, 9, 8, 7 |

레이블과 본문에는 제목 수준과 혼동하지 않도록 크기에 이름을 붙였습니다. 제목은 번호가 작을수록 큽니다. 가장 큰 `h1`이 척도의 `6`단계입니다.

## 제목 척도

하위 제목은 상위 제목보다 커지지 않습니다. 상위 두 수준은 크게 표시하고 아래로 갈수록 크기 차이를 줄입니다. `h5`와 `h6`는 본문과 같은 글자 크기를 쓰되 굵기로 구분합니다.

| 수준 | 단계 | 글자 크기 / 줄 높이(데스크톱) | 글자 크기 / 줄 높이(모바일) |
|:---|:---|---:|---:|
| `h1`, `.sf-h-1` | `6` | 36 / 40 | 24 / 28 |
| `h2`, `.sf-h-2` | `5` | 32 / 36 | 22 / 26 |
| `h3`, `.sf-h-3` | `3` | 24 / 28 | 18 / 24 |
| `h4`, `.sf-h-4` | `2` | 20 / 24 | 16 / 18 |
| `h5`, `.sf-h-5` | `1` | 16 / 18 | 14 / 16 |
| `h6`, `.sf-h-6` | `1` | 16 / 18 | 14 / 16 |

제목의 [줄 높이](#줄-높이)는 `title` 계열에서 가져옵니다. 모바일에서 `h3`은 글자 크기에 3단계, 줄 높이에 4단계를 사용합니다. 제목 앞뒤 간격은 단계와 별개로 `--sf-heading--space-top`과 `--sf-heading--space-bottom`이 정합니다([기본 텍스트](/ko/guide/size-and-type/default-text/)).

:::example {id="guide/fundamentals/heading-ladder" label="h1부터 h6까지의 제목"}
:::

HTML 제목 수준은 문서 구조에 맞게 선택합니다. 시각적으로만 크기를 바꾸려면 [제목 크기 클래스](/ko/utilities/typography/title-size/)를 사용하세요.

다음 예제는 마크업에서 세 역할을 지정합니다.

```html
<h2 class="sf-h-2">섹션 제목</h2>
<p class="sf-body-medium">인터페이스의 본문입니다.</p>
<span class="sf-label-small">보조 레이블</span>
```

더 세밀하게 지정하려면 `.sf-text-1/4` … `.sf-text-12` 숫자 클래스나 [인터페이스 척도](/ko/guide/utilities/values/#인터페이스-간격-척도)의 `text-N` 유틸리티를 사용하세요. 각각 한 단계의 글자 크기와 줄 높이를 함께 설정합니다.

## 글자 크기 척도

텍스트 크기는 `1/4`부터 `12`까지 반응형 척도를 따릅니다. 데스크톱에서 단계별 증가 폭에 따라 세 구간으로 나뉩니다.

| 구간 | 단계 | 증가 폭 | 데스크톱 예시 |
|:---|:---|---:|:---|
| 작은 크기 | `1/4`–`1/2` | 2px | 10, 12, 14 |
| 일반 크기 | `1`–`6` | 4px | 16, 20 … 36 |
| 큰 크기 | `7`–`12` | 8px | 40, 48 … 80 |

모바일에서는 일반·대형 구간의 증가 폭이 절반입니다. 예를 들어 `12`단계는 데스크톱에서 80px, 모바일에서 48px입니다. 모바일의 소형 구간은 10, 12, 12px입니다.

두 모드의 모든 단계에 해당하는 글자 크기와 줄 높이는 [세로 치수 값](/ko/guide/size-and-type/vertical-sizing/)에 있습니다.

가장 작은 텍스트 단계는 `1/4`입니다. `--sf-text--size-1/5`, `1/6`, `1/7`은 폐기 예정이며 대응하는 줄 높이나 역할이 없습니다. 새 코드에서는 사용하지 마세요. 제거 일정은 [이전 변수 이름](/ko/guide/connection/updating/#이전-변수-이름)을 참고하세요.

Framework는 텍스트 크기에 13px를 직접 쓰지 않습니다. 기본 척도에 `b3`가 있지만 이 값이 지정된 텍스트 역할은 없습니다.

## 줄 높이

줄 높이는 두 계열로 나뉩니다.

- **본문**의 `--sf-text--height-*`는 글자 크기의 약 1.5배입니다.
- **제목**의 `--sf-title--height-*`는 글자 크기의 약 1.2배입니다.

계산 결과는 4px의 배수로 **내림**하고 80px 이상에서는 8px의 배수로 내립니다. 예외는 제목 줄 높이 세 값입니다. 데스크톱의 `--sf-title--height-1`과 모바일의 `--sf-title--height-2`는 18px, 모바일의 `--sf-title--height-5`는 26px입니다. 데스크톱의 `6`단계(글자 크기 36px)에서 본문 줄 높이는 36 × 1.5 = 54에서 52px로, 제목은 36 × 1.2 = 43.2에서 40px로 내립니다. 긴 단락에는 줄 사이에 공간이 필요하지만 두 줄 제목의 간격이 너무 넓으면 제목이 둘로 나뉘어 보입니다.

제목과 강조 텍스트는 `title`, 레이블과 본문은 `text` 계열의 줄 높이를 사용합니다. 숫자 클래스 `text-N`은 기본적으로 본문의 줄 높이를 적용합니다. `.heading`을 추가하면 글자 크기를 유지하면서 제목의 줄 높이를 적용합니다.

```html
<div class="text-6 heading">두 줄에 걸쳐 표시하는 큰 문구</div>
```

[줄 높이 유틸리티](/ko/utilities/typography/line-height/)에는 상대값도 있습니다. `line-none`은 1, `line-tight`는 1.25, `line-snug`는 1.375, `line-normal`은 1.5, `line-relaxed`는 1.625, `line-loose`는 2입니다.

## 레이블과 본문의 차이

레이블과 본문은 글자 크기가 같을 때도 있습니다. 어느 역할을 쓸지는 다음 동작으로 판단합니다.

| 동작 | `body` | `label` |
|:---|:---|:---|
| 화면이 넓어질 때 크기가 커짐 | 예 | 아니요 |
| 단락 아래 여백을 가짐 | 예 | 아니요 |

단락은 텍스트 영역이 넓어지면 함께 커지고 다음 단락과 간격을 둡니다. 레이블은 컨트롤에 붙어 있으므로 세 크기 모두 화면 너비에 관계없이 일정합니다. 글자 크기/줄 높이 기준으로 `small`은 10/12, `medium`은 12/16, `large`는 14/20입니다. 반면 `.sf-body-small`은 좁은 화면에서 12/16, 넓은 화면에서 14/20입니다.

- 화면 너비에 따라 커져야 하는 텍스트에는 `body`를 사용합니다.

## 글꼴과 굵기

세 역할 계열은 `--sf-text--family`, `--sf-heading--family`, `--sf-display--family` 변수를 사용합니다. 기본값은 모두 **Inter Variable**이며 같은 대체 글꼴 목록을 사용합니다.

```css
--sf-text--family: "Inter Variable", "Inter Fallback", system-ui, -apple-system,
  Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif, "Segoe UI", sans-serif;
```

글꼴은 Framework와 함께 제공되므로 외부 서비스에 요청하지 않습니다. 파일은 문자 범위(`unicode-range`)에 따라 나뉘며 브라우저는 페이지에 필요한 범위만 내려받습니다. 예를 들어 러시아어 페이지에는 라틴 문자와 키릴 문자 파일이면 충분합니다.

Inter를 불러오기 전에는 Arial의 메트릭을 조정한 로컬 글꼴 `Inter Fallback`을 사용합니다. 굵기 100–549는 Arial, 550–1000은 Arial Bold를 사용하므로 대체 글꼴에서도 굵은 텍스트를 구분할 수 있습니다. Inter는 `font-display: optional`로 로드합니다. 처음 방문해 글꼴이 늦게 도착하면 페이지가 대체 글꼴을 유지해 텍스트가 밀리지 않고, 재방문할 때는 캐시된 Inter를 바로 사용할 수 있습니다. 프로젝트에서 높이를 따로 확보하거나 글꼴을 미리 로드할 필요가 없습니다.

굵기는 다음 토큰으로 지정합니다.

| 토큰 | 굵기 | 토큰 | 굵기 |
|:---|---:|:---|---:|
| `--sf-weight--thin` | 100 | `--sf-weight--semi-bold` | 600 |
| `--sf-weight--extra-light` | 200 | `--sf-weight--bold` | 700 |
| `--sf-weight--light` | 300 | `--sf-weight--extra-bold` | 800 |
| `--sf-weight--regular` | 400 | `--sf-weight--black` | 900 |
| `--sf-weight--medium` | 500 | | |

유틸리티와 기본 요소에는 짧은 이름인 `--sf-font-weight-light`(300), `--sf-font-weight-regular`(400), `--sf-font-weight-medium`(500), `--sf-font-weight-bold`(700)도 있습니다. 본문 기본값은 400, 제목은 700, 강조 텍스트는 300입니다. 레이블, 버튼, 필드에는 주로 400과 500을 쓰며 일부는 600이나 700을 사용합니다. 큰 `sf-display-*` 제목은 300입니다. 프로젝트 글꼴은 300, 400, 500, 600, 700 굵기 또는 가변 굵기 축을 제공해야 합니다. 누락된 굵기는 브라우저가 인접한 굵기를 바탕으로 합성하므로 의도한 모양과 달라질 수 있습니다. 고정폭, 산세리프, 세리프 글꼴에는 각각 시스템 글꼴 목록인 `--sf-mono`, `--sf-sans`, `--sf-serif`가 있습니다. 코드는 `--sf-mono`를 사용합니다.

기본 Inter에는 확장 라틴 문자, 키릴 문자, 그리스 문자, 베트남어 문자가 포함됩니다. 한글을 비롯한 아시아 문자, 아랍 문자, 히브리 문자는 대체 목록의 시스템 글꼴로 표시됩니다. 필요한 경우 아래 예처럼 해당 문자를 지원하는 프로젝트 글꼴을 연결하세요.

컨트롤용 글꼴 계열은 따로 없습니다. 필드, 버튼, 목록과 스마트 컴포넌트를 포함한 다른 컨트롤도 `--sf-text--family`를 참조하므로 이 값을 바꾸면 함께 바뀝니다.

프로젝트에서 글꼴을 바꾸려면 글꼴 계열과 굵기 변수를 재정의합니다. 역할과 반응형 동작, 텍스트 간격은 유지됩니다. 다음 예제는 프로젝트 글꼴을 연결해 세 계열 모두의 기본 글꼴로 설정합니다.

```css
@font-face {
  font-family: "Project Sans";
  src: url("/assets/fonts/project-sans.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Project Sans", system-ui, sans-serif;
    --sf-heading--family: "Project Sans", system-ui, sans-serif;
    --sf-display--family: "Project Sans", system-ui, sans-serif;
  }
}
```

Inter의 `@font-face` 규칙은 `core.css`에 남아 있지만 브라우저는 실제 텍스트에서 필요한 글꼴만 내려받습니다. Inter를 참조하는 계열이 없으면 그 파일도 내려받지 않습니다.

Inter를 유지하면서 누락된 문자를 지원하려면 해당 문자의 글꼴을 목록에서 Inter 바로 뒤에 놓습니다. 브라우저는 글꼴별로 지원하는 문자를 선택합니다. 다음 예에서 라틴 문자와 키릴 문자는 Inter로, 아랍 문자는 두 번째 글꼴로 표시됩니다.

```css
@font-face {
  font-family: "Project Arabic";
  src: url("/assets/fonts/project-arabic.woff2") format("woff2");
  font-weight: 100 900;
  font-display: swap;
}

@layer project {
  :root {
    --sf-text--family: "Inter Variable", "Project Arabic", "Inter Fallback", system-ui, sans-serif;
  }
}
```

클래스 없는 텍스트가 참조하는 변수와 단락, 목록, 제목의 기본 스타일은 [기본 텍스트](/ko/guide/size-and-type/default-text/)를 참고하세요.

## 줄 길이

텍스트 영역의 너비는 문자 수 기준 척도로 정합니다. 단계는 `--sf-measure-20`, `-28`, `-36`, `-44`, `-52`, `-64`, `-80`, `-96`입니다. 기준 문자 하나의 너비(`--sf-measure--char`)는 본문 크기의 절반이며 각 단계는 이 너비의 N배입니다. 본문이 16px이면 각각 160, 224, 288, 352, 416, 512, 640, 768px입니다. 컴팩트 밀도, 모바일 또는 브라우저 글자 크기가 바뀌면 너비도 본문에 비례해 바뀝니다. 이 문자 수는 너비 계산의 기준이므로 실제 한 줄에 들어가는 한글 음절 수와 다를 수 있습니다.

| 단계 | 용도 |
|:---|:---|
| `--sf-measure-20` | 가장 좁은 메뉴 또는 날짜, 숫자, 코드처럼 짧은 값 |
| `--sf-measure-28` | 이름이나 전화번호 등 중간 길이의 값 |
| `--sf-measure-36` | 가장 넓은 메뉴 |
| `--sf-measure-44` | 드롭다운 목록, 패널, 폼, 툴팁, 도움말, 레이블, `1/2` 패널 또는 경로·이메일·주소처럼 긴 값 |
| `--sf-measure-52` | 넓은 팝업 폼, 확인 창, 알림 영역, `1` 패널 |
| `--sf-measure-64` | `2` 패널, 채팅 환영 메시지 |
| `--sf-measure-80` | 폼 창 또는 본문 열 |
| `--sf-measure-96` | 넓은 창 또는 넓은 본문 열 |

본문 열에는 `measure-narrow`, `measure`, `measure-wide`(52, 80, 96자) 유틸리티를 사용합니다([줄 길이](/ko/utilities/typography/text-max-width/)). 임의의 단계에는 `w-measure-*`와 `max-w-measure-*`를 사용할 수 있습니다([너비](/ko/utilities/sizes/width/)). 필드 너비는 값의 길이에 맞춰 `short`는 20자, `medium`은 28자, `long`은 44자로 지정합니다([텍스트 필드 너비](/ko/components/forms/inputs/#너비)).

## 링크

클래스 없는 텍스트 링크는 `--sf-link` 색을 사용합니다. 마우스를 올리거나 누르거나 이미 방문한 링크에는 각각 `--sf-link-hover`, `--sf-link-active`, `--sf-link-visited`를 적용합니다([유틸리티 색상 역할](/ko/guide/colour/colour-roles/#보조-색상-역할)). 밑줄과 텍스트 사이의 거리는 `--sf-a3`입니다. 키보드 탐색 시에는 링크에 [포커스 윤곽선](/ko/guide/size-and-type/focus/)이 표시됩니다.

## 변수 이름

기본 텍스트 척도의 변수 이름에는 하이픈 두 개를 사용합니다. 코드에는 `--sf-text--size-*`, `--sf-text--height-*`, `--sf-title--height-*`를 사용하세요.

## 관련 문서

- [유틸리티 색상 역할](/ko/guide/colour/colour-roles/#보조-색상-역할) — 링크와 포커스 색
- [텍스트 흐름](/ko/guide/size-and-type/spacing/#텍스트-흐름) — 본문 간격
- [인터페이스 간격 척도](/ko/guide/utilities/values/#인터페이스-간격-척도) — `text-N` 유틸리티
- [기본 텍스트](/ko/guide/size-and-type/default-text/) — 클래스 없는 텍스트의 기본 스타일
- [세로 치수 값](/ko/guide/size-and-type/vertical-sizing/) — 단계별 글자 크기와 줄 높이
