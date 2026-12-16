---
title: "이미지 필드"
description: "이미지 한 장을 선택합니다. 미리 보기, 파일 이름과 크기를 표시하고 교체, 삭제 및 드래그 앤 드롭을 지원합니다."
---

# 이미지 필드

:badge[sf-input-image]{variant=outline scheme=on-surface size=1/2} :badge[1.10.8]{variant=outline scheme=on-surface size=1/2}

폼에서 로고, 표지, 상품 사진, 직원 사진 등 이미지 한 장을 받습니다. 미리 보기와 파일 이름·크기, ‘교체…’ 및 ‘제거’ 버튼을 표시합니다. 파일을 끌어 놓거나 붙여넣을 수 있습니다. 필드 안에서 자르기 영역과 초점을 지정하고 설명을 작성할 수 있습니다. 여러 파일을 받으려면 [파일 업로드](/ko/smart/forms/file-upload/)를 사용하세요.

## 예제

:::example {id="smart-components/image-field/overview" label="로고와 함께 작은 이미지" preview=sandbox log="change sf-input-image-attach sf-input-image-detach sf-input-image-rejected" log_console=true log_open=false}
:::

## 마크업

최소 마크업에는 `label`와 `name`를 지정하고 기존 이미지가 있으면 `value`도 지정합니다.

```html
<sf-input-image label="로고" name="logo" value="/media/logo.svg"></sf-input-image>
```

- `value`은 `{value, label, mime, size, href}` 형식의 이미지 파일입니다. `value`은 앱 식별자, `label`는 파일 이름이자 미리 보기의 `alt`, `mime`은 유형, `size`은 바이트 수 또는 서식화된 텍스트, `href`은 이미지 URL입니다. 속성에는 같은 객체의 JSON이나 URL을 지정합니다.
- 선택한 파일은 내장 파일 input을 통해 `name` 이름으로 폼과 함께 제출됩니다.
- `accept`은 파일 선택 창에서 제공하는 유형과 드롭으로 허용할 유형을 제한합니다. 기본값은 `image/*`입니다.

## 변형

### 문자 또는 이미지

`layout` • 기본값 `row` • [참조 문서](#속성)

`row`은 미리 보기, 이름, 크기, 버튼을 한 줄에 배치합니다. 폼, 설정, 좁은 패널에 적합합니다. `preview`는 프레임 안에 이미지를 표시하고 바로 아래에 같은 너비의 정보 행을 배치합니다. 표지, 아바타, 로고, 상품 사진에 적합합니다. 버튼은 이미지를 가리지 않습니다.

:::example {id="smart-components/image-field/layout" label="줄과 프레임에 담긴 이미지"}
:::

### 형태와 틀

`shape`, `aspect`, `fit` • [참조 문서](#속성)

`shape="circle"`은 사람 사진용 원형 프레임입니다. 사물에는 정사각형을 사용합니다. `aspect`는 `16/9`, `1/1`, `1.91/1`와 같은 프레임 종횡비를 지정합니다. `fit="cover"`는 프레임을 채우고 `fit="contain"`은 로고나 흰 배경의 상품처럼 이미지 전체가 보이게 합니다. 원본 비율은 유지됩니다.

:::example {id="smart-components/image-field/shape" label="사람에게는 원, 상품에는 사각형"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`으로 폼 필드의 크기 단계 `1/2`, `1` 또는 `2`를 선택합니다.

:::example {id="smart-components/image-field/sizes" label="크기 1/2, 1 및 2"}
:::

## 상태

### 빈 상태

`empty-text` • [참조 문서](#속성)

이미지가 없으면 `empty-text`(기본 문구 ‘선택한 이미지 없음’)과 ‘선택…’ 버튼을 표시합니다.

:::example {id="smart-components/image-field/empty" label="표지판의 빈 공간"}
:::

### 오류

`invalid`, `error-message`, `required` • [참조 문서](#속성)

`invalid`와 `error-message`는 안내 문구 대신 오류를 표시합니다. `required`는 이미지 없이 폼을 제출하지 못하게 합니다.

:::example {id="smart-components/image-field/state-error" label="필수 항목에 오류가 있습니다."}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`는 이미지와 비활성 버튼을 표시하고 파일 드롭을 받지 않습니다.

:::example {id="smart-components/image-field/state-disabled" label="비활성 필드"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

`readonly`는 버튼 없이 이미지를 표시하고 파일 드롭을 받지 않습니다.

:::example {id="smart-components/image-field/state-readonly" label="읽기 전용 입력란"}
:::

## 동작

### 어디서 그림을 얻을 수 있을까요?

`sources`, `library-label` • 기본값 `device` • [참조 문서](#속성)

`sources`은 이미지 출처를 지정합니다. `device`는 기기의 파일, `library`는 페이지의 라이브러리, `url`는 이미지 URL입니다. 출처가 하나이면 ‘선택…’과 ‘교체…’가 해당 출처를 바로 엽니다. 여럿이면 ‘교체 ▾’가 메뉴를 엽니다. 라이브러리 항목은 `sf-input-image-library`를 보냅니다. 페이지가 라이브러리를 열고 선택한 이미지를 `setValue()`로 전달합니다. `library-label`로 메뉴 문구를 변경합니다.

‘교체 ▾’에서 ‘사이트 파일에서 선택’을 누르면 이벤트가 로그에 나타나고 페이지가 라이브러리에서 가져온 이미지를 설정합니다.

:::example {id="smart-components/image-field/sources" label="장치, 도서관, 주소" preview=sandbox log="change sf-input-image-library" log_console=true log_open=false}
:::

### 초점 설정 및 조정

`edit` • [참조 문서](#속성)

`edit="crop,focus"`로 ‘편집’ 버튼을 추가합니다. 버튼은 편집 창을 열며 휴대전화에서는 전체 화면으로 엽니다. 자르기 영역을 이동하고 확대하거나, 어느 비율로 잘라도 남겨야 할 초점을 지정합니다. ‘완료’는 `crop` 및 `focus`를 값에 저장합니다. ‘취소’, `Escape`, 닫기 버튼은 기존 값을 유지합니다. 원본 파일은 그대로이고 이미지를 표시하는 쪽이 자르기를 적용합니다.

:::example {id="smart-components/image-field/edit" label="정리 16:9 점 하나" preview=sandbox log="change" log_console=true log_open=false}
:::

### 이미지에 대한 설명

`alt` • 기본값 `none` • [참조 문서](#속성)

`alt="field"`은 필드 안에 ‘이미지 설명’과 ‘장식용’ 체크박스를 표시합니다. 전달하는 정보가 없는 이미지는 장식용으로 지정하세요. `alt="required"`에서는 설명을 입력하거나 장식용으로 표시해야 폼을 제출할 수 있습니다. 값에는 `alt` 및 `decorative`가 포함됩니다.

:::example {id="smart-components/image-field/alt" label="필요한 설명" preview=sandbox log="change" log_console=true log_open=false}
:::

### 파일 검사

`accept`, `max-size`, `min-width`, `min-height` • [참조 문서](#속성)

허용되지 않은 유형, `max-size`바이트 초과, 너비 `min-width`픽셀 미만, 높이 `min-height`픽셀 미만인 파일은 거부합니다. 필드 아래에 이유가 표시됩니다. `sf-input-image-rejected` 이벤트는 거부된 파일과 이유를 나열합니다. 이유는 `type`, `size`, `min-width`, `min-height`, `empty`, `unreadable` 또는 여러 파일을 드롭했을 때 초과 파일을 나타내는 `count`입니다.

작은 그림이나 문서를 필드에 끌어다 놓으면, 이유가 표시됩니다.

:::example {id="smart-components/image-field/checks" label="파일의 종류, 크기 및 너비" preview=sandbox log="sf-input-image-rejected" log_console=true log_open=false}
:::

### 다운로드 및 이벤트

업로더가 없으면 필드는 `file`와 함께 `sf-input-image-attach`만 보냅니다. 앱이 파일을 업로드한 다음 `setValue()`로 저장된 값을 설정합니다. ‘제거’는 이전 값을 담아 `sf-input-image-detach`를 보냅니다. 변경할 때마다 `input`와 `change`에 `value`, `file`, `source`, `name`이 포함됩니다.

```js
const logo = document.querySelector('sf-input-image[name="logo"]');
logo.addEventListener('sf-input-image-attach', async (event) => {
  try {
    const stored = await upload(event.detail.file);
    logo.setValue(stored);
  } catch {
    logo.setError({message: '파일을 불러오지 못했습니다.'});
  }
});
```

### 다운로드 담당자

`uploader` • [참조 문서](#속성)

`uploader` 속성을 설정하면 필드가 전송을 관리합니다. [파일 다운로드](/ko/smart/forms/file-upload/)와 같은 규약으로 함수가 파일과 `signal`, `onProgress`를 받고 저장된 값을 반환합니다. 업로드 중에는 이미지 위에 진행률 링과 ‘취소’를 표시하며 폼은 제출할 수 없습니다. 실패하면 필드 아래에 오류 메시지와 ‘다시 시도’가 나타납니다. 완료 후에는 `source: "upload"`과 함께 `change`를 보내고 취소하면 `source: "cancel"`과 함께 보냅니다.

이미지를 하나 선택해 보세요. 예제에서는 업로드를 2초간 모의 실행합니다.

:::example {id="smart-components/image-field/upload" label="진행의 고리" preview=sandbox log="change" log_console=true log_open=false}
:::

## 접근성

- 필드는 `label`을 이름으로 하는 그룹입니다. 레이블이 없으면 ‘이미지’로 읽으며 안내 문구나 오류를 설명으로 제공합니다.
- “대체…”, “제거…” 및 “선택…”은 파일 이름을 명시하는 실제 버튼입니다: “logo.png 이미지 대체”.
- 컷 창 대화: 시선이 컷 창으로 이동하고 다시 ’편집’으로 돌아갑니다. 컷 창을 사용하여 시선과 마커를 이동하고, 확대/축소를 `+` 및 `−`로 변경합니다. `Enter`은 ’완료’, `Escape`는 ’취소’입니다.
- 드래그 영역에 초점이 지정되지 않습니다. 초점이 제거된 후에는 ’선택...’으로 초점이 이동합니다. 선택, 삭제, 및 거부된 파일은 정중하게 표시됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `name` | 문자열 | 비어 있음 | — | 선택된 파일이 내장된 파일 입력 필드를 통해 폼에서 사용될 이름. |
| `label` | 문자열 | 비어 있음 | — | 이미지에 대한 설명; 그룹의 이름을 나타냅니다. 이 설명이 없으면 그룹은 ’이미지’로 불립니다. |
| `hint` | 문자열 | 비어 있음 | — | 필드 아래에 표시할 안내 문구입니다. `hint` 슬롯을 사용하면 문자열 대신 마크업을 넣을 수 있습니다. |
| `help` | 문자열 | 비어 있음 | — | 설명: (?) (sf-help-mark, C133) 유형의 텍스트 아래의 서명 텍스트(C153 (8)) 이후에, 서명과 동일한 수준으로; 서명 텍스트의 높이는 유지됩니다. 이 기호는 주제에 따라 명명됩니다 (’자세히: &lt;레이블&gt;’). 서명 유무에 관계없이 이 기호는 나타나지 않습니다. |
| `accept` | 문자열 | `image/*` | — | 파일 선택 창에서 제공하는 옵션과 드래그하여 허용되는 파일 유형은 쉼표로 구분된 `.ext`, `type/*`, `type/sub` 입니다. |
| `max-size` | 숫자 | `0` | — | 최대 파일 크기(바이트)입니다. 0은 제한 없음입니다. 초과하면 필드 아래에 이유 size를 표시합니다. 속성 이름은 sf-file-upload와 같습니다. |
| `min-width` | 숫자 | `0` | — | 이미지의 최소 너비(픽셀)입니다. 0은 제한 없음입니다. 파일을 받기 전에 이미지를 읽고 더 좁으면 min-width 오류를 표시합니다. |
| `min-height` | 숫자 | `0` | — | 이미지의 최소 높이(픽셀)입니다. 0은 제한 없음이며 거부 이유는 min-height입니다. |
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input와 같은 필드 크기 단계(`1/3`, `1/2`, `1`, `2`, `3`)입니다. 행의 여백과 파일 이름은 필드 단계를 따릅니다. 레이블, 도움말 표시, 크기, 메시지와 버튼은 한 단계 작고 미리 보기는 한 단계 큰 컨트롤의 높이를 따릅니다(요소 높이 `3`, `2` 및 `3`). |
| `layout` | 문자열 | `row` | `row`, `preview` | 필드 배치입니다. row는 미리 보기, 이름, 크기, 버튼을 한 줄에 놓아 폼, 설정, 좁은 패널에 적합합니다. preview는 이미지 아래에 같은 너비의 행을 배치하되 이름과 버튼에 필요한 너비를 확보합니다. 표지, 아바타, 로고, 상품 사진에 적합하며 버튼은 이미지를 가리지 않습니다. |
| `shape` | 문자열 | `square` | `square`, `circle` | 미리 보기와 프레임의 모양입니다. 사람 사진은 circle, 사물은 square를 사용합니다. |
| `aspect` | 문자열 | 비어 있음 | — | 미리 보기와 편집 프레임의 종횡비입니다. 16/9, 1/1, 1.91/1 등을 지정합니다. 생략하면 원형은 1/1, 나머지는 원본 비율이며 로딩 전에는 16/9입니다. |
| `fit` | 문자열 | `cover` | `cover`, `contain` | cover는 초점이 보이게 프레임을 채웁니다(사진, 표지). contain은 이미지 전체가 보이게 맞춥니다(로고). 원본 비율을 유지합니다. |
| `sources` | 문자열 | `device` | — | 이미지 출처를 쉼표나 공백으로 구분합니다. device는 파일 선택, library는 페이지 라이브러리(필드가 library 이벤트를 보내고 페이지가 setValue() 호출), url은 주소 입력입니다. 하나만 지정하면 ‘선택…’과 ‘교체…’가 바로 연결되고 여럿이면 ‘교체 ▾’로 메뉴를 엽니다. |
| `library-label` | 문자열 | 비어 있음 | — | 라이브러리 메뉴 항목의 문구입니다. 예를 들어 ‘메일에서 선택’으로 바꿀 수 있습니다. 기본값은 ‘라이브러리에서 선택’입니다. |
| `edit` | 문자열 | 비어 있음 | — | 편집 기능을 쉼표나 공백으로 구분합니다. crop은 `aspect`의 자르기 영역과 확대율·위치를, focus는 초점을 지정합니다. ‘편집’이 대화 상자(sf-modal, md 미만은 전체 화면)를 엽니다. ‘완료’는 crop {aspect, zoom, x, y}와 focus {x, y}를 값에 기록합니다. ‘취소’, Escape, 배경, ×는 변경을 버리고 ‘편집’으로 포커스를 되돌립니다. 원본은 자르지 않습니다. |
| `alt` | 문자열 | `none` | `none`, `field`, `required` | field는 ‘이미지 설명’과 ‘장식용’을 표시합니다. required이면 설명을 입력하거나 장식용으로 지정해야 제출할 수 있습니다. 값에 alt 및 decorative가 포함됩니다. |
| `meta` | 문자열 | 비어 있음 | — | 파일 이름 아래에 표시할 문구입니다. 기본값은 로딩 후 이미지 치수와 파일 크기입니다(예: 450×300 · 2KB). |
| `empty-text` | 문자열 | 비어 있음 | — | 빈 칸의 단어; 기본적으로 ’이미지 선택되지 않음’ |
| `required` | 예/아니요 | 아니요 | — | 필수 이미지입니다. 비어 있으면 폼을 제출할 수 없고, 필드에서 포커스를 옮기거나 폼을 검증할 때 ‘이미지를 선택하세요’가 표시됩니다. 필수 필드에는 제거 버튼이 없습니다. |
| `disabled` | 예/아니요 | 아니요 | — | 비활성 sf-input처럼 배경 채움 없이 비활성 선과 텍스트를 표시합니다. 버튼, 드롭 및 붙여넣기는 사용할 수 없습니다. |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용 sf-input처럼 버튼 없이 영역 경계선만 표시합니다. 드롭 및 붙여넣기를 받지 않습니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 색으로 테두리와 메시지를 표시하고 그룹에 aria-invalid를 설정합니다. |
| `error-message` | 문자열 | 비어 있음 | — | 오류 상태에서 안내 문구 대신 표시하는 메시지입니다. `error` 슬롯에 마크업을 넣을 수 있습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | 필드 자체에 레이블을 표시하지 않을 때 쓰는 그룹의 접근 가능한 이름입니다. Framework 필드 렌더러 등 폼이 옆에 레이블을 표시할 때 중복을 피할 수 있습니다. |
| `uploader` | 객체 | `null` | — | 페이지에서 제공하는 업로드 함수입니다. sf-file-upload 업로더와 같은 async 함수 (file, {signal, onProgress, value})가 저장된 값({value, href} 또는 id)을 반환합니다. 필드가 수락한 파일마다 전송을 시작하고 이미지에 onProgress(done, total)의 진행률 링과 ‘취소’를 표시합니다. 실패하면 필드 아래에 예외 메시지와 ‘다시 시도’를 표시합니다. 업로드 중에는 폼을 제출할 수 없습니다. 이 함수가 없으면 앱이 이벤트의 File을 업로드하고 setValue()를 호출합니다. |
| `value` | 객체 | `null` | — | 이미지 파일 {value, label, mime, size, href, file?}과 추가 정보입니다. width, height, alt, decorative, focus {x, y}, crop {aspect, zoom, x, y}는 있을 때만 포함됩니다. 비어 있으면 null입니다. 속성에는 URL이나 같은 형식의 JSON을 지정합니다. |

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
| `clear()` | 객체 | 코드에서 필드를 비웁니다. setValue(null)과 같으며 요소를 반환합니다. |
| `choose()` | 예/아니요 | 시스템 파일 선택 창을 엽니다. 기기 출처의 ‘선택…’과 ‘교체…’에 해당합니다. 비활성 또는 읽기 전용이면 false를 반환합니다. |
| `removeImage()` | 예/아니요 | 제거 버튼처럼 이미지를 지웁니다. input, change, sf-input-image-detach 이벤트를 보내고 ‘선택…’으로 포커스를 옮깁니다. 필수 필드이면 비어 있다는 오류를 표시합니다. 기존 이미지가 있었는지 반환합니다. |
| `takeFile(args: object)` | 예/아니요 | 사용자가 선택한 것처럼 File을 받습니다. 출처는 input, drop, paste 또는 앱이 지정한 값입니다. accept, max-size, min-width, min-height를 검사하고 object URL로 미리 보기를 표시한 뒤 input, change, sf-input-image-attach를 보냅니다. 거부하면 필드 아래 및 rejected 이벤트로 이유를 알립니다. min-width 또는 min-height가 있으면 먼저 이미지를 읽고 결과의 Promise를 반환합니다. |
| `setError(args: object)` | 객체 | 오류 메시지와 오류 상태를 설정합니다. 빈 메시지를 전달하면 둘 다 해제합니다. error-message와 invalid를 갱신하고 요소를 반환합니다. |
| `setValue(value: object\|string\|null)` | 객체 | 파일 객체 또는 URL로 이미지를 설정합니다. null이면 필드를 비웁니다. 코드에서 설정할 때는 이벤트를 보내지 않으며 요소를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | 이미지 선택, 드롭, 붙여넣기, URL 입력, 설명 편집, 자르기, 제거 등 사용자 변경마다 컴포넌트에서 CustomEvent를 한 번 보냅니다. 값, File, 폼 이름을 포함하며 source에 변경 경로를 담습니다. 업로더를 사용하면 완료 후 저장된 id와 source upload를 담은 change를 한 번 더 보냅니다. 취소하면 source cancel을 보냅니다. 내부 필드의 네이티브 change는 밖으로 전파되지 않습니다. |
| `input` | `{ value: object\|null, file: object\|null, source: "input" \| "drop" \| "paste" \| "url" \| "alt" \| "edit" \| "remove" \| "upload" \| "cancel", name: string }` | 사용자 변경마다 change 직전에 같은 detail을 담아 보냅니다. 네이티브 파일 필드처럼 input과 change가 함께 발생하며 설명을 입력할 때는 키 입력마다 발생합니다. |
| `sf-input-image-attach` | `{ files: array, file: object, source: "input" \| "drop" \| "paste", value: object, name: string }` | 선택하거나 드롭한 File을 전달합니다. 앱이 업로드한 뒤 저장된 값을 설정합니다. |
| `sf-input-image-detach` | `{ value: object, name: string }` | 사용자가 이미지를 제거했습니다. detail에 이전 값이 들어 있습니다. |
| `sf-input-image-rejected` | `{ files: array, rejected: array, accept: string, source: string }` | 거부된 파일과 이유, 표시 문구가 rejected [{file, name, reason, message}]에 들어 있습니다. reason 값은 type \| empty \| size \| min-width \| min-height \| unreadable \| count입니다. count는 여러 파일을 드롭한 경우 첫 파일 이후에 적용됩니다. 이전 이름 sf-image-field:reject도 2026-12-01까지 같은 detail을 전달합니다. |
| `sf-input-image-library` | `{ value: object\|null, name: string }` | 사용자가 라이브러리 항목(출처 library)을 선택했습니다. 페이지가 Larena 파일이나 메일 이미지 등 자체 라이브러리를 열고 선택한 이미지로 setValue()를 호출합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-image>`, 계약 `smart.input-image` 버전 `1.10.8` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 그룹으로 읽습니다. 레이블 또는 `aria-label`를 제공하세요. 지원 키: `Tab`, `Enter`, `스페이스`. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-image` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-image` |

## 함께 보기

- [파일 업로드](/ko/smart/forms/file-upload/) — 여러 파일의 전송 목록과 진행률
