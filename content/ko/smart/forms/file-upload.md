---
title: "파일 업로드"
description: "파일을 선택하거나 끌어 놓고 목록에서 전송 진행률과 오류를 확인할 수 있습니다."
---

# 파일 업로드

:badge[sf-file-upload]{variant=outline scheme=on-surface size=1/2} :badge[1.6.5]{variant=outline scheme=on-surface size=1/2}

시스템 선택 창이나 드래그 앤 드롭으로 파일을 추가하면 목록에 진행률과 전송 상태가 나타납니다. 파일 전송과 검증은 애플리케이션이 담당합니다.

클래스 기반 버전은 [파일 업로드](/ko/components/forms/file-upload/)입니다. `<sf-file-upload>`는 속성으로 해당 마크업을 구성합니다.

## 예제

:::example {id="smart-components/file-upload/overview" label="결과" preview=sandbox log="change sf-file-upload-attach sf-file-upload-attached sf-file-upload-detach sf-file-upload-rejected sf-file-upload-retry sf-file-upload-completed sf-file-upload-failed sf-file-upload-cancelled sf-file-upload-finished" log_console=true log_open=false}
:::

## 마크업

영역에 작업을 나타내는 접근 가능한 이름을 지정하세요.

```html
<sf-file-upload aria-label="문서 선택"></sf-file-upload>
```

안내 문구 자체는 영역 이름이 되지 않으므로 `aria-label`를 항상 지정하세요. 텍스트 속성을 생략하면 페이지 언어로 기본 안내를 표시합니다.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`으로 크기 단계 `1/2`, `1`, `2`를 선택합니다. 드롭 영역과 파일 행이 함께 바뀝니다.

:::example {id="components/file-upload/smart-sizes" label="크기 1/2, 1 및 2"}
:::

### 업로드 영역 구성

`link-text`, `text`, `supporting-text` • [참조 문서](#속성)

`link-text`은 영역 안의 링크 문구(‘파일 선택’), `text`는 같은 줄에서 링크 **뒤**에 붙는 문구(‘또는 여기로 끌어 놓으세요’)입니다. `text`은 안내 전체가 아니며 `link-text`를 대체하지 않습니다. 전체 문장을 넣으면 기존 링크 문구 옆에 표시됩니다. `supporting-text`는 아래 설명입니다. 생략하면 `formats`를 표시하고 `formats`도 없으면 `accept`에서 목록을 만듭니다. 둘 다 없으면 허용 형식을 추측하지 않고 해당 행을 생략합니다. `icon`로 영역 아이콘을 바꿉니다. 기본 아이콘은 `upload_file`입니다.

:::example {id="smart-components/file-upload/composition" label="업로드 영역 구성"}
:::

### 단일 파일 및 여러 파일

`accept`, `multiple` • [참조 문서](#속성)

`accept`은 시스템 선택 창과 드롭에서 허용할 파일 유형을 지정합니다. 거부된 파일은 `sf-file-upload-rejected`로 알립니다. 크기와 내용은 앱과 서버에서도 검증하세요. `multiple`이면 기존 목록에 추가하면서 중복은 건너뜁니다. 단일 파일 모드에서는 수락한 새 파일이 이전 파일을 대체합니다.

:::example {id="components/file-upload/smart-selection" label="PDF 및 Word"}
:::

### 제약 사항

`max-files`, `max-size`, `max-total-size`, `required` • [참조 문서](#속성)

`max-files`은 최대 파일 수, `max-size`는 단일 파일 최대 크기, `max-total-size`은 전체 최대 크기입니다. 크기는 바이트 단위이고 `0`는 제한 없음입니다. 조건을 어긴 파일은 추가하지 않고 아래에 이유를 표시합니다. `required`이면 파일 없이 제출할 수 없습니다. ‘파일을 추가하세요’ 또는 `multiple`일 때 ‘파일을 하나 이상 추가하세요’가 나타납니다. 제한은 미리 안내하세요.

:::example {id="smart-components/file-upload/limits" label="최대 3개의 파일까지 5 MB" log="sf-file-upload-rejected" log_open=false}
:::

### 스타일

`root-class`로 SIMAI Framework의 표면, 여백, 모서리 반경 유틸리티를 적용할 수 있습니다.

:::example {id="components/file-upload/smart-customization" label="스타일"}
:::

## 상태

앱이 `setItems()`를 통해 각 목록 항목의 `state`에 파일 상태를 지정합니다.

### 전송 중

`state: 'process'`는 진행 막대를 표시합니다. 0~100 범위의 `progress`는 전달한 대로 표시합니다.

:::example {id="smart-components/file-upload/state-process" label="전송 파일"}
:::

### 전송 완료

`state: 'done'`은 완료 표시를 보여 줍니다.

:::example {id="smart-components/file-upload/state-done" label="전송한 파일"}
:::

### 오류

`state: 'error'`은 `errorMessage`의 실패 원인을 ‘업로드 실패: …’처럼 오류색으로 한 줄에 표시합니다. 재시도 버튼의 접근 가능한 이름에는 파일 이름이 포함됩니다.

:::example {id="smart-components/file-upload/state-error" label="파일 전송 오류 파일"}
:::

### 비활성

`disabled` • [참조 문서](#속성)

`disabled`은 선택과 드롭을 막고 `Tab` 순서에서 영역을 제거하며 행 버튼도 비활성화합니다. 목록은 유지됩니다.

:::example {id="components/file-upload/smart-disabled" label="비활성 영역"}
:::

## 동작

### 파일 전송 및 상태

사용자가 파일을 선택하면 `sf-file-upload-attach` 이벤트가 `event.detail.files`(항목 배열)와 `event.detail.source`을 전달합니다. `input`는 시스템 창, `drop`는 드롭입니다. 각 항목의 `file`은 선택한 `File` 객체, `name`와 `fileSize`는 행에 표시할 문구입니다. `progress`은 0~100이며 `state`은 `process`, `done` 또는 `error`입니다. `getItems()`는 현재 목록을 반환합니다. 네이티브 `change`는 시스템 창에서만 버블링하므로 두 경로를 모두 처리하려면 `sf-file-upload-attach`을 구독하세요.

앱은 `setItems()`로 전송 상태를 표시합니다. 실패하면 `state: 'error'`와 `errorMessage`의 이유를 지정합니다. `done`로 바뀌면 `sf-file-upload-completed`, `error`로 바뀌면 `sf-file-upload-failed`, 모든 파일이 `done`이면 `sf-file-upload-finished`가 발생합니다. 이전 목록과 차이를 비교하므로 기존 객체를 수정하는 대신 `setItems()`에 새 객체를 넘기세요.

:::example {id="components/file-upload/smart-states" label="세 개의 파일이 전송에 있습니다."}
:::

### 항목

항목은 일반 객체입니다. `getItems()`로 읽고 `setItems()`로 설정하며, 각 이벤트는 `event.detail.item`의 항목과 `index`, 전체 목록 `items`을 제공합니다. 사용자가 선택한 경우 컴포넌트가 항목을 구성하고 각각에 `File` 객체를 보관합니다.

| 열쇠 | 값 |
|:---|:---|
| `id` | `setItems()`을 여러 번 호출해도 유지되는 식별자입니다. 상태 변화를 이 값으로 추적해 `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-finished`를 보냅니다. 선택 파일은 `<이름>-<크기>-<lastModified>`를 사용합니다. `id`이 없으면 파일 객체 또는 이름과 위치를 사용합니다. |
| `name` 또는 `fileName` | 행에 표시할 파일 이름입니다. 둘 다 없으면 `File`을 표시합니다. |
| `fileSize` 또는 `sizeText` | `File`이나 바이트 단위의 `size`가 없는 경우 표시할 크기 문자열(예: 348KB)입니다. `File` 또는 `size`의 바이트 수는 페이지 언어와 단위에 맞춰 자동 표기합니다. |
| `progress` | 0~100이며 소수는 유지하고 범위를 벗어나면 경곗값에 맞춥니다. `null`은 진행률 미상으로 숫자 없이 막대를 표시합니다. 100을 지정해도 `done`로 바뀌지 않습니다. |
| `state` 또는 `status` | `ready`은 선택 완료·전송 전(막대 없음), `process`는 진행 막대, `done`은 완료 표시, `error`는 원인과 재시도 버튼입니다. 선택하거나 드롭한 파일은 `ready`가 되고 앱 또는 `uploader`가 `process`로 전환합니다. |
| `errorMessage` 또는 `error` | `error`인 파일의 실패 이유입니다. 오류색으로 ‘업로드 실패: …’를 표시합니다. |
| `retryText` | 클래스 기반 행의 재시도 버튼 레이블입니다. 스마트 행에서는 ‘다시 시도’에 파일 이름을 포함합니다. |
| `icon` | 클래스 기반 행의 아이콘입니다. 스마트 행에서는 `sf-file-preview`에서 파일 유형 아이콘을 가져옵니다. |
| `imageUrl` | 이미지 미리 보기, 동영상 프레임, PDF 페이지 등 행의 이미지입니다. 선택한 사진은 지정하지 않아도 미리 보입니다. |
| `stored` | `true`은 저장된 파일을 나타냅니다. 삭제하면 저장된 파일도 지워지므로 파일 이름이 붙은 삭제 버튼이 먼저 확인합니다. |
| `href` | 업로드한 파일의 주소(`done`)입니다. 이름을 링크로 표시하고 다운로드를 제공합니다. |
| `file` | 앱이 전송할 `File` 객체입니다. 컴포넌트는 내용을 읽지 않습니다. |

`setItems()`로 전달하는 각 항목에 `state`과 `progress`를 명시하세요. 앱이 전송 및 서버 검증을 담당하고 `setItems()`를 통해 `progress`와 `state`를 갱신합니다.

### 삭제 및 반복

행의 버튼은 파일을 목록에서 제거하거나 실패한 전송을 재시도합니다. 컴포넌트는 `detail.item`, `detail.index`, `detail.items`를 담은 `sf-file-upload-detach`과 `sf-file-upload-retry`를 보냅니다. 재시도하면 진행률을 초기화해 `process`로 되돌립니다. 요청 자체의 취소·재전송은 앱이 담당합니다. `removeItem({index})` 및 `clear()`로 이벤트 없이 파일을 제거할 수 있습니다.

### 요소 등록 전 구독

로더가 요소를 등록해야 `onFileAdd()` 등 `on…()` 메서드를 호출할 수 있습니다. 등록 전의 `<sf-file-upload>`에서 호출하면 `… is not a function` 오류가 납니다. 다음 두 방법은 등록 시점에 관계없이 사용할 수 있습니다.

```js
// 1. 이벤트: 특별한 방법 없이, 요소에서 자연적으로 나타납니다..
upload.addEventListener('sf-file-upload-attached', (event) => add(event.detail.item));

// 2. 등록이 완료될 때까지 기다린 후, 해당 메서드를 호출합니다..
await customElements.whenDefined('sf-file-upload');
upload.onFileAdd((event) => add(event.detail.item));
```

`sf-file-upload-attached`은 추가한 파일마다, `sf-file-upload-attach`는 한 번의 선택 전체에 한 번 발생합니다. 메서드에 대응하는 이벤트는 `sf-file-upload-attached`, `sf-file-upload-failed`, `sf-file-upload-completed`, `sf-file-upload-detach`, `sf-file-upload-retry`, `sf-file-upload-finished`입니다.

### 파일 전송

폼 제출 시 `name`이 있는 필드는 `FormData`에 같은 이름으로 파일당 한 항목을 넣습니다. 선택 파일은 `File`, 저장된 파일은 ID를 보냅니다. 비활성 필드와 이름 없는 필드는 제외합니다. 선택 직후 업로드하려면 `uploader` 함수를 지정하세요. 예제 서버는 `id` 필드가 있는 JSON을 반환합니다.

```js
const upload = document.querySelector('sf-file-upload');
await customElements.whenDefined('sf-file-upload');
upload.uploader = async (file, {signal}) => {
  const body = new FormData();
  body.append('file', file);
  const response = await fetch('/api/files', {method: 'POST', body, signal});
  if (!response.ok) throw new Error('서버가 파일을 수락하지 못했습니다.');
  const {id} = await response.json();
  return {value: id};
};
```

### 서버 없이 브라우저에서 가져오기

IndexedDB에 파일이 저장되고, 해당 컴포넌트는 선택, 확인, 저장 및 오류 후 재시도를 보여줍니다.

```js
const upload = document.querySelector('sf-file-upload');
const items = new Map(); // id → 요소

upload.addEventListener('sf-file-upload-attached', async (event) => {
  const item = {...event.detail.item};
  items.set(item.id, item);
  await store(item);
});

upload.addEventListener('sf-file-upload-retry', (event) => {
  const item = items.get(event.detail.item.id);
  if (item) store({...item, state: 'process', progress: 0});
});

async function store(item) {
  const next = {...item, state: 'process', progress: 10};
  items.set(item.id, next);
  upload.setItems([...items.values()]); // 선이 움직입니다.
  try {
    if (item.file.size > 5 * 1024 * 1024) throw new Error('파일이 더 많습니다. 5 MB');
    await put(item.id, item.file); // 기록 IndexedDB
    items.set(item.id, {...next, state: 'done', progress: 100});
  } catch (error) {
    items.set(item.id, {...next, state: 'error', errorMessage: error.message});
  }
  upload.setItems([...items.values()]);
}
```

`errorMessage`의 이유를 파일 이름 아래 별도 행에 표시하고 재시도 버튼 이름에 파일 이름을 포함합니다. 사용자는 원인을 확인한 뒤 같은 파일을 다시 보낼 수 있습니다.

문서 프레임에는 IndexedDB가 없어 예제의 `put()`는 파일을 메모리에 보관합니다. 다른 동작은 위 코드와 같습니다. ‘저장 공간 가득 참’을 켜고 파일을 선택한 다음 스위치를 끄고 ‘다시 시도’를 누르세요.

:::example {id="smart-components/file-upload/browser-import" label="서버리스 임포트" preview=sandbox log="sf-file-upload-attached sf-file-upload-retry sf-file-upload-detach" log_open=true}
:::

## 접근성

- 영역은 `Tab`으로 한 번 방문하는 버튼입니다. `Enter` 또는 `Space`으로 시스템 파일 선택 창을 엽니다. 안내 문구는 이름이 되지 않으므로 ‘문서 선택’처럼 동작을 설명하는 `aria-label`를 제공하세요.
- 행의 삭제와 재시도는 고유한 접근 가능한 이름을 가진 버튼입니다. 컴포넌트가 비활성화되면 두 버튼도 비활성화됩니다.
- 마우를 사용하는 것 외에도, 키보드를 통해 시스템 창에서 동일한 선택을 할 수 있습니다.
- 예를 들어 `aria-live` 영역에 전송 완료를 텍스트로 알리세요. 행의 아이콘 변화 자체는 낭독되지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `name` | 문자열 | 비어 있음 | — | 폼 제출 시 사용할 이름입니다. 파일마다 한 항목으로 선택한 File 또는 저장된 ID(value)를 보냅니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input와 같은 필드 크기 단계(`1/3`, `1/2`, `1`, `2`, `3`)입니다. 드롭 영역의 텍스트, 여백과 간격이 단계에 맞게 바뀝니다. 레이블, 도움말, 거부 안내는 한 단계 작습니다. 파일 행은 파일 계열의 세 크기를 유지합니다(`1/3`에는 `1/2`, `3`에는 `2`). |
| `label` | 문자열 | 비어 있음 | — | 영역 위에 표시할 레이블입니다(C153(1)). 일반 필드처럼 본문보다 작은 크기를 사용합니다. 페이지에서 `aria-label`를 지정하지 않으면 영역의 이름이 됩니다. `required`이면 레이블 색의 ‘*’가 붙습니다. 비어 있으면 행을 생략합니다. |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 ‘?’의 설명입니다(sf-help-mark, C133, C153(8)). 레이블과 같은 크기로 배치해 행 높이를 유지합니다. 이름은 ‘자세히: &lt;레이블&gt;’입니다. 설명이나 레이블이 없으면 표시하지 않습니다. |
| `icon` | 문자열 | `upload_file` | — | — |
| `link-text` | 문자열 | — | — | 빈칸 - 웹 페이지의 용어 (영어: ’업로드하려면 클릭’). |
| `text` | 문자열 | — | — | — |
| `formats` | 문자열 | 비어 있음 | — | 작업 아래의 파일 형식 문구입니다. 생략하면 `accept`에서 가져오고 둘 다 없으면 표시하지 않습니다. |
| `supporting-text` | 문자열 | 비어 있음 | — | 보조 문구입니다. 기본값은 formats에서 가져옵니다. |
| `accept` | 문자열 | 비어 있음 | — | — |
| `multiple` | 예/아니요 | 아니요 | — | — |
| `max-size` | 숫자 | `0` | — | 단일 파일의 최대 바이트 수입니다. 0은 제한 없음이며 초과 파일은 추가하지 않고 아래에 이유 size를 표시합니다. |
| `min-size` | 숫자 | `0` | — | 최소 바이트 수입니다. 0은 제한 없음이며 작은 파일의 거부 이유는 min-size입니다. 빈 파일은 항상 empty로 거부합니다. |
| `max-files` | 숫자 | `0` | — | 다중 파일 영역의 최대 수량입니다. 0은 제한 없음이고 초과 이유는 count입니다. 단일 영역에서는 새 파일이 기존 것을 대체합니다. |
| `max-total-size` | 숫자 | `0` | — | 전체 파일의 최대 바이트 수입니다. 0은 제한 없음이며 초과 이유는 total입니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `required` | 예/아니요 | 아니요 | — | 파일이 없으면 제출을 막고 브라우저가 영역을 가리킵니다. value-missing 메시지는 ‘파일을 추가하세요’이며 multiple이면 ‘파일을 하나 이상 추가하세요’입니다. |
| `invalid` | 예/아니요 | 아니요 | — | 드롭 영역의 점선 테두리를 오류색으로 표시합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태일 때 컨트롤 아래에 오류색으로 표시하는 설명입니다. 같은 계열 필드(`sf-input`, `sf-input-choice`)처럼 무엇이 잘못되었는지 기본 컨트롤에 연결해 알려 줍니다. `invalid`가 없으면 표시하지 않습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `items` | 목록 | `[]` | — | 파일 선택이나 드롭 후 상태는 ready(선택 완료, 전송 전)입니다. 앱 또는 업로더가 process로 전환해 progress 0~100을 알리고 done이나 error로 마칩니다. process 항목 하나가 전송 하나입니다. |
| `uploader` | 객체 | `null` | — | 페이지가 제공하는 비동기 업로드 함수 (file, {signal, onProgress, item})입니다. 저장된 결과({value, href} 또는 id)를 반환합니다. 지정하면 컴포넌트가 ready 및 재시도 파일을 전송하고 행을 관리합니다. process에서 onProgress(done, total)의 진행률을, done에서 저장된 값을, error에서 예외 메시지와 원인을 표시합니다. 삭제하면 signal을 통해 전송이 중단됩니다. 함수가 없으면 앱이 items로 행을 갱신하고 retry를 처리합니다. |
| `value` | 목록 | `[]` | — | 폼에서 받는 sf-input-image 형식의 파일입니다. 선택한 파일은 {label, mime, size, file}, 저장된 파일은 {value, label, mime, size, href}입니다. 지정한 저장 파일은 완료 행으로 표시됩니다. 속성은 JSON 배열이나 쉼표로 구분한 주소를 받습니다. |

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
| `removeItem(args: object)` | 객체 | 지정한 인덱스의 항목을 목록에서 제거합니다. 범위 밖이면 변경하지 않습니다. 요소를 반환합니다. |
| `clear()` | 객체 | 목록을 비우고 요소를 반환합니다. |
| `getItems()` | 목록: 객체 | 항목 객체로 구성된 현재 목록입니다. |
| `setItems(items: array)` | 객체 | 목록을 전달한 항목(name, fileSize, state, progress, errorMessage)으로 교체하고 요소를 반환합니다. |
| `setState(state: object)` | 객체 | size, icon, linkText, text, formats, supportingText, accept, multiple, disabled, items를 한꺼번에 적용하고 요소를 반환합니다. |
| `onFileAdd(handler: function, options?: object)` | 객체 | sf-file-upload-attached를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |
| `onFileError(handler: function, options?: object)` | 객체 | sf-file-upload-failed를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |
| `onFileComplete(handler: function, options?: object)` | 객체 | sf-file-upload-completed를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |
| `onFileRemove(handler: function, options?: object)` | 객체 | sf-file-upload-detach를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |
| `onFileRetry(handler: function, options?: object)` | 객체 | sf-file-upload-retry를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |
| `onComplete(handler: function, options?: object)` | 객체 | sf-file-upload-finished를 구독합니다. 핸들러에 이벤트를 전달하고 요소를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ files: array, source: "input" \| "drop" }` | 선택 창이나 드롭으로 파일을 골랐습니다(드롭 시 `detail`에 `files`와 `source: 'drop'` 포함). 폼에서 두 경로를 모두 감지할 수 있습니다. |
| `sf-file-upload-attach` | `{ files: array, source: "input" \| "drop", multiple: boolean }` | 업로드할 파일들이 선택되었습니다. |
| `sf-file-upload-attached` | `{ id: any, item: object, index: number, items: array, source: string, multiple: boolean }` | 파일이 목록에 추가되었습니다. |
| `sf-file-upload-detach` | `{ id: any, item: object, index: number, items: array, action: "remove" \| "delete" }` | 파일이 목록에서 삭제되었습니다. |
| `sf-file-upload-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 거부된 파일마다 이유와 메시지를 제공합니다. 예를 들어 선택 또는 드롭한 파일이 accept에 없거나, 단일 영역에 두 번째 파일을 넣었거나, 목록에 이미 있는 경우입니다. 같은 설명을 영역 아래에 표시합니다. 이전 이름 sf-file-upload:reject도 2026-12-01까지 같은 detail을 보냅니다. |
| `sf-file-upload-retry` | `{ id: any, item: object, index: number, items: array }` | 실패한 파일의 재시도입니다. 행은 다시 처리 중으로 돌아가며 진행률을 알기까지 progress는 null입니다. 업로더가 있으면 재전송하고 없으면 페이지가 처리합니다. 이전 이름 sf-file-upload:retry도 2026-12-01까지 같은 detail을 보냅니다. |
| `sf-file-upload-begun` | `{ id: any, item: object }` | 선택, 드롭 또는 재시도한 항목이 process로 전환되어 업로드가 시작되었습니다. |
| `sf-file-upload-chunk` | `{ id: any, done: number, total: number, item: object }` | 애플리케이션이 기록 진행을 중단 상태로 이동시켰습니다: `{id, done, total}` 총 100개. |
| `sf-file-upload-completed` | `{ id: any, item: object, index: number, items: array }` | 파일이 업로드되었습니다. |
| `sf-file-upload-failed` | `{ id: any, item: object, index: number, items: array, reason: string, message: string }` | 파일이 업로드되지 않았습니다. |
| `sf-file-upload-cancelled` | `{ id: any, item: object }` | 기록이 완료되었지만, 진행 중이었던 상태에서 삭제되었습니다. 또는 앱이 종료되었기 때문에 완료되지 않았습니다. |
| `sf-file-upload-finished` | `{ items: array }` | 모든 파일이 처리되었습니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-file-upload>`, 계약 `smart.file-upload` 버전 `1.6.5` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 버튼으로 읽습니다. 레이블 또는 `aria-label`을 제공하는 것이 좋습니다. 키보드: `Tab`, `Enter`, `스페이스`. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/file-upload` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-file-upload` |

## 함께 보기

- [이미지 필드](/ko/smart/forms/image-field/) — 미리 보기가 있는 이미지 한 장
- [파일 업로드 기능](/ko/components/forms/file-upload/) — 정적 마크업에서 같은 영역 구성
- 레시피: [‘진행률을 표시하는 파일 업로드’](/ko/recipes/progress/file-upload-progress/)
