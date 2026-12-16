---
title: "갤러리"
description: "이미지를 격자 또는 썸네일로 배치하고 선택한 이미지를 전체 화면으로 엽니다."
---

# 갤러리

:badge[sf-gallery]{value=1.6.0 variant=outline scheme=on-surface size=1/2}

페이지에 표시된 이미지를 선택하면 전체 화면으로 열립니다. 스크롤하는 목록에는 [콘텐츠 슬라이더](/ko/smart/content/slider/)를, 폼 또는 임의의 콘텐츠에는 [모달 창](/ko/smart/overlays/modal/)을 사용하세요.

## 예제

:::example {id="components/gallery/overview" label="프로젝트 갤러리" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_console=true log_open=false}
:::

## 마크업

`slot="slide"`이 지정된 각 자식 요소가 항목 하나가 됩니다. `heading`로 갤러리 이름을 지정하세요.

```html
<sf-gallery heading="프로젝트">
  <img slot="slide" src="/photos/1.jpg" alt="건물 외벽">
  <img slot="slide" src="/photos/2.jpg" alt="홀">
</sf-gallery>
```

항목 사이의 공백과 주석은 제외합니다. 이미지, 캡션, 링크로 이루어진 카드는 `figure`과 같은 루트 요소 하나에 담으세요. 갤러리는 인접 요소를 하나의 카드로 합치지 않습니다.

캡션과 대체 텍스트는 콘텐츠에 해당합니다. 컴포넌트는 파일 이름으로 생성하지 않습니다. 각 이미지는 고유한 `alt`을 가져야 합니다.

## 변형

### 모달 창 없이

`lightbox`, `inline` • [참조 문서](#속성)

`lightbox="false"`은 모달 창 없이 갤러리를 페이지 흐름 안에 둡니다. 확대할 필요가 없거나 항목이 이미 크게 보일 때 적합합니다. 반대로 모달이 활성화된 상태에서 `inline="false"`를 지정하면 페이지에는 갤러리가 표시되지 않고 스크립트로 모달을 열어야 볼 수 있습니다.

:::example {id="components/gallery/inline" label="전체 화면으로 보기 없이"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-fields`

`data-sf-source` 속성이 있으면 갤러리가 서버의 소스에서 사진을 직접 읽습니다. `image` 역할의 필드가 이미지가 되며, 역할이 없으면 첫 번째 `file` 유형 필드를 사용합니다. 첫 데이터를 불러오는 동안 ‘사진을 불러오는 중’이라는 스피너 행이 보입니다. 읽기에 실패하면 ‘다시 시도’가 있는 ‘사진을 불러오지 못했습니다’, ‘접근 권한이 없습니다’ 또는 서버의 문구를 표시합니다. `inline="false"`이면 갤러리가 페이지에 아무것도 그리지 않으므로 로딩도 오류도 보이지 않습니다. 소스가 없으면 `loading` 설정과 `loadFailed()` 메서드로 같은 상태를 켭니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

```html
<sf-gallery data-sf-source="product-photos" data-sf-endpoint="/data"></sf-gallery>
```

### 링크 모음

기존 썸네일 격자를 `<sf-gallery>`으로 다시 작성할 필요는 없습니다. 링크에 같은 `data-sf-gallery` 값을 지정하세요. 링크를 누르면 같은 그룹의 모든 링크가 모달 갤러리로 열리며 누른 항목부터 보여 줍니다. 소스는 `data-sf-src`, `href` 또는 내부 이미지에서, 캡션은 `data-caption`, `title` 또는 이미지의 `alt`에서 가져옵니다.

:::example {id="components/gallery/delegated" label="링크 격자"}
:::

링크의 `data-sf-gallery-title`에 창 제목을 지정하세요. `data-sf-gallery-loop` 속성은 마지막 이미지와 첫 이미지 사이의 순환을 제어합니다.

### 슬라이더와 모달 창

`layout` 속성으로 페이지의 이미지 배치를 `grid`, `thumbnails` 또는 `masonry`로 설정합니다. `heading`로 창 제목을 지정하고 `loop`으로 마지막과 첫 이미지 사이의 순환을 설정합니다.

### 현재 위치와 이벤트

위치는 1부터 셉니다. `current`로 시작 항목을 정하고 `goTo(n)`, `next()`, `prev()`로 이동합니다. `open(n)`는 지정한 항목의 모달을 열며 `close()`은 닫고 `toggle()`은 열림 상태를 전환합니다. 페이지에서 항목을 클릭하면 해당 항목으로 모달이 열립니다.

항목이 바뀌면 `change`, 창이 열리거나 닫히면 각각 `sf-gallery-opened`와 `sf-gallery-closed`이 발생합니다. 세 이벤트 모두 버블링되며 `event.detail`에 `current` 및 `total`이 들어 있습니다. `change`은 `previous`과 `from`도 제공하여 변경 출처(`inline`, `lightbox` 또는 `api`)를 알려 줍니다.

:::example {id="components/gallery/counter" label="현재 위치와 전체 항목 수" preview=sandbox log="change sf-gallery-opened sf-gallery-closed" log_open=false}
:::

현재 위치는 1부터 시작하며 `gallery.current`에서 읽습니다. `change` 이벤트의 `event.detail.current`과 `event.detail.total`에는 현재 위치와 전체 항목 수가 들어 있습니다. 이전 메서드 `getInlineSlider()`, `getLightboxSlider()`, `getModal()`은 `null`을 반환합니다.

### 갤러리 없이 보기

전체 화면 뷰어는 갤러리의 일부입니다. 갤러리가 로드되면 `<sf-gallery>` 요소가 없는 페이지에서도 `SF.Gallery` 스크립트로 이미지, 동영상, PDF 파일 목록을 열 수 있습니다.

```js
await SF.Loader.ensure(['sf-gallery']);
const viewer = SF.Gallery.view([
  {src: '/upload/plan.jpg', alt: '층별 평면도', caption: '층 2'},
  {src: '/upload/tour.mp4', name: 'tour.mp4'},
  {src: '/upload/contract.pdf', name: '계약서.pdf', download: true, open: true},
], {start: 1, opener: document.activeElement});
viewer.next();
```

예제에서 파일 링크를 누르면 해당 항목부터 표시합니다. 뷰어를 닫으면 링크로 포커스가 돌아갑니다.

:::example {id="components/gallery/viewer" label="파일 목록 보기" preview=sandbox}
:::

`SF.Gallery.view(items, options)`은 뷰어를 열거나 열린 뷰어에 새 항목을 표시하고 `{close(), goTo(n), next(), prev(), current, total, open}`을 반환합니다. `SF.Gallery.close()`은 뷰어를 닫고 `SF.Gallery.current`와 `SF.Gallery.open`는 열린 뷰어의 상태를 읽습니다. 각 항목은 `{src, type, alt, caption, name, meta, download, open}` 또는 주소 문자열입니다. `type`은 `image`, `video` 또는 `pdf`이며 생략하면 주소에서 유형을 판별합니다. 동영상과 PDF는 브라우저의 기본 재생기와 뷰어로 표시합니다. 옵션은 `start`(1부터 시작하는 항목 번호), `opener`(포커스가 돌아갈 곳), `label`(뷰어 이름), `counter`(`slash`이면 ‘3 / 12’, `words`이면 ‘12개 중 3번째’), `loop`, `zoom`, `onChange`, `onClose`입니다. [파일 보기](/ko/smart/content/file-preview/)도 같은 뷰어를 엽니다.

## 접근성

- 모달 제목이자 대화상자의 접근성 이름인 `heading`을 지정하세요. 기본 제목은 ‘갤러리’입니다.
- 창을 여는 갤러리 항목은 버튼 역할을 가지며 `Tab` 순서에 포함됩니다. `Enter` 또는 스페이스바를 누르면 해당 항목에서 창이 열립니다. 항목의 텍스트가 이름이 되므로 이미지에 의미 있는 `alt`을 지정하고 카드에는 캡션을 넣으세요.
- 모달을 연 동안 포커스는 창 안에 머물고 `Escape`으로 닫습니다. 각 화살표 버튼에는 접근성 이름이 있으며 이전 또는 다음 항목으로 이동합니다.
- 링크 갤러리를 만들 때는 이미지가 아니라 링크에 속성을 지정하세요. 키보드로 링크에 접근할 수 있습니다.
- 시스템 설정에서 움직임 감소 기능이 활성화되면, 슬라이드 전환이 애니메이션 없이 진행됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `layout` | 문자열 | `grid` | `grid`, `thumbnails`, `masonry` | 이미지 배치입니다(C150 (1), (11)). 기본 `grid`는 타일 격자입니다. `thumbnails`는 전체 기본 이미지를 프레임에 맞추고 아래에 썸네일과 ‘3 / 12’ 위치를 표시하는 상품 카드형 배치입니다. `masonry`는 격자의 열과 간격을 사용하며 최소 두 열을 유지합니다. `ratio`는 적용되지 않고 각 이미지의 원래 비율을 유지합니다. 타일을 차례로 가장 짧은 열에 놓아 읽기 및 Tab 순서가 왼쪽에서 오른쪽으로, 위에서 아래로 이어집니다. 지원하는 브라우저는 `display: grid-lanes`로 배치하고 그 밖에는 스크립트가 이미지 너비와 높이로 계산합니다. 크기를 생략하면 로드될 때까지 정사각형으로 표시합니다. 가로로 넘기는 행은 갤러리 유형이 아닌 sf-slider입니다(C143). |
| `loading` | 예/아니요 | 아니요 | — | 첫 읽기 진행 중: 빈 갤러리 대신 sf-empty-state processing inline, 스피너와 ‘사진을 불러오는 중’(`loading-text`)을 `aria-busy`와 함께 표시합니다. `slide` 슬롯의 이미지와 `load-failed`가 이 상태를 끝냅니다. sf.data 소스(`data-sf-source`)는 직접 이 상태를 설정합니다. `inline false`이면 갤러리가 페이지에 아무것도 그리지 않으므로 로딩도 오류도 보이지 않습니다. |
| `tile-size` | 문자열 | `m` | `s`, `m`, `l` | 격자 타일의 최소 크기입니다(C150 (2)). `s`은 6rem(96px), 기본 `m`는 10rem(160px), `l`는 15rem(240px)입니다. 이 최소 너비를 수용하는 만큼 열을 만들되 `s`는 최소 3열, `m`는 2열, `l`는 1열(`masonry` 유형은 2열)을 유지하여 휴대전화에서도 격자가 남습니다. 그룹 간격 `--sf-space-1/3`은 기본 8px, 조밀한 모드에서 4px입니다(C150 (3)). |
| `ratio` | 문자열 | `1/1` | `1/1`, `4/3`, `16/9`, `auto` | 공통 타일 모양입니다(C150 (4)). 기본 `1/1`, `4/3` 또는 `16/9`을 사용하며 이미지가 초점 주위로 타일을 채웁니다. 이미지의 `object-position`는 이미지 필드가 `{x, y}`의 초점으로부터 기록합니다(C94 (3)). `auto`는 원래 비율을 유지하며 자르지 않습니다. `layout` `thumbnails`에서는 지정한 비율이 기본 프레임에 적용되고 생략하면 4/3입니다. 이미지 전체가 프레임 안에 보입니다. |
| `caption` | 문자열 | `viewer` | `viewer`, `under` | 캡션 위치입니다(C150 (5)). 기본 `viewer`는 뷰어에서만 이미지 아래에 표시합니다. `under`는 뉴스나 포트폴리오처럼 각 타일 아래에도 작은 보조 텍스트로 전체 줄을 표시합니다. 캡션은 `figure`의 `figcaption`에서 가져오며, 없으면 자식 요소의 `data-caption` 또는 `title`을 사용합니다. |
| `selection` | 문자열 | `none` | `none`, `many` | 미디어 라이브러리의 이미지 선택입니다(C150 (9)). `many`에서는 각 타일의 시작 모서리에 배경이 있는 체크박스를 표시합니다. 마우스를 올리거나 포커스를 주면 보이며 하나라도 선택하면 모든 타일에 나타납니다. 이때 클릭은 선택, Shift는 범위 선택입니다. 격자 위에는 ‘N개 선택됨’, 페이지에서 제공한 작업(`actions` 슬롯), ‘선택 해제’가 나타납니다. 휴대전화에서는 길게 누릅니다. Escape로 선택을 해제하며 선택한 값은 `selected`과 `select` 이벤트로 전달됩니다. |
| `heading` | 문자열 | — | — | 격자, 썸네일, 뷰어의 접근성 이름입니다. 비어 있으면 러시아어 페이지에서는 러시아어 기본 이름을, 영어에서는 ‘Gallery’를 사용합니다. |
| `inline` | 예/아니요 | 예 | — | `true`은 기본값으로 페이지에 이미지를 표시합니다. `false`는 페이지에 이미지를 표시하지 않으며 `open()`을 호출해 연 뷰어에서만 볼 수 있습니다. |
| `lightbox` | 예/아니요 | 예 | — | 기본 `true`은 이미지 클릭 시 전체 화면 뷰어를 엽니다(C150 (7)). `false`는 타일을 일반 이미지로 표시합니다. |
| `loop` | 예/아니요 | 아니요 | — | 뷰어와 `next()` / `prev()`에서 마지막 이미지 다음에 첫 이미지를 표시합니다. |
| `open` | 예/아니요 | 아니요 | — | 뷰어의 열림 상태입니다. 속성을 설정하면 현재 이미지에서 전체 화면 뷰어가 열리고 제거하면 닫힙니다. |
| `current` | 정수 | `1` | 1부터 | `thumbnails` 유형이 표시하고 뷰어가 열릴 때 보여 줄 이미지 번호입니다. 1부터 이미지 수까지이며 사용자가 이동하면 갤러리가 이 값을 갱신합니다. |
| `selected` | 목록 | `[]` | — | `selection` `many`일 때 선택한 이미지의 번호를 순서대로 표시합니다. 번호는 1부터 시작하며 페이지에서 목록을 쓰거나 속성에 쉼표 또는 공백으로 나눈 번호를 지정해 선택할 수 있습니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open(args?: object\|number)` | 객체 | 번호를 전달하면 해당 이미지로 이동합니다(1부터 시작). `open`을 설정하고 해당 이미지의 전체 화면 뷰어를 엽니다. 처리 결과를 반환합니다. |
| `close()` | 객체 | 뷰어를 닫고 `open`을 제거합니다. 포커스는 마지막으로 표시한 이미지 타일로 돌아갑니다. 처리 결과를 반환합니다. |
| `toggle(args?: object\|number)` | 객체 | 뷰어가 열려 있으면 `close()`, 닫혀 있으면 `open(index)`을 실행합니다. 처리 결과를 반환합니다. |
| `goTo(args: object\|number)` | 객체 | 1부터 시작하는 번호로 이동하며 범위는 이미지 수로 제한합니다. `current`에 새 위치를 반영하고 열린 뷰어도 이동합니다. 위치가 달라지면 `change`를 보냅니다. 처리 결과를 반환합니다. |
| `next()` | 객체 | `goTo(current + 1)`을 실행합니다. `loop`가 없으면 마지막 이미지에서 멈춥니다. 처리 결과를 반환합니다. |
| `prev()` | 객체 | `goTo(current - 1)`을 실행합니다. `loop`가 없으면 첫 이미지에서 멈춥니다. 처리 결과를 반환합니다. |
| `clearSelection()` | 객체 | 선택(`selection` `many`)을 해제하고 `select`을 보냅니다. 처리 결과를 반환합니다. |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 빈 갤러리 대신 sf-list와 같은 오류(sf-empty-state)를 표시합니다. `error`: 소스를 사용할 수 없음, ‘사진을 불러오지 못했습니다’와 `retry`를 보내는 ‘다시 시도’. `no-access`: 접근 권한 없음. `refused`: 호스트의 문구(`text`), 누를 버튼 없음. `slide` 슬롯의 이미지가 오류를 없앱니다. sf.data 소스(`data-sf-source`)는 직접 이 메서드를 호출합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ previous: number, current: number, total: number, from: "api" \| "inline" \| "lightbox" }` | — |
| `sf-gallery-opened` | `{ current: number, total: number }` | — |
| `sf-gallery-closed` | `{ current: number, total: number }` | — |
| `sf-gallery-select` | `{ selected: array, count: number, total: number }` | — |
| `sf-gallery-retry` | 빈 객체 | 오류의 ‘다시 시도’(`load-failed error`, 용어집 §5, `retry`): 컴포넌트가 로딩 표시를 보여 주고 호스트가 같은 요청을 다시 보냅니다(sf.data 소스는 직접 처리). 이벤트를 취소하면 오류가 그대로 남습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-gallery>`, 계약 `smart.gallery` 버전 `1.6.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 목록으로 읽힙니다. 레이블 또는 `aria-label` 사용을 권장합니다. 키보드에서는 `Tab`, `Enter`, `스페이스`, `←`, `→`, `Home`, `End`, `Esc`를 사용합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/gallery` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-gallery` |

## 함께 보기

- [콘텐츠 슬라이더](/ko/smart/content/slider/)은 모달 없는 콘텐츠 슬라이더입니다.
- [모달 창](/ko/smart/overlays/modal/)은 임의의 콘텐츠를 표시하는 창입니다.
