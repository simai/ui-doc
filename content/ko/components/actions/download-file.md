---
title: "파일 다운로드"
description: "다운로드할 파일의 아이콘, 이름, 크기를 한 줄에 표시합니다. 줄 전체를 눌러 다운로드할 수 있습니다."
profile: reference
---

# 파일 다운로드

:badge[sf-download-file]{variant=outline scheme=on-surface size=1/2} :badge[1.7.3]{variant=outline scheme=on-surface size=1/2}

파일 링크를 다운로드 아이콘, 이름 및 크기가 있는 독립적인 한 줄 항목으로 표시합니다. 독자가 저장할 첨부 파일, 보고서 및 문서에 사용하세요.

## 예제

:::example {id="components/download-file/overview" label="파일 링크"}
:::

## 마크업

위 예제는 기본 마크업입니다. `a.sf-download-file` 안에 `sf-download-file__body`를 두고 그 안에 `sf-download-file__main`을 배치합니다. 이 요소에는 아이콘 `sf-download-file__icon`와 텍스트 `sf-download-file__text`가 들어갑니다. 텍스트는 파일 이름 `sf-download-file__name`과 파일 유형 `sf-download-file__type` 및 크기 `sf-download-file__size`가 있는 `sf-download-file__meta`로 구성됩니다.

- `sf-download-file__meta`의 유형과 크기는 화면에 표시되지만 스크린 리더에서는 숨겨집니다(`aria-hidden="true"`). 스크린 리더는 이름 안의 `sf-download-file__said`에 작성한 표현(예: ‘, PDF, 2.4메가바이트’)을 읽습니다.
- 파일이 준비되어 있으면 실제 `href`가 있는 링크 `<a>`을 사용하세요. `download` 속성은 저장할 파일명을 지정합니다.
- 아직 주소가 없고 애플리케이션이 파일을 준비해야 하면 `<button type="button">`을 사용하세요. 스크립트가 이벤트를 보내면 애플리케이션에서 준비 작업을 시작합니다(‘JavaScript’ 참조). 주소가 있는 파일에는 링크를 사용하세요.
- 가능한 경우 파일 크기를 미리 지정하세요. `sf-download-file__size`이 비어 있으면 스크립트가 `href`에 `HEAD` 요청을 보내 `content-length`을 조회합니다. 다른 도메인에서는 해당 서버의 CORS 설정에 따라 결과가 달라집니다.
- 장식용 아이콘에는 `aria-hidden="true"`을 지정합니다.
- `DownloadFile` 클래스로 항목을 생성하면 구성 요소와 스크린 리더용 텍스트를 자동으로 채울 수 있습니다(‘JavaScript’ 참조).

## 변형

### 크기

`1/3`, `1/2`, `1`, `2`, `3` 크기는 안쪽 여백, 텍스트, 간격 및 아이콘을 함께 조정합니다. 넓은 화면에서 높이는 각각 28, 32, 40, 48, 56px이며 같은 크기의 버튼과 일치합니다. 크기 클래스를 생략하면 `1`이 적용됩니다. 첨부 파일이 많은 목록에는 `1/2`을, 문서 카드에는 `1`이나 `2`를 사용하는 등 주변 텍스트에 맞추세요.

:::example {id="components/download-file/sizes" label="다운로드 항목 크기"}
:::

### 너비

기본 너비는 텍스트에 맞춰지며 컨테이너 너비를 넘지 않습니다. `sf-download-file--full-width`을 사용하면 컨테이너를 가득 채웁니다. 파일명은 잘리지 않고 공백에서 줄바꿈됩니다. 공간이 부족하면 유형과 크기가 이름 아래로 이동합니다. 휴대전화에서는 항상 이름 아래에 표시됩니다.

:::example {id="components/download-file/width" label="다운로드 항목 너비"}
:::

진행 원이 있는 파일 준비 상태, ‘다시 시도’ 버튼이 있는 오류 상태, 버튼 옆에 표시되는 준비된 파일은 [Smart 컴포넌트](/ko/smart/actions/download-file/)에서 지원합니다.

## 상태

호버와 누름 상태에서는 배경색과 테두리 색이 자동으로 바뀝니다.

### 비활성

버튼에는 HTML 기본 속성 `disabled`을 사용하세요. 링크에서는 `href`를 제거하고 `disabled` 클래스와 `aria-disabled="true"`를 지정하세요. 항목이 회색으로 표시되고 눌러도 반응하지 않습니다. 스크립트가 로드되기 전에도 동작해야 하므로 비활성 링크에 유효한 `href`를 남겨 두지 마세요.

:::example {id="components/download-file/disabled" label="비활성"}
:::

### 포커스

Tab 키로 이동하면 `:focus-visible`에 따라 항목에 포커스 링이 표시됩니다. 예제의 `focus-visible` 클래스는 CSS에서 `:focus-visible`과 동일하게 처리됩니다.

:::example {id="components/download-file/state-focus" label="포커스를 받은 다운로드 항목"}
:::

## 접근성

- 화면에 보이는 파일 이름이 접근 가능한 이름입니다. 정보가 부족하다면 `aria-label`에 ‘보고서 다운로드, PDF, 2.4MB’처럼 이름과 형식을 함께 제공하세요.
- 링크와 버튼은 HTML 기본 동작을 유지합니다. 링크는 Enter, 버튼은 Enter 또는 스페이스 키로 실행합니다.
- `href`이 없는 비활성 링크는 Tab 순서에서 제외됩니다. 파일을 사용할 수 없는 이유는 항목 옆에 텍스트로 표시하세요.
- 버튼을 눌러 파일을 준비하는 경우 상태 영역(`role="status"`)에 진행 상황과 결과를 알려 주세요.
- 텍스트 정렬은 글쓰기 방향을 따릅니다.

## JavaScript

스크립트는 페이지 로드 시 `.sf-download-file` 요소를 초기화합니다. 나중에 추가한 마크업에는 `SF.DownloadFile.bind(element)`를 사용하세요. `SF.DownloadFile.unbind(element)`은 한 항목을 해제하고 `SF.DownloadFile.initAll(root)`는 `root` 안의 모든 항목을 초기화합니다(기본값은 문서 전체). 누르면 항목에서 `detail`을 포함한 버블링 이벤트 `sf-download-file:click`이 발생합니다.

| 필드 | 값 |
|:---|:---|
| `href` | 파일 주소 또는 빈 문자열 |
| `fileName` | `download` 속성, `data-file-name`, 파일 이름 텍스트 순서로 확인합니다. |
| `download` | `download` 또는 `data-download="true"` 속성의 존재 여부 |

링크에서는 이벤트가 일반 이동을 막지 않습니다. 버튼의 `href` 속성에 주소가 있으면 스크립트가 다운로드를 시작합니다. 주소가 없으면 이벤트만 발생하고 파일 준비는 애플리케이션이 담당합니다. 비활성 항목은 이벤트를 발생시키지 않습니다.

:::example {id="components/download-file/action" label="애플리케이션에 파일 준비를 요청하는 버튼"}
:::

```js
document.addEventListener('sf-download-file:click', (event) => {
  console.log('파일 요청됨', event.detail.fileName);
});
```

컴포넌트가 등록하는 `DownloadFile` 클래스는 `fileName`, `fileSize`, `fileType`(화면과 스크린 리더에 제공하는 유형: `PDF`), `href`, `download`, `disabled`, `size`, `icon`, `target`, `fullWidth`(전체 너비)로 항목을 생성합니다. 주소가 있으면 링크를 만들고, 주소가 없거나 비활성이면 버튼을 만듭니다. `window`에서 `sf-loader-init` 이벤트가 발생하면 `SF.Loader`을 사용할 수 있습니다. `SF.Loader.ready('DownloadFile', callback)`은 클래스가 등록되면 해당 클래스를 전달합니다.

```js
const whenLoader = (run) => (window.SF?.Loader ? run() : window.addEventListener('sf-loader-init', run, {once: true}));

whenLoader(() => SF.Loader.ready('DownloadFile', (DownloadFile) => {
  const file = new DownloadFile({
    param: {fileName: '3분기_보고서.pdf', fileType: 'PDF', fileSize: '2.4 MB', href: '/files/report-q3.pdf', download: true},
  });
  document.querySelector('#attachments').append(file.render());
}));
```

## 클래스

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-download-file` |
| 구성 요소 | `sf-download-file__body`, `sf-download-file__end`, `sf-download-file__icon`, `sf-download-file__line`, `sf-download-file__live`, `sf-download-file__main`, `sf-download-file__meta`, `sf-download-file__name`, `sf-download-file__reason`, `sf-download-file__ring`, `sf-download-file__said`, `sf-download-file__size`, `sf-download-file__spinner`, `sf-download-file__stack`, `sf-download-file__stack--full-width`, `sf-download-file__status`, `sf-download-file__tab`, `sf-download-file__tab-words`, `sf-download-file__text`, `sf-download-file__tip`, `sf-download-file__type` |
| 수정자 | `sf-download-file--error`, `sf-download-file--full-width`, `sf-download-file--narrow`, `sf-download-file--offer`, `sf-download-file--preparing`, `sf-download-file--ready`, `sf-download-file--retry-icon` |
| 크기 | `sf-download-file--size-1/2`, `sf-download-file--size-1/3`, `sf-download-file--size-2`, `sf-download-file--size-3` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

준비 및 오류 상태(`--preparing`, `--offer`, `--ready`, `--error`, `--retry-icon`, `--narrow` 및 구성 요소 `__ring`, `__spinner`, `__stack`, `__status`, `__reason`, `__tip`, `__live`, `__end`)는 [Smart 컴포넌트](/ko/smart/actions/download-file/)가 표시하고 설정합니다. 이러한 클래스를 직접 작성하지 마세요.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`.sf-download-file`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-file-download-background-color` | 기본 카드 배경색입니다. 호버, 누름 및 비활성 상태에는 별도 색상이 적용됩니다. | `transparent` |
| `--sf-file-download-border-color` | 기본 카드 테두리입니다. 호버 및 비활성 상태에는 별도 테두리가 적용됩니다. | `var(--sf-outline-variant)` |
| `--sf-file-download-radius` | 카드 모서리 반경 | `var(--sf-radius--ui)` |
| `--sf-file-download-padding` | 카드 테두리와 콘텐츠 사이 여백입니다. 크기별 높이 간격과 버튼의 좌우 여백에서 테두리를 뺀 값으로, 같은 크기의 버튼과 카드 높이가 일치합니다. | `calc(var(--sf-ui-1--space-y-tightness-default) - var(--sf-px)) calc(var(--sf-ui-1--space-x) - var(--sf-px))`. 크기에 따라 다릅니다. |
| `--sf-file-download-gap` | 아이콘과 파일명 사이, 파일명과 크기 사이 간격입니다. 같은 크기의 버튼 레이블 여백을 사용합니다. | `var(--sf-ui-1--text-space-x)`. 크기에 따라 다릅니다. |
| `--sf-file-download-icon-size` | 다운로드 아이콘 크기입니다. 같은 크기의 버튼 아이콘(텍스트 높이)과 일치합니다. | `var(--sf-text-height-1)`. 크기에 따라 다릅니다. |
| `--sf-file-download-icon-color` | 다운로드 아이콘 색상입니다. 비활성 상태에는 별도 색상이 적용됩니다. | `var(--sf-primary)` |

```css
.sf-download-file {
  --sf-file-download-radius: 0;
}
```

### 내부 구조

나머지는 컴포넌트의 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 그 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-download-file`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-download-file--accent` | `var(--sf-primary)` | `color` |
| `--sf-download-file--background-color` | `var(--sf-file-download-background-color, var(--sf-download-file-background-color, transparent))` | `background-color` |
| `--sf-download-file--border-color` | `var(--sf-file-download-border-color, var(--sf-download-file-border-color, var(--sf-outline-variant)))` | `border-color` |
| `--sf-download-file--border-width` | `var(--sf-px)` | `padding` |
| `--sf-download-file--end-inset` | `var(--sf-ui-1--space-y-tightness-low)` | `margin-top`, `margin-bottom`, `margin-block`, `margin-inline-start` |
| `--sf-download-file--error-gap` | `var(--sf-space-1/2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap` |
| `--sf-download-file--error-padding` | `var(--sf-space-1/2)` | `padding` |
| `--sf-download-file--gap` | `var(--sf-ui-1--text-space-x)` | `gap`, `margin-inline-start` |
| `--sf-download-file--icon-size` | `var(--sf-text-height-1)` | `--sf-loader-svg-width`, `--sf-loader-svg-height`, `width`, `inline-size`, `height`, `block-size`, `--sf-progress-ring--step-size`, `font-size`, `--sf-icon--font-size`, `--sf-icon--height`, `--sf-icon--width`, `margin-inline-start` |
| `--sf-download-file--note-height` | `var(--sf-text-height-1/2)` | `line-height` |
| `--sf-download-file--note-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-download-file--padding-block` | `var(--sf-ui-1--space-y-tightness-default)` | `padding`, `margin-inline-start` |
| `--sf-download-file--padding-inline` | `var(--sf-ui-1--space-x)` | `padding`, `margin-inline-start` |
| `--sf-download-file--text-height` | `var(--sf-text-height-1)` | `line-height`, `--sf-download-file--icon-size` |
| `--sf-download-file--text-size` | `var(--sf-text-size-1)` | `font-size` |

## 관련 문서

- [파일 미리보기](/ko/components/content/file-preview/)
- [파일 다운로드 Smart 컴포넌트](/ko/smart/actions/download-file/)
