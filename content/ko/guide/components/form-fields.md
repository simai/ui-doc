---
title: "폼 입력란"
description: "폼 입력란의 공통 구조와 레이블, 도움말, 오류 메시지, 크기, 그룹을 사용하는 방법을 설명합니다."
---

# 폼 입력란

폼 입력란은 공통 구조와 규칙을 따르는 가장 큰 컴포넌트 그룹입니다. 각 부분이 어떤 역할을 맡는지, 레이블과 메시지가 입력 요소에 어떻게 연결되는지 살펴봅니다.

## 입력란의 구성

입력란은 하나의 `<input>`과 그 주위에서 서로 다른 역할을 하는 여러 부분으로 구성됩니다.

| 부분 | 클래스 또는 요소 | 역할 |
|:---|:---|:---|
| 바깥 요소 | `label.sf-input` | 레이블과 컨트롤을 연결하고 입력란 전체의 상태를 표시합니다. |
| 레이블 | `sf-input-label` > `sf-input-text` | 화면에 입력란의 이름을 표시합니다. |
| 필수 표시 | `sf-input-required` | 별표를 표시합니다. 접근 가능한 이름은 `sf-input-text`에서 가져오므로 별표가 포함되지 않습니다. 필수 여부는 `required`로 알립니다. |
| 입력 영역 | `sf-input-field` | 테두리, 배경, 포커스 링을 표시합니다. 안에 아이콘, 컨트롤, 오른쪽의 보조 텍스트를 배치합니다. |
| 컨트롤 | HTML `<input>` | 이름, 값, 유형, 포커스, 유효성 검사, 전송, 초기화를 담당합니다. |
| 메시지 | `sf-input-hint-text-wrap` | 도움말이나 오류 메시지를 표시합니다. |

여러 줄 입력란, 드롭다운 목록, 전화번호 입력란, 수량 입력란도 같은 역할의 부분을 사용합니다. 체크박스, 스위치, 라디오 버튼에는 선택 표시, 레이블, 선택적 설명이 있습니다. 체크박스의 클래스는 `sf-checkbox-box`, `sf-checkbox-label`, `sf-checkbox-description`입니다. 라디오 버튼과 스위치도 각자의 루트 이름을 따릅니다. 예를 들어 `sf-radio-button-box`, `sf-radio-button-description`, `sf-switch-description`이 있습니다.

**값은 기본 HTML 컨트롤이 보관합니다.** 브라우저가 값 관리, 유효성 검사, 폼 제출과 초기화를 맡고 컴포넌트는 그 결과를 표시합니다.

## 이름, 레이블과 도움말

세 항목은 각각 다른 정보를 전달합니다.

- `name`은 폼 데이터를 보낼 때 사용하는 필드 이름입니다.
- 레이블은 사용자와 보조 기술에 입력란의 이름을 알려 줍니다.
- 도움말은 입력 형식이나 입력했을 때의 결과를 설명합니다.

플레이스홀더는 입력을 시작하면 사라지므로 짧은 형식 예시에만 사용하세요. **입력란에는 레이블이 필요합니다.** 좁은 패널에서는 레이블을 시각적으로 숨겨도 접근성 트리에는 남겨야 합니다.

올바른 마크업을 작성하면 입력란의 JavaScript가 컨트롤에 ID를 부여합니다. 작성자가 별도의 접근 가능한 이름을 지정하지 않았으면 `aria-labelledby`로 레이블을 연결합니다. 메시지는 `aria-describedby`로 연결하고, 오류 상태에서는 `aria-invalid`와 `aria-errormessage`도 설정합니다.

## 오류

바깥 요소와 컨트롤에 모두 `error` 클래스를 붙이세요. 오류 메시지는 도움말과 같은 부분에 넣고 오류임을 표시하세요. 스크립트가 `aria-invalid`, `aria-describedby`, `aria-errormessage`를 설정합니다.

```html
<label class="sf-input sf-input--size-1 sf-input--bordered error flex flex-col">
  <span class="sf-input-label flex"><span class="sf-input-text">프로젝트 코드</span></span>
  <span class="sf-input-field items-cross-center transition flex">
    <input class="error" type="text" value="demo space">
  </span>
  <span class="sf-input-hint-text-wrap" data-field-message="error">공백 없이 영문자로 입력하세요.</span>
</label>
```

코드에서는 `SF.Input.setState(element, {invalid: true, errorMessage: '…'})`로 클래스와 연결 속성을 함께 갱신합니다. `invalid` 대신 `error`를 써도 됩니다. 오류를 해제할 때는 `{invalid: false, errorMessage: '원래 도움말'}`을 전달하세요. 도움말이 없으면 메시지를 빈 문자열로 지정합니다. `invalid: false`만 전달하면 클래스와 `aria-invalid`는 제거되지만 메시지 텍스트는 남습니다.

## 입력란의 모양과 크기

입력란의 모양은 테두리를 두른 `bordered`와 배경색을 채운 `filled` 두 가지입니다. 배경색이 있는 입력란에 포커스가 들어오면 입력할 수 있다는 점이 분명하도록 테두리가 있는 모양으로 바뀝니다. 오류, 비활성, 읽기 전용 상태는 각각의 모양을 유지합니다.

폼 입력란은 같은 크기 단계(`1/2`, `1`, `2`)와 기하 규격을 사용합니다. 같은 크기의 텍스트 입력란, 여러 줄 입력란, 드롭다운 목록, 전화번호 입력란을 한 열에 놓으면 가장자리가 맞습니다. 펼쳐진 목록도 입력란에 정렬됩니다. [공통 크기 척도](/ko/guide/components/settings/#모든-컴포넌트가-공유하는-크기-척도)와 [컨트롤 안쪽 여백과 공통 정렬축](/ko/guide/size-and-type/spacing/#컨트롤-안쪽-여백과-공통-정렬축)을 참고하세요. 체크박스, 라디오 버튼, 스위치의 선택 표시는 레이블의 첫 줄 중앙에 맞춥니다.

## 그룹과 변경 이벤트

서로 관련된 체크박스나 라디오 버튼은 `<fieldset>`으로 묶고 `<legend>`로 그룹에 접근 가능한 이름을 지정하세요. 기본 컨트롤은 값이 바뀌면 `<input>`에서 상위 요소로 전파되는 기본 `change` 이벤트를 보냅니다. 스마트 컴포넌트도 `change`를 사용합니다. 체크박스, 라디오 버튼, 스위치, 입력란에서는 내부의 기본 컨트롤에서 시작하고, 드롭다운 목록, 날짜 선택기, 버튼 그룹에서는 스마트 태그 자체에서 발생합니다. 코드에서 값을 설정하는 것만으로는 `change` 이벤트가 발생하지 않습니다.

## 회원가입 폼 예제

다음 회원가입 폼은 입력란 세 개, 체크박스, 제출 버튼에 모두 크기 `1`을 사용합니다. 입력란과 버튼은 높이와 가장자리가 맞고 체크박스의 선택 표시도 같은 시작선에 놓입니다. 입력란 사이는 `gap-1`(`--sf-space-1`), 입력란 그룹과 버튼 사이는 `gap-3`(`--sf-space-3`)입니다. 한 열로 된 폼에는 `measure`를 적용해 넓은 화면에서도 너비가 약 65자 분량을 넘지 않게 합니다. [줄 길이](/ko/utilities/typography/text-max-width/)를 참고하세요.

`novalidate`는 브라우저의 기본 오류 팝업을 끕니다. `required`, `type`, `minlength`, `pattern`이 정하는 유효성은 `checkValidity()`로 확인할 수 있습니다. 입력란은 도움말이 있는 `sf-input-hint-text-wrap`에 메시지를 표시합니다. 빈 폼을 제출하거나 빈 필드에서 포커스를 옮겨 보세요. 이 예제는 서버에 전송하지 않고 결과만 보여 줍니다. 마크업과 스크립트는 예제의 코드 탭에서 볼 수 있습니다.

:::example {id="guide/form-fields/signup" label="회원가입 폼" preview=sandbox}
:::

검사 순서와 프로젝트에 적용할 때의 주의점은 다음과 같습니다.

1. 입력란을 처음 열었을 때는 오류가 없습니다. 포커스가 빠져나갈 때(`blur`)와 폼을 제출할 때 검사합니다.
2. 제출 시에는 모든 입력란을 검사합니다. 오류가 있으면 제출을 중단하고 **첫 번째 오류 입력란**에 포커스를 둡니다. 화면 읽기 프로그램이 레이블과 메시지를 읽어 주고, 키보드 사용자는 바로 수정할 수 있습니다.
3. 오류가 해결되면 처음 검사하기 전에 저장해 둔 도움말을 `errorMessage`로 전달해 복원합니다.
4. 서버 검증은 애플리케이션이 담당합니다. 해당 필드에 `SF.Input.setState`를 호출해 서버의 오류를 표시하세요. 서버가 처음부터 오류가 있는 페이지를 반환하면 `sf-input-hint-text-wrap`에는 원래 도움말 대신 오류 메시지가 들어 있습니다. 이 경우 `sf-input`의 `data-hint`에 원래 도움말을 넣어야 예제 스크립트가 수정 후 이를 복원할 수 있습니다. 로드 시 입력란 스크립트가 `aria-invalid`와 `aria-errormessage`를 설정합니다. JavaScript 없이도 작동해야 하는 경우에만 서버 마크업에 `aria-invalid`를 직접 쓰세요.
5. 레이블의 별표는 `aria-hidden`으로 숨기고 필수 여부는 `required`로 알립니다. 첫 입력란 앞에 `<p class="text-1/2 color-on-surface-variant">별표(*)는 필수 항목입니다.</p>`와 같은 안내를 두면 별표의 뜻을 알 수 있습니다.
6. 예제의 소식 받기는 선택 사항입니다. 필수 동의 체크박스를 구현하려면 `input`에 `required`를 지정하세요. `SF.Input`과 `SF.Checkbox.setState`는 체크박스에 오류 텍스트를 쓰지 않으므로 폼 스크립트에서 `sf-checkbox`에 `error`, `input`에 `aria-invalid="true"`를 설정하고 `aria-describedby`가 가리키는 `sf-checkbox-description`에 메시지를 넣어야 합니다. 체크하면 오류 표시를 해제하세요. [체크박스 오류 예제](/ko/components/forms/checkbox/#오류)를 참고하세요.
7. `sf-modal` 안의 입력란은 다시 렌더링할 때 교체될 수 있는 복사본입니다. [슬롯이 복사본으로 표시되는 방식](/ko/smart/overlays/modal/#슬롯을-복사해-표시하는-방식)을 참고하세요. 원래 도움말은 요소 객체 대신 필드의 `name`을 키로 저장하고 검사할 때마다 현재 필드를 다시 찾으세요.

**관련 문서** · [공통 크기 척도](/ko/guide/components/settings/#모든-컴포넌트가-공유하는-크기-척도) · [상태](/ko/guide/components/states/) · [컴포넌트의 접근성](/ko/guide/components/surfaces-and-accessibility/#컴포넌트와-마크업-작성자의-접근성-책임) · [컨트롤 안쪽 여백과 공통 정렬축](/ko/guide/size-and-type/spacing/#컨트롤-안쪽-여백과-공통-정렬축)
