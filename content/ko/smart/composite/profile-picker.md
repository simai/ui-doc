---
title: "프로필 선택"
description: "한 패널에서 프로필을 선택하거나 만들고 이름을 바꾸거나 삭제하고 기본값으로 되돌릴 수 있습니다. 프로필과 권한은 사이트에서 관리합니다."
---

# 프로필 선택

:badge[sf-profile-picker]{variant=outline scheme=on-surface size=1/2} :badge[1.9.3]{variant=outline scheme=on-surface size=1/2}

메뉴 프로필이나 레코드 보기처럼 여러 구성을 저장하는 곳에서 프로필 선택기를 사용합니다. 접혀 있을 때는 ‘프로필: 일반’처럼 필드 모양의 버튼으로 표시되며 버튼을 열면 패널 안에서 프로필을 관리할 수 있습니다. 관리자 메뉴와 Larena 속성 보기가 이 컴포넌트를 사용합니다.

## 예제

:::example {id="smart-components/profile-picker/overview" label="프로필"}
:::

## 마크업

마크업에 레이블과 현재 프로필을 지정하고 사이트 코드에서 프로필 목록과 권한을 전달합니다.

```html
<sf-profile-picker label="프로필" current="regular" resettable></sf-profile-picker>
```

`label`는 이 화면에서 사용할 명칭입니다(예: ‘프로필’, ‘보기’). 생략하면 페이지 언어에 해당하는 ‘프로필’을 사용합니다. `current`는 현재 프로필의 식별자입니다. `resettable`을 설정하면 하단에 ‘기본값으로 재설정’이 표시됩니다. `message`는 사이트가 마지막 작업을 거부한 이유로 패널 안에 표시됩니다.

코드에서 설정하는 속성은 다음과 같습니다.

- `profiles` — `{id, label, shared, builtin, editable}`의 목록입니다. `editable: false`이면 프로필을 선택할 수 있지만 수정할 수 없습니다. `builtin`는 기본 프로필을 뜻하며 이름을 바꾸거나 삭제할 수 없습니다.
- `rights.create` — `{personal, shared}`로 사용자가 만들 수 있는 프로필 종류를 지정합니다. 개인 프로필은 사용자당 하나이므로 이미 있으면 사이트는 `personal: false`을 전달합니다.

## 변형

### 크기

`size` — `1/2`(기본값) 또는 `1`입니다.

:::example {id="smart-components/profile-picker/sizes" label="크기"}
:::

## 상태

### 사용 불가

`disabled`로 프로필 선택을 비활성화합니다.

:::example {id="smart-components/profile-picker/state-disabled" label="사용 불가"}
:::

## 동작

### 패널 구성

- 각 프로필 행에는 아이콘(한 사람은 개인, 여러 사람은 공유), 이름, ‘개인’ 또는 ‘모두에게 공개’ 레이블이 표시됩니다. 현재 프로필에는 체크 표시가 붙습니다.
- 행 안에서 ‘이름 바꾸기’와 ‘삭제’를 선택할 수 있으며 삭제 확인도 같은 행에 표시됩니다. 수정 권한이 없는 프로필에는 자물쇠가 표시되고 기본 프로필에는 두 작업 모두 제공되지 않습니다.
- ‘새 프로필…’을 선택하면 목록 안에 이름과 공개 범위(개인/모두에게 공개)를 입력하는 양식이 열립니다. 새 프로필은 현재 프로필을 복사해 만듭니다.
- `resettable`를 설정하면 하단에 ‘기본값으로 재설정’이 표시됩니다.

`open()`, `close()`, `toggle()` 메서드로 코드에서 패널을 열거나 닫을 수 있습니다.

### 프로필과 권한은 사이트에서 관리합니다

컴포넌트는 사용자 요청을 사이트에 알립니다. 사이트는 새 `profiles` 목록과 `current` 속성을 전달해 반영하거나 `message`으로 거부 이유를 보냅니다. 컴포넌트가 목록을 직접 변경하지는 않습니다.

```js
const picker = document.querySelector('sf-profile-picker');
picker.profiles = [
  {id: 'regular', label: '일반', shared: true, builtin: true},
  {id: 'editors', label: '편집자', shared: true},
  {id: 'mine', label: '내 프로필', shared: false},
];
picker.rights = {create: {personal: false, shared: true}};
picker.setAttribute('current', 'regular');
picker.addEventListener('sf-profile-picker-select', (event) => openProfile(event.detail.id));
```

| 이벤트 | `detail` | 사용자 요청 |
|:---|:---|:---|
| `sf-profile-picker-select` | `{id}` | 프로필 선택 |
| `sf-profile-picker-create` | `{label, shared, from}` | `from`를 복사해 프로필 만들기 |
| `sf-profile-picker-rename` | `{id, label}` | 이름 바꾸기 |
| `sf-profile-picker-delete` | `{id}` | 삭제 |
| `sf-profile-picker-reset` | `{id}` | 기본값으로 재설정 |

이전 이벤트 이름은 [이전 이름](/ko/guide/smart-components/names/) 가이드를 참고하세요.

## 접근성

- 방향키와 `Home`, `End`로 행 사이를 이동합니다. `Enter`로 선택하고 `F2`로 이름을 바꾸고 `Delete`로 삭제합니다.
- `Escape`를 누르면 양식이 먼저 닫히고 다시 누르면 패널이 닫힙니다.
- 기본 레이블은 페이지 언어로 표시됩니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | — | — | 이 화면에서 사용할 명칭입니다(예: ‘프로필’, ‘보기’). 생략하면 페이지 언어에 해당하는 ‘프로필’을 사용합니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 패널을 여는 요소, 행, 패널의 크기 단계입니다. 기본값이 `1`이므로 소형 관리자 화면에서는 `data-sf-density`에서 더 작은 단계를 상속하고 휴대전화에서는 크기 단계표를 따릅니다(C22: 화면을 좁히기 위해 `1/2`을 수동 지정할 필요가 없습니다). `1/2`를 명시하면 해당 크기로 표시합니다. |
| `resettable` | 예/아니요 | 아니요 | — | 하단에 ‘공통 설정으로 복원’을 표시합니다. |
| `message` | 문자열 | 비어 있음 | — | 애플리케이션이 마지막 작업을 거부한 이유입니다. 패널에 표시됩니다. |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `current` | 문자열 | 비어 있음 | — | 현재 프로필의 식별자입니다. |
| `profiles` | 목록 | — | — | 애플리케이션에서 제공하는 프로필 목록(`[{id, label, shared, builtin, editable}]`)입니다. `builtin`는 이름 변경과 삭제가 금지된 기본 프로필을 뜻합니다. `editable: false`이면 선택은 가능하지만 수정할 수 없습니다. 선택기 자체는 목록을 변경하지 않습니다. |
| `rights` | 객체 | — | — | 사용자가 만들 수 있는 프로필 종류를 `{create: {personal, shared}}`로 지정합니다. 둘 다 허용하지 않으면 새 프로필 만들기가 표시되지 않습니다. 재설정은 `resettable`로 제어합니다. |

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
| `open()` | 객체 | 패널을 엽니다. |
| `close()` | 객체 | 패널을 닫습니다. |
| `toggle()` | 객체 | 패널을 열거나 닫습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-profile-picker-select` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-create` | `{ label: string, shared: boolean, from: string, kind: "personal" \| "shared" }` | — |
| `sf-profile-picker-rename` | `{ id: string, label: string, title: string }` | — |
| `sf-profile-picker-delete` | `{ id: string, ids: array }` | — |
| `sf-profile-picker-reset` | `{ id: string }` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-profile-picker>`, 계약 `smart.profile-picker` 버전 `1.9.3` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 메뉴로 읽습니다. 레이블 또는 `aria-label` 사용을 권장합니다. 키보드 조작은 `↑`, `↓`, `Home`, `End`, `Enter`, `스페이스`, `F2`, `Delete`, `Esc`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/profile-picker` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-profile-picker` |

## 함께 보기

- [속성 보기](/ko/sets/view/properties/)
- [관리자 메뉴](/ko/sets/admin/admin-menu/)
