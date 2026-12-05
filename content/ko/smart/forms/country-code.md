---
title: "국가 코드"
description: "국기, 국가 번호, 국가별 입력 마스크로 전화번호를 입력하고 폼으로 제출합니다."
---

# 국가 코드

:badge[sf-input-country]{variant=outline scheme=on-surface size=1/2} :badge[1.11.1]{variant=outline scheme=on-surface size=1/2}

국가 번호 입력 필드는 국가 선택 버튼을 제공합니다. 전화번호 앞에 국기와 국가 번호를 표시하고 선택한 국가에 맞게 입력 마스크를 변경합니다. 국가 선택이 필요 없으면 마스크를 지정한 [입력 필드](/ko/smart/forms/inputs/)를 사용하세요.

클래스 기반 구현은 [국가 코드](/ko/components/forms/country-code/)를 참고하세요. `<sf-input-country>`가 속성에서 마크업을 구성합니다.

## 예제

:::example {id="smart-components/country-code/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

필드 레이블, 폼에서 사용할 이름, 초기 국가를 지정하세요.

```html
<sf-input-country label="전화" name="phone" iso2="RU"></sf-input-country>
```

`label`는 보이는 필드 레이블입니다. `label`가 없으면 레이블 행 자체를 만들지 않아 빈 공간이 남지 않습니다. 레코드 패널처럼 페이지가 직접 레이블을 출력한다면 `aria-label`를 지정하세요. 이름은 기본 전화번호 필드에 전달되고 레이블을 중복 표시하지 않습니다. 보이는 레이블이 있으면 `aria-label`는 적용되지 않습니다. `hint`는 필드 아래의 설명이고 `placeholder`는 빈 필드에 표시할 예시 번호입니다. `required`는 번호를 필수로 만듭니다.

### 레이블 도움말

`help` • [참조 문서](#속성)

`help`는 레이블 뒤에 물음표 버튼을 놓습니다. 누르면 필요할 때 추가 설명이 열리며 레이블 행의 높이는 바뀌지 않습니다. ‘자세히 보기: 배송 기사 연락처’처럼 레이블에 따라 버튼 이름을 지정합니다. `hint`는 항상 보이는 필드 아래 도움말입니다.

:::example {id="smart-components/country-code/help" label="레이블 옆 물음표"}
:::

## 변형

### 국가 선택

`iso2`, `dial-code`, `fixed-country` • [참조 문서](#속성)

`iso2`로 초기 국가를 두 글자 코드로, `dial-code`로 국가 전화번호로 지정합니다. 기본적으로 사용자는 국기 버튼을 눌러 국가를 변경할 수 있습니다. 국기 바로 뒤의 아래쪽 화살표는 국가 목록이 열린다는 뜻입니다. `fixed-country`는 국가를 고정해 화살표와 목록을 없애고 번호 앞에 국가 번호만 유지합니다.

:::example {id="components/country-code/smart-modes" label="국가 선택"}
:::

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`로 `1/2`, `1` 또는 `2` 크기 단계를 선택합니다. 레이블, 필드, 도움말 구조는 모든 단계에서 동일합니다.

:::example {id="components/country-code/smart-sizes" label="크기 1/2, 1 및 2"}
:::

### 마스크

`use-mask`, `fixed-mask`, `mask-pattern` • [참조 문서](#속성)

`use-mask="true"`는 전화번호 마스크를 활성화합니다. 마스크는 국가 데이터에 따라 선택되고 국가를 바꾸면 함께 바뀝니다. `fixed-mask`로 국가별 마스크를 끄면 `mask-pattern`의 공통 패턴이 적용됩니다. 마스크는 입력만 도와줍니다. 실제 존재하는 번호인지는 앱과 서버가 확인해야 합니다.

:::example {id="smart-components/country-code/masks" label="마스크"}
:::

### 자주 선택하는 국가

`preferred` • [참조 문서](#속성)

`preferred`에 쉼표로 구분한 ISO 국가 코드(예: `RU,KZ,BY`)를 지정하면 목록 상단에 ‘자주 선택하는 국가’ 그룹을 표시합니다. 사용자가 최근 선택한 최대 두 나라를 먼저 표시하고 전체는 최대 여섯 줄입니다. `preferred`가 없으면 페이지 언어와 관계없이 그룹을 만들지 않고 국가를 이름순으로 표시합니다. `preferred=""`를 빈 값으로 설정하면 최근 선택한 국가만 표시합니다.

:::example {id="smart-components/country-code/preferred" label="‘자주 선택하는 국가’ 그룹" preview=sandbox}
:::

### 사용자 지정 국가 목록

`iso2`, `label`, `max-items` • [참조 문서](#속성)

`countries` 프로퍼티는 `iso2`, `code` 또는 `dialCode`, `label` 및 선택적인 `maskPattern` 필드가 있는 객체 배열을 받습니다. 알려진 ISO 코드에서 생략한 필드는 내장 목록으로 채웁니다. `max-items`로 목록의 국가 수를 제한합니다. 요소 등록이 끝난 후에 프로퍼티를 할당하세요(`await customElements.whenDefined('sf-input-country')`).

:::example {id="components/country-code/smart-countries" label="두 국가로 구성한 목록"}
:::

### 스타일

`root-class`는 루트에 SIMAI Framework 유틸리티를 추가합니다. 자체 스타일 없이 컨테이너의 배경, 여백, 모서리 반경을 바꿀 수 있으며 필드 자체의 시스템 모서리 반경은 유지됩니다.

:::example {id="components/country-code/smart-customization" label="스타일"}
:::

## 상태

### 목록이 열린 상태

`open` • [참조 문서](#속성)

`open`로 국가 목록을 열린 상태로 표시하고 코드에서는 `setState({open: true})`로 엽니다.

:::example {id="smart-components/country-code/state-open" label="열려 있는 국가 목록" preview=sandbox}
:::

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`는 필드를 비활성화하며 비활성 필드는 목록을 열지 않습니다.

:::example {id="smart-components/country-code/state-disabled" label="비활성 필드"}
:::

## 동작

### 폼에서 전달되는 값

전화번호는 `name`, `form`, `required`를 전달받은 기본 `<input type="tel">`에 저장되므로 `FormData`와 폼 제출에 포함되며 브라우저의 필수 입력 검증이 적용됩니다. 폼을 재설정하면 원래 전화번호와 국가를 복원합니다.

:::example {id="components/country-code/smart-form" label="폼에서 전달되는 값"}
:::

### 국기와 언어

기본 국기는 국가 이모지입니다. `flag-base`에 국기 이미지 폴더를 지정하면 그 안의 `<iso2>.svg` 파일을 사용합니다.

국가 이름과 필드 레이블은 페이지 언어를 따릅니다. `locale`에 `locale="fr"` 같은 값을 지정해 언어를 명시할 수 있습니다. 프랑스어 국가 이름의 경우 먼저 `sf-input-country`에 대해 등록된 `country-<ISO2>` 문자열을 찾고 다음으로 `Intl.DisplayNames`를 통해 브라우저에서 이름을 가져옵니다. 번역이 없으면 국가 데이터에 있는 이름 또는 코드를 사용합니다.

### 코드로 상태 바꾸기와 이벤트

번호나 국가 선택을 확정하면 내부 필드의 기본 `change` 이벤트가 `<sf-input-country>`를 통해 버블링하며 `detail`는 없습니다. 번호는 `event.target.value`에서, 국가와 코드는 `state` 프로퍼티의 `value`, `iso2`, `dialCode`, `open`, `disabled`에서 확인할 수 있습니다.

`setState()`는 같은 필드를 받습니다. `iso2`는 국가를 바꾸고 현지 번호 부분을 유지하며 `value`는 번호를 바꾸고 `open`는 목록을 엽니다. `setState()`를 통해 번호나 국가를 바꿔도 `change`가 발생합니다.

```js
const phone = document.querySelector('sf-input-country[name="phone"]');
phone.addEventListener('change', () => {
  const {value, iso2, dialCode} = phone.state;
  savePhone({value, iso2, dialCode});
});
phone.setState({iso2: 'KZ'});
```

:::example {id="components/country-code/smart-state" label="코드에서 번호와 국가 지정하기" preview=sandbox log="change" log_open=false}
:::

## 접근성

- `label`에 보이는 레이블을 지정하면 컴포넌트가 전화번호 필드와 연결합니다. 페이지에서 레이블을 표시하면 `aria-label`를 전달하세요.
- 국기 버튼은 단일 선택 국가 목록을 엽니다. 방향키, `Home`, `End`, 첫 글자 입력으로 번호를 바꾸지 않고 목록 안에서 이동합니다. `Enter` 또는 `Space`로 국가를 선택하고 `Escape`로 선택 없이 닫습니다. 어느 쪽이든 포커스는 버튼으로 돌아갑니다.
- `Tab`는 목록에 갇히지 않고 컴포넌트 밖으로 이동합니다. 비활성 필드는 목록을 열지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | sf-input와 같은 필드 크기 단계(1/3, 1/2, 1, 2, 3)입니다. 테두리, 국기, 전화번호가 하나의 단계를 따릅니다. |
| `width` | 문자열 | 비어 있음 | 비어 있음, `short`, `medium`, `long` | 입력할 값의 성격에 맞춰 너비를 지정합니다. `short`는 너비 척도의 20자(`--sf-field--width-short`: 날짜, 숫자, 코드), `medium`는 28자(이름, 전화번호), `long`는 44자(경로, 이메일, 주소)입니다. 필드는 이 너비나 컨테이너 너비를 초과하지 않습니다. 글자 너비는 글자 크기, 밀도, 휴대전화 환경에 따라 달라집니다. 16px 텍스트에서는 160 / 224 / 352px, 조밀한 화면과 휴대전화에서는 140 / 196 / 308px입니다. 기본값인 빈 값은 컨테이너 전체 너비입니다. |
| `label` | 문자열 | 비어 있음 | — | — |
| `required` | 예/아니요 | 아니요 | — | 필수 필드입니다. 국가 번호만 입력해서는 제출할 수 없습니다. |
| `name` | 문자열 | 비어 있음 | — | 폼에 번호를 제출할 필드 이름입니다. |
| `hint` | 문자열 | 비어 있음 | — | — |
| `help` | 문자열 | 비어 있음 | — | 레이블 뒤 물음표(sf-help-mark, 형태 C133)의 도움말입니다(C153 (8)). 레이블처럼 값보다 한 단계 작고 레이블 줄 높이를 유지합니다. 버튼 이름은 ‘자세히 보기: &lt;레이블&gt;’처럼 주제를 포함합니다. 비우면 버튼을 숨깁니다. |
| `invalid` | 예/아니요 | 아니요 | — | 오류 상태입니다. 테두리와 필드 밑줄이 오류색이 되고 기본 번호 필드에는 aria-invalid가 설정됩니다. |
| `error-message` | 문자열 | 비어 있음 | — | 필드가 오류 상태인 동안 도움말 대신 아래에 표시할 오류 문구입니다. |
| `placeholder` | 문자열 | — | — | — |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `locale` | 문자열 | 비어 있음 | — | 국가 이름과 필드 레이블의 언어입니다. 기본값은 페이지 언어입니다. |
| `use-mask` | 예/아니요 | 아니요 | — | — |
| `fixed-mask` | 예/아니요 | 아니요 | — | `use-mask`이면 국가별 마스크 대신 모든 국가에 하나의 `mask-pattern` 마스크를 적용합니다. |
| `hide-code` | 예/아니요 | 아니요 | — | 전화번호 앞에 국가 번호를 표시하지 않습니다. |
| `mask-style` | 문자열 | `native` | — | — |
| `fixed-country` | 예/아니요 | 아니요 | — | `iso2` 또는 `dial-code`로 지정한 국가만 사용합니다. 국기와 국가 번호는 목록 없이 표시됩니다. |
| `iso2` | 문자열 | 비어 있음 | — | — |
| `dial-code` | 문자열 | 비어 있음 | — | — |
| `mask-pattern` | 문자열 | 비어 있음 | — | — |
| `flag-base` | 문자열 | 비어 있음 | — | — |
| `eager-flags` | 예/아니요 | 아니요 | — | 목록을 구성할 때 모든 국기를 한 번에 불러오며 행이 화면에 나타날 때까지 기다리지 않습니다. |
| `show-mask-placeholder` | 예/아니요 | 아니요 | — | — |
| `mask-placeholder-char` | 문자열 | `_` | — | — |
| `max-items` | 숫자 | `0` | — | — |
| `preferred` | 문자열 | 비어 있음 | — | 선택 사항입니다. 목록 상단의 ‘자주 선택하는 국가’에 표시할 ISO 국가 코드(예: RU,KZ,BY)입니다. 최근 선택한 최대 두 나라를 먼저 두며 최대 여섯 줄입니다. 속성이 없으면 페이지 언어와 관계없이 그룹이 없습니다. 빈 값이면 최근 선택 국가만 표시합니다. |
| `value` | 문자열 | 비어 있음 | — | — |
| `open` | 예/아니요 | 아니요 | — | — |
| `aria-label` | 문자열 | 비어 있음 | — | 보이는 레이블이 없는 전화번호 필드의 접근 가능한 이름입니다. |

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
| `setState(nextState?: object)` | 예/아니요 | `disabled`, `open`(또는 `active`), `value`, `iso2`, `dialCode`를 설정합니다. 새 `value`는 `input` 및 `change` 이벤트를 보냅니다. `true`를 반환하며 렌더링 전에는 `false`를 반환합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `null` | 번호나 국가를 확정했습니다. `detail`는 없습니다. 확정을 감지하려면 이 이벤트를 구독하세요. |
| `input` | `null` | — |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-input-country>`, 계약 `smart.input-country` 버전 `1.11.1` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 텍스트 필드로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. 키보드 조작은 `Tab`, `Enter`, `스페이스`, `Esc`, `↓`, `↑`, `Home`, `End`와 첫 글자 검색을 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/input-country` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-input-country` |

## 함께 보기

- [텍스트 필드](/ko/smart/forms/inputs/) — 국가 선택 없는 마스크 전화번호 필드.
- [클래스 기반 국가 번호 입력](/ko/components/forms/country-code/) — 정적 마크업으로 구현한 같은 필드.
- 레시피: [‘주문하기’](/ko/recipes/edit/checkout/)
