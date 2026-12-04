---
title: "파일 미리보기"
description: "선택하거나 첨부한 파일을 이름, 크기, 미리보기, 다운로드 및 삭제 버튼이 있는 행으로 표시합니다."
---

# 파일 미리보기

:badge[sf-file-preview]{variant=outline scheme=on-surface size=1/2} :badge[1.5.6]{variant=outline scheme=on-surface size=1/2}

이미 선택하거나 첨부한 파일 하나의 아이콘 또는 썸네일, 이름, 크기와 다운로드·삭제 버튼을 표시합니다. 파일 선택과 업로드는 [파일 업로드](/ko/smart/forms/file-upload/)에서 처리합니다.

클래스로 같은 요소를 구현하려면 [파일 미리보기](/ko/components/content/file-preview/)을 참고하세요. 컴포넌트가 사용하는 클래스로 JavaScript 없는 정적 마크업도 작성할 수 있습니다.

## 예제

:::example {id="smart-components/file-preview/overview" label="목록의 파일" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_console=true log_open=false}
:::

## 마크업

행에 파일 이름과 크기를 지정하세요.

```html
<sf-file-preview file-name="분기 보고서.pdf" file-size="1,2 MB"></sf-file-preview>
```

`file-name`은 표시할 파일 이름이고 `file-size`는 ‘1.2MB’처럼 미리 작성한 크기 텍스트입니다. 이 경우 컴포넌트가 크기를 계산하지 않습니다. `href`은 다운로드 주소입니다. 왼쪽에는 `icon`의 아이콘(기본값 `description`) 또는 썸네일을 표시합니다.

## 변형

### 썸네일

`kind`, `mime-type`, `image-url` • [참조 문서](#속성)

`kind`로 행 왼쪽에 표시할 내용을 선택합니다.

- `auto`는 `mime-type`가 `image/`으로 시작하거나 주소(`image-url`, `href`, 파일 이름 순)가 이미지 확장자로 끝나면 썸네일을, 그 밖에는 아이콘을 표시합니다.
- `image`는 항상 `image-url`의 썸네일을 표시하고 없으면 `href`을 사용합니다.
- `icon`은 항상 아이콘을 표시합니다.

`data:` 또는 저장소 주소처럼 확장자가 없으면 `kind="image"`를 명시하세요.

:::example {id="smart-components/file-preview/thumbnail" label="썸네일"}
:::

### 표면

`surface` • [참조 문서](#속성)

`surface`은 행에 배경을 채웁니다. 목록 밖에 단독으로 표시하는 파일에 사용합니다.

:::example {id="smart-components/file-preview/surface" label="표면"}
:::

### 액션

`download-action`, `remove-action`, `actions` • [참조 문서](#속성)

`download-action="false"`과 `remove-action="false"`는 버튼 하나를, `actions="false"`은 둘 다 숨깁니다.

:::example {id="smart-components/file-preview/actions" label="액션"}
:::

### 작은 보기

`compact` • [참조 문서](#속성)

`compact`는 목록 한 줄 높이의 앞쪽 표시만 남깁니다. 표 셀에서 타일 안에 이미지 또는 파일 확장자를 표시할 때 사용합니다.

:::example {id="smart-components/file-preview/compact" label="작은 보기"}
:::

## 상태

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 버튼을 비활성화합니다.

:::example {id="smart-components/file-preview/state-disabled" label="사용할 수 없는 파일"}
:::

## 동작

### 다운로드와 삭제

버튼을 누르면 취소 가능하며 버블링되는 `sf-file-preview-download` 또는 `sf-file-preview-detach` 이벤트를 보냅니다. `event.detail`에는 다음 값이 들어 있습니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `action` | `download` 또는 `remove` |
| `value` | 파일 데이터: `fileName`, `fileSize`, `icon`, `href`, `type`, `mimeType`, `imageUrl`, `target` |

다운로드 이벤트가 취소되지 않았고 `href`이 있으면 컴포넌트가 해당 주소로 이동합니다. 기본값 `download`에서는 브라우저가 `file-name`의 이름으로 파일을 저장합니다. `download="false"`이면 `target`에서 지정한 창(기본값 `_blank`)에 엽니다. 삭제는 요청만 전달하므로 앱이 삭제를 확인한 뒤 행을 제거합니다.

```js
const file = document.querySelector('sf-file-preview');
file.onRemove(async (event) => {
  if (await api.deleteAttachment(event.detail.value.href)) file.remove();
});
file.onDownload((event) => {
  event.preventDefault();
  api.downloadAttachment(event.detail.value);
});
```

예제의 모의 서버가 0.5초 뒤 삭제를 확인하면 행이 사라집니다. 다운로드는 페이지가 이벤트를 받아 파일 이름을 알려 줍니다.

:::example {id="smart-components/file-preview/remove" label="서버 응답 후 삭제" preview=sandbox log="sf-file-preview-download sf-file-preview-detach" log_open=true}
:::

### 파일 데이터

`getValue()`은 `event.detail.value`과 같은 파일 데이터를 반환합니다.

## 접근성

- 버튼이 있는 동안 행은 파일 이름을 접근성 이름으로 사용하는 그룹(`role="group"`)입니다. `aria-label`로 이 이름을 바꿀 수 있습니다.
- 기본 버튼 이름은 러시아어 페이지에서는 러시아어 ‘파일 다운로드’와 ‘파일 삭제’이며 나머지 페이지에서는 ‘Download file’과 ‘Remove file’입니다. 파일이 여러 개이면 같은 이름이 반복되므로 예제처럼 `download-label`과 `remove-label`에 파일 이름을 포함하세요.
- 아이콘과 썸네일은 장식입니다. 표시된 텍스트가 파일 이름을 전달합니다.
- 행을 제거하면 삭제 버튼의 포커스도 사라집니다. 인접 파일이나 파일 선택 필드로 포커스를 옮기세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `file-name` | 문자열 | `File` | — | 행 제목과 접근성 이름, 다운로드할 파일 이름으로 사용하는 값입니다. |
| `file-size` | 문자열 | 비어 있음 | — | 바이트 수(예: 2457600)를 전달하면 Core 크기 포매터가 페이지 언어와 단위에 맞춰 ‘2.3MB’처럼 표시하고 스크린 리더는 ‘2.3메가바이트’처럼 단위 전체를 읽습니다. 앱이 미리 작성한 ‘12 KB’ 같은 문자열은 그대로 표시합니다. |
| `file-date` | 문자열 | 비어 있음 | — | 페이지에서 알고 있는 파일 날짜입니다. ISO 8601, 2026-11-12 또는 타임스탬프를 전달하세요. 유형과 크기 다음에 페이지 언어로 ‘11월 12일’처럼 표시하며 올해가 아니면 연도도 포함합니다(C149 (7)). 비어 있으면 표시하지 않습니다. |
| `icon` | 문자열 | `description` | — | 이미지가 없을 때 프레임에 표시할 Material Symbols 이름입니다. 생략하면 mime-type 또는 파일 확장자로 PDF, 스프레드시트, 프레젠테이션, 압축 파일 등의 아이콘을 고르고, 모두 알 수 없으면 description을 사용합니다. |
| `href` | 문자열 | 비어 있음 | — | 파일 주소입니다. 이름이 링크가 되며 같은 탭에서 다운로드하거나 download가 꺼져 있으면 target에서 엽니다. 다운로드 작업도 이 주소를 사용합니다. 비어 있으면 이름은 일반 텍스트이고 다운로드 작업은 아무 동작도 하지 않습니다. |
| `kind` | 문자열 | `auto` | `auto`, `icon`, `image` | 미리보기에 아이콘, 이미지 자체, 파일에 맞춰 자동으로 선택한 모양 중 무엇을 표시할지 정합니다. |
| `mime-type` | 문자열 | 비어 있음 | — | 파일의 MIME 유형입니다. kind='auto'에서 이미지를 다른 파일과 구분하는 데 사용합니다. |
| `image-url` | 문자열 | 비어 있음 | — | 파일 유형에 관계없이 표시할 미리보기 이미지입니다(C149 (4)). 서버가 만든 사진 썸네일, PDF 첫 페이지, 동영상 프레임 등을 전달합니다. 컴포넌트는 PDF를 직접 그리지 않습니다. 이미지 파일이 아니면 썸네일 위에 유형 표시를 겹치고 동영상에는 재생 표시와 길이를 추가합니다. 비워 두면 이미지 파일은 자체 `href`을 표시합니다. |
| `duration` | 문자열 | 비어 있음 | — | 동영상 길이입니다. 초 단위 숫자 84는 이미지 모서리의 재생 표시 옆에 1:24로 표시합니다. 문자열은 그대로 표시합니다(C149 (4)). |
| `surface` | 예/아니요 | 아니요 | — | 배경이 있는 독립 블록으로 행을 표시합니다. 프레임을 포함한 높이는 크기 3 컨트롤과 같습니다(데스크톱 56px, 휴대전화 52px). |
| `appearance` | 문자열 | `row` | `row`, `chip`, `tile` | 보기 유형입니다(C149 (1)). `view`은 표준에서 다른 용도로 사용하므로 sf-confirm의 `inline \| card \| window`처럼 `appearance` 축에서 유형을 지정합니다. `row`은 48px 미리보기, 두 줄 이름, 아래에 유형·크기·날짜, 끝에 작업을 표시합니다. 레코드와 목록에 적합합니다. `chip`는 메시지 첨부 파일용으로 높이 48px, 최대 너비 `--sf-f8`(288px), 32px 미리보기, 한 줄 이름, 유형·크기, 닫기 버튼만 표시합니다. `tile`은 미디어 라이브러리 타일로 위에는 4:3 이미지, 아래에는 한 줄 이름, 상세 정보와 버튼을 둡니다. `compact`는 표 셀용 타일입니다. |
| `download` | 예/아니요 | 예 | — | 기본값 true에서는 다운로드 작업이 같은 탭에서 file-name의 이름으로 파일을 저장합니다. false이면 target에 파일을 열고 target이 없으면 같은 탭에 엽니다. |
| `target` | 문자열 | 비어 있음 | — | download가 꺼졌을 때 파일을 여는 곳이자 파일 이름 링크의 대상입니다. 비어 있으면 기본적으로 같은 탭을 사용합니다. _blank는 새 탭을 열고 작업에 새 탭 아이콘을 표시합니다. |
| `actions` | 예/아니요 | 예 | — | 행 끝에 작업 버튼을 표시합니다. 다운로드와 삭제는 각각 download-action 및 remove-action 설정을 따릅니다. |
| `download-action` | 예/아니요 | 예 | — | 작업 목록에 다운로드를 표시합니다. |
| `remove-action` | 예/아니요 | 예 | — | 삭제 작업은 `detach` 이벤트로 페이지에 파일 연결 해제를 요청합니다. ‘×’ 버튼(‘&lt;이름&gt; 제거’)은 초안이나 폼 필드에서 즉시 제거하고 페이지가 알림에서 ‘실행 취소’를 제공합니다(C25). `stored`을 지정한 휴지통 버튼(‘&lt;이름&gt; 삭제’)은 먼저 확인합니다(C149 (8)). |
| `stored` | 예/아니요 | 아니요 | — | 저장된 미디어 파일에서는 휴지통 버튼 ‘&lt;이름&gt; 삭제’를 누르면 행 안에서 ‘&lt;이름&gt;을 삭제할까요?’라고 확인합니다(sf-confirm, 위험 작업). 승인 후에만 페이지에 파일 삭제를 요청합니다(`action` `delete`이 있는 `detach`). 이 설정이 없으면 ‘×’ 버튼 ‘&lt;이름&gt; 제거’가 즉시 동작합니다(C149 (8), C25). |
| `disabled` | 예/아니요 | 아니요 | — | 행이 비활성 상태로 보이며 작업에 반응하지 않습니다. |
| `state` | 문자열 | `ready` | `ready`, `uploading`, `error` | Core 업로드 행의 파일 상태입니다(C81). `ready`은 사용 가능한 파일로 이름은 링크, 아래에는 크기, 끝에는 다운로드와 삭제를 표시합니다. `uploading`는 이름을 텍스트로 표시하고 아래에는 끝에 백분율이 있는 진행 막대를 둡니다(`value`, 값이 없으면 대기 애니메이션). `aria-busy`이며 삭제는 남아 호스트가 업로드를 취소할 수 있고 다운로드는 숨깁니다. `error`는 텍스트 이름 아래에 ‘업로드 실패’와 `error-text`을 오류색으로 표시합니다. 행 끝에 인접 버튼과 같은 크기의 ‘다시 시도’(`retry` 이벤트)와 삭제가 있습니다. g2 컨테이너 단계보다 좁으면 접근성 이름 ‘&lt;이름&gt; 다시 시도’와 도움말 ‘다시 시도’를 가진 아이콘만 표시합니다(C260). |
| `value` | 숫자 | — | 0~100 | 업로드 중에 전송한 비율입니다. 0~100으로 제한하고 진행 막대와 백분율로 표시합니다. 값이 없으면 비율 없이 막대 애니메이션만 표시합니다. |
| `error-text` | 문자열 | 비어 있음 | — | 오류 상태(state error)에서 ‘업로드 실패:’ 뒤에 표시할 원인입니다. |
| `download-label` | 문자열 | — | — | 비어 있으면 페이지 언어로 파일 이름이 포함된 문구를 사용합니다(예: ‘보고서.pdf 다운로드’). |
| `remove-label` | 문자열 | — | — | 비어 있으면 페이지 언어로 ‘보고서.pdf 제거’를, 저장된 파일에서는 ‘보고서.pdf 삭제’를 사용합니다(C51, C149 (8)). |
| `compact` | 예/아니요 | 아니요 | — | 목록 한 줄 높이의 앞쪽 표시만 남깁니다. 표 셀에 타일로 이미지 또는 확장자를 표시할 때 사용합니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 비어 있으면 페이지 언어의 텍스트를 사용합니다(영어는 ‘File’). |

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
| `getValue()` | 객체 | 현재 파일 ID와 표시값을 반환합니다. |
| `setOpen()` | 객체 | 값에 관계없이 작업은 계속 표시됩니다. |
| `toggleOpen()` | 객체 | 값에 관계없이 작업은 계속 표시됩니다. |
| `onDownload()` | 객체 | 다운로드 이벤트 핸들러를 등록합니다. |
| `onRemove()` | 객체 | 삭제 이벤트 핸들러를 등록합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-file-preview-download` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-detach` | `{ id: string, action: string, value: object }` | — |
| `sf-file-preview-retry` | `{ id: string, action: string, value: object }` | 업로드에 실패한 행에서 ‘다시 시도’를 눌렀습니다. 앱이 파일을 다시 전송하고 state를 설정합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-file-preview>`, 계약 `smart.file-preview` 버전 `1.5.6` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 그룹으로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `Enter`, `스페이스`를 사용합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-preview` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-preview` |

## 함께 보기

- [파일 미리보기](/ko/components/content/file-preview/)은 같은 행을 클래스로 구현합니다.
- [파일 업로드](/ko/smart/forms/file-upload/)은 파일 선택과 업로드에 사용합니다.
