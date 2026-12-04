---
title: "파일 다운로드"
description: "다운로드할 파일의 이름과 크기를 표시하고 사용자가 눌렀음을 알립니다."
---

# 파일 다운로드

:badge[sf-file-download]{variant=outline scheme=on-surface size=1/2} :badge[1.6.3]{variant=outline scheme=on-surface size=1/2}

파일 다운로드는 다운로드 아이콘, 파일 이름, 유형, 크기를 표시합니다. 주소가 있으면 일반 파일 링크가 되고 없으면 클릭할 때 앱이 파일을 준비하는 버튼이 됩니다.

JavaScript가 필요 없는 정적 마크업에서는 클래스 기반 [파일 다운로드](/ko/components/actions/download-file/)을 사용하세요.

## 예제

‘견적서.csv’ 또는 ‘표지.svg’를 누르면 브라우저가 파일을 다운로드합니다. ‘정산 확인서.csv’는 클릭한 뒤 앱이 생성해 준비되면 브라우저에 전달합니다. 예제 아래 로그에서 이벤트를 확인하세요.

:::example {id="smart-components/download-file/overview" label="첨부 파일" preview=sandbox log_console=true log_open=false}
:::

준비된 파일은 주소, 이름, 크기가 있는 링크로 표시합니다.

```html
<sf-file-download href="/files/smeta.csv"
  file-name="견적서.csv" file-type="CSV" file-size="112 B"></sf-file-download>
```

## 사용 시점

- **파일이 이미 서버에 있으면** `href`를 지정하세요. 브라우저가 링크에서 직접 다운로드합니다.
- **앱에서 파일을 생성한다면** `href`를 생략하세요. 누를 때 파일 요청 이벤트가 발생합니다. [앱이 파일을 준비하는 경우](#앱이-파일을-준비하는-경우)를 참고하세요.

## 다른 컴포넌트를 사용할 때

- **파일이 없는 작업**에는 일반 [버튼](/ko/smart/actions/buttons/)를 사용하세요.
- **다운로드 외에도 파일 표시, 썸네일, 삭제, 교체가 필요하면** [파일 미리보기](/ko/smart/content/file-preview/)를 사용하세요.
- **사용자가 파일을 선택해 올릴 때는** [파일 업로드](/ko/smart/forms/file-upload/)를 사용하세요.

## 자주 하는 작업

### 파일 링크

`href`, `target` • [참조 문서](#속성)

파일 링크는 같은 탭에서 `file-name`에 지정한 이름으로 다운로드합니다. `target="_blank"`를 지정하면 새 탭에서 파일을 열어 미리 봅니다. 새 탭 아이콘이 붙고 스크린 리더가 ‘새 탭에서 열림’을 안내합니다.

:::example {id="smart-components/download-file/link" label="링크" preview=sandbox}
:::

`file-name`는 화면에 표시할 파일 이름이며 항상 지정하세요. `file-type`는 ‘PDF’, ‘XLSX’ 같은 형식으로 크기 앞에 표시합니다(예: ‘PDF · 2.4MB’). `file-size`에는 ‘2.4MB’처럼 읽을 수 있는 크기만 적습니다. 크기가 없으면 컴포넌트가 파일 주소에 한 번 조회합니다. 크기를 알고 있다면 직접 지정해 요청을 줄이세요.

### 앱이 파일을 준비하는 경우

`sf-file-download-request`, `state` • [참조 문서](#이벤트)

`href`가 없으면 클릭 시 이벤트를 보내고 앱에서 보고서, 내보내기 파일 또는 압축 파일을 생성합니다. 이때 `state="preparing"`를 지정하면 아이콘이 스피너로 바뀌고 ‘파일 준비 중…’이 표시되며 반복 클릭을 무시합니다. 준비가 끝나면 `file-size`에 크기, `href`에 주소를 지정하고 `state="ready"`로 되돌립니다. 사용자가 요청한 파일은 한 번 다운로드됩니다.

:::example {id="smart-components/download-file/prepare" label="내보내기" preview=sandbox log_console=true log_open=false}
:::

```js
file.addEventListener('sf-file-download-request', async (event) => {
  if (file.getAttribute('href')) return;
  event.preventDefault();
  file.setAttribute('state', 'preparing');
  try {
    const {url, size} = await buildReport();
    file.setAttribute('file-size', size);
    file.setAttribute('href', url);
    file.setAttribute('state', 'ready');
  } catch {
    file.setAttribute('state', 'error');
  }
});
```

| `detail` 필드 | 콘텐츠 |
|:---|:---|
| `href` | 파일 주소. 주소 없는 버튼에서는 빈 문자열 |
| `fileName` | 파일 이름 |

#### 준비 시간이 긴 경우

`value`, `cancelable`, `sf-file-download-cancel` • [참조 문서](#속성)

파일 준비에 시간이 걸리면 `value`에 0~100의 완료 비율을 지정하세요. 아이콘 대신 링이 표시되고 옆에 ‘준비 중… 45%’가 표시됩니다. `value`가 없으면 스피너와 ‘파일 준비 중…’이 표시됩니다.

`cancelable`를 설정하면 준비하는 동안 행 옆에 ‘취소’가 표시됩니다. 누르면 `sf-file-download-cancel` 이벤트를 보내고 앱이 작업을 중단하며 행은 다시 준비 상태가 됩니다. 앱이 이벤트의 기본 동작을 취소하면 직접 `state="ready"`로 되돌립니다.

:::example {id="smart-components/download-file/progress" label="준비 시간이 긴 경우" preview=sandbox log_console=true log_open=false}
:::

## 외형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

주변 텍스트와 버튼에 크기를 맞출 수 있습니다. 넓은 화면에서 같은 단계 버튼과 높이가 같으며 순서대로 28, 32, 40, 48, 56px입니다. 예제에서는 각 파일 옆에 같은 단계의 아이콘 버튼을 배치했습니다.

:::example {id="smart-components/download-file/sizes" label="크기" preview=inline}
:::

### 전체 너비

`full-width` • [참조 문서](#속성)

속성을 생략하면 행이 텍스트 너비를 차지하되 컨테이너보다 넓어지지 않습니다. `full-width`는 컨테이너 전체 너비로 확장해 첨부파일 행들을 폭이 같은 열로 정렬합니다.

:::example {id="smart-components/download-file/full-width" label="전체 너비" preview=sandbox}
:::

### 파일 유형

`file-type` • [참조 문서](#속성)

크기 앞의 유형을 통해 어떤 파일인지 알 수 있습니다. 다운로드 아이콘의 위치는 유지됩니다.

:::example {id="smart-components/download-file/icons" label="파일 유형" preview=inline}
:::

## 상태

### 준비 및 오류

`state`, `error-text` • 기본값 `state="ready"` • [참조 문서](#속성)

앱에서 파일을 생성하는 동안 준비 상태를 표시합니다. 생성에 실패하면 ‘파일을 준비하지 못했습니다’와 ‘다시 시도’가 나타납니다. 버튼을 누르면 `sf-file-download-retry`가 발생하고 앱은 파일을 다시 준비합니다. `error-text`로 원인과 후속 조치를 추가하세요.

:::example {id="smart-components/download-file/states" label="상태" preview=sandbox log_console=true log_open=false}
:::

### 비활성

`disabled` • [참조 문서](#속성)

비활성 파일은 `href`가 있어도 주소 없는 버튼으로 표시되며 이벤트를 보내지 않습니다.

:::example {id="smart-components/download-file/state-disabled" label="비활성"}
:::

## 접근성

링크 또는 버튼 이름은 파일 이름과 크기로 구성됩니다. `aria-label`가 이를 완전히 대체하므로 ‘분기 보고서 다운로드, PDF, 2.4MB’처럼 파일 이름도 포함하세요.

링크와 버튼은 각각 Tab으로 한 번 접근합니다. 링크는 Enter, 버튼은 Enter 또는 스페이스로 실행합니다. 아이콘은 스크린 리더에서 숨깁니다.

`target="_blank"`가 있는 링크는 새 탭에서 열린다고 스크린 리더에 알립니다. 준비 상태는 `aria-busy`로, 오류는 파일 아래 메시지로 표시하며 클릭 자체는 알리지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 크기입니다. 숫자가 클수록 커집니다. |
| `full-width` | 예/아니요 | 아니요 | — | 행을 컨테이너 전체 너비로 표시합니다. 생략하면 sf-button의 full-width와 마찬가지로 행은 텍스트 너비를 따르며 컨테이너 너비를 넘지 않습니다. |
| `file-name` | 문자열 | 비어 있음 | — | 표시하고 저장할 파일 이름입니다. 비워 두면 주소의 마지막 부분을, 그것도 없으면 페이지 언어의 ‘파일’을 사용합니다. |
| `file-size` | 문자열 | 비어 있음 | — | 페이지에서 사용하는 단위의 파일 크기입니다(예: ‘2.4MB’). 스크린 리더는 ‘2.4메가바이트’처럼 단위까지 읽습니다. 비워 두고 href가 같은 출처의 서버를 가리키면 HEAD 요청 한 번으로 크기를 조회해 페이지 언어로 표시합니다. 다른 출처, data:, blob: 주소에는 조회하지 않으므로 직접 지정하세요. |
| `file-type` | 문자열 | 비어 있음 | — | PDF, XLSX 같은 파일 유형으로 크기 앞에 표시됩니다(예: ‘PDF · 2.4MB’). file-size에 유형을 넣지 마세요. |
| `href` | 문자열 | 비어 있음 | — | 파일 주소입니다. |
| `download` | 예/아니요 | 아니요 | — | 호환성을 위해 남은 속성입니다. 설정 여부와 관계없이 파일 링크는 같은 탭에서 다운로드합니다. 새 탭은 target=_blank로만 엽니다. |
| `disabled` | 예/아니요 | 아니요 | — | 버튼이 비활성화되고 링크도 작동하지 않습니다. |
| `state` | 문자열 | `ready` | `ready`, `preparing`, `error` | ready는 파일을 받을 수 있는 상태입니다. preparing에서는 앱이 준비 중이며 아이콘 자리에 스피너(value가 있으면 링), ‘파일 준비 중…’ 또는 ‘준비 중… 45%’, aria-busy가 표시됩니다. 클릭을 무시하며 취소할 수 있는 동안 ‘취소’ 버튼을 표시하고 시작을 알립니다. 앱이 href와 함께 ready를 다시 설정하면 요청 후 10초 이내이고 페이지가 보이는 경우 자동 다운로드합니다. 그 밖에는 다운로드할 준비가 되었음을 알리고 ‘다운로드’를 제공합니다. 완료도 알립니다. error 상태에서는 오류 아이콘, 텍스트, ‘다시 시도’를 한 그리드에 놓습니다. 이름은 최대 두 줄이고 아이콘은 첫 줄에 맞춥니다. 전체 이름은 툴팁과 스크린 리더로 확인할 수 있습니다. 프레임 안의 이름 아래에 ‘파일을 만들지 못했습니다’와 한 단계 작은 error-text를 표시합니다. ‘다시 시도’는 첫 줄 끝에 놓지만 열 너비가 360px 미만이거나 이름을 표시할 공간이 16자 미만이면 본문 아래로 이동합니다. 거기에도 레이블이 들어가지 않으면 아이콘만 표시하고 aria-label과 툴팁에 이름을 제공합니다. 오류는 즉시 알립니다. |
| `error-text` | 문자열 | 비어 있음 | — | 파일을 생성하지 못한 이유와 다음 동작을 설명합니다. 오류 행의 프레임 안 마지막 줄에 이름보다 한 단계 작게 표시됩니다(예: ‘서버가 응답하지 않았습니다. 파일을 다시 생성합니다.’). |
| `target` | 문자열 | 비어 있음 | — | 링크를 열 위치입니다. 기본값인 빈 값은 같은 탭에서 다운로드합니다. _blank는 새 탭에서 파일을 미리 보며 링크에 새 탭 아이콘이 표시되고 스크린 리더가 ‘새 탭에서 열림’을 알립니다. |
| `value` | 숫자 | — | 0~100 | 준비 중에 0~100 범위의 백분율을 전달하면 아이콘 대신 링과 ‘준비 중… 45%’가 표시됩니다. 없으면 스피너와 ‘파일 준비 중…’이 표시됩니다. |
| `cancelable` | 예/아니요 | 아니요 | — | 준비 중인 행 옆에 ‘취소’가 나타납니다. 누르면 취소 가능한 cancel을 보내고 핸들러가 기본 동작을 취소하지 않으면 행이 준비 상태로 돌아갑니다. sf-progress-run의 취소와 같습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 스크린 리더가 파일 이름과 크기 대신 읽을 링크 또는 버튼 이름입니다. 파일 이름을 포함하세요. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-file-download-request` | `{ href: string, fileName: string, download: boolean }` | 사용자가 파일을 눌러 다운로드를 요청했습니다(sf-file-download-request). 취소 가능한 이벤트입니다. 페이지가 이를 취소하면 직접 다운로드를 처리합니다. 준비 중에는 state=preparing을 설정하고 진행에 따라 value를 갱신한 뒤 href와 함께 ready 또는 error를 설정합니다. 이전 이름 sf-file-download-download는 2027-01-01까지 지원합니다. |
| `sf-file-download-retry` | `{ href: string, fileName: string }` | 파일 준비에 실패한 행에서 사용자가 ‘다시 시도’를 눌렀습니다. 앱이 다시 파일을 생성하고 상태를 설정합니다. 준비되면 처음 클릭한 경우와 같이 다운로드합니다. |
| `sf-file-download-cancel` | `{ href: string, fileName: string }` | 준비 중인 파일 옆에서 사용자가 ‘취소’를 눌렀습니다. 앱은 작업을 중단합니다. 이벤트의 기본 동작을 취소하지 않으면 행이 즉시 준비 상태가 되며 취소했다면 앱이 직접 ready를 설정합니다. 두 경우 모두 취소 사실을 알립니다. |

### 변수

공개 변수의 이름은 고정되어 있으며 값은 요소 자체나 상위 요소에 설정합니다.

| 변수 | 지정하는 내용 |
|:---|:---|
| `--sf-file-download-background-color` | 기본 배경색입니다. 포인터를 올리거나 누르거나 비활성화한 상태에는 별도 값이 있습니다. |
| `--sf-file-download-border-color` | 기본 테두리 색상입니다. |
| `--sf-file-download-radius` | 모서리 반경입니다. |
| `--sf-file-download-padding` | 안쪽 여백입니다. |
| `--sf-file-download-gap` | 아이콘, 이름, 크기 사이 간격입니다. |
| `--sf-file-download-icon-size` | 아이콘 크기입니다. |
| `--sf-file-download-icon-color` | 아이콘 색상입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-file-download>`, 계약 `smart.file-download` 버전 `1.6.3` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 링크로 읽습니다. 레이블 또는 `aria-label`를 권장하며 키보드 조작은 `Tab`, `Enter`, `스페이스`입니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-download` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-download` |

## 함께 보기

- [버튼](/ko/smart/actions/buttons/) — 파일 없는 작업.
- [클래스 기반 파일 다운로드](/ko/components/actions/download-file/) — 정적 마크업으로 구현한 같은 요소.
