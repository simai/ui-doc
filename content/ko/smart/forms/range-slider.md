---
title: "범위 슬라이더"
description: "범위가 정해진 눈금에서 손잡이를 끌어 값 하나 또는 두 경계를 선택합니다."
---

# 범위 슬라이더

:badge[sf-slider-range]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

범위 슬라이더는 손잡이 하나 또는 두 개로 가격, 음량, 거리 등을 대략 조절하는 입력입니다. 정확한 수치가 중요하면 옆에 [한 줄 입력란](/ko/smart/forms/inputs/)을 추가하세요.

클래스 기반 구현은 [범위 슬라이더](/ko/components/forms/range-slider/)을 참조하세요. `<sf-slider-range>`가 속성을 읽어 같은 마크업을 구성합니다.

## 예제

:::example {id="smart-components/range-slider/overview" label="결과" preview=sandbox log="change" log_console=true log_open=false}
:::

## 마크업

슬라이더에 접근성 이름과 값을 지정하세요.

```html
<sf-slider-range aria-label="볼륨" value="30"></sf-slider-range>
```

`<sf-slider-range>`에 지정한 `aria-label` 또는 `aria-labelledby`는 손잡이에 전달됩니다. `min`와 `max`는 눈금 범위이며 기본값은 0과 100입니다. `value`은 현재 값입니다. 손잡이가 두 개면 숫자 두 개를 쉼표로 구분합니다. 범위를 벗어난 값은 가까운 경계값에 맞춥니다.

## 변형

### 단일 값과 범위

`value`, `multiple`, `margin` • [참조 문서](#속성)

`value`에 숫자 두 개를 넣거나 `multiple` 속성을 지정하면 하한과 상한 손잡이가 생깁니다. `margin`은 두 손잡이 사이의 최소 간격입니다. `lower-label`와 `upper-label`로 각각의 접근성 이름을 지정합니다.

:::example {id="smart-components/range-slider/handles" label="손잡이 하나와 두 개"}
:::

### 이름과 값

`label`, `value-display`, `prefix-text`, `suffix` • [참조 문서](#속성)

`label`은 다른 폼 필드의 레이블처럼 슬라이더 위에 표시되며 손잡이의 이름이 됩니다. `value-display`로 값의 표시 방식을 정합니다. 기본 `none`은 숨기되 손잡이가 값을 읽고, `text`는 이름 행 끝에 숫자를 표시하고, `tooltip`는 드래그 중이거나 키보드 포커스가 있을 때 손잡이 위에 말풍선을 표시합니다. `prefix-text`과 `suffix`로 단위를 추가합니다.

:::example {id="smart-components/range-slider/labels" label="이름과 값"}
:::

### 최솟값·최댓값 입력란

`field` • [참조 문서](#속성)

`field`은 트랙 행 끝에 필드 하나를 둡니다. 손잡이가 두 개면 ‘5,000–20,000 RUB’, 하나면 값 하나를 표시합니다. 같은 단계의 폼 필드와 높이가 같아 나란히 배치할 수 있습니다. 수치를 입력하고 `Enter`를 누르거나 포커스를 옮기면 손잡이가 이동합니다. 드래그하면 입력란 값이 바뀝니다.

:::example {id="smart-components/range-slider/field" label="최솟값·최댓값 입력란»"}
:::

### 눈금과 레이블

`ticks`, `scale`, `marks` • [참조 문서](#속성)

`ticks`은 단계가 20개 이하이면 트랙의 각 단계에 점을 찍습니다. `scale`는 트랙 아래 양 끝에 레이블을 표시합니다. `marks`은 지정한 값마다 레이블을 붙입니다(`"1:나쁨,3:보통,5:좋음"`).

:::example {id="smart-components/range-slider/ticks" label="눈금과 레이블"}
:::

### 트랙 채우기

`connect` • [참조 문서](#속성)

`connect`은 채움 구간입니다. 손잡이가 하나면 기본 `lower`는 최솟값부터 손잡이까지 채웁니다. `upper`은 ‘최소 얼마 이상’처럼 손잡이부터 최댓값까지 채웁니다. 손잡이가 두 개면 그 사이를 채우며 `connect="false"`는 채움을 숨깁니다.

:::example {id="smart-components/range-slider/connect" label="트랙 채우기"}
:::

### 단계와 정밀도

`step`, `page-step`, `precision` • [참조 문서](#속성)

`step`은 이동 간격이며 생략하면 연속적으로 바뀝니다. `page-step`는 `PageUp`과 `PageDown`로 이동할 거리이며 기본 10단계입니다. `precision`는 소수 자릿수로, 생략하면 `step`에 따릅니다. 천 단위는 페이지 언어 관례대로 구분합니다(예: 한국어 ‘20,000’).

:::example {id="smart-components/range-slider/step" label="단계와 정밀도"}
:::

## 상태

### 사용 불가

`disabled` • [참조 문서](#속성)

`disabled`은 슬라이더를 비활성화합니다. 코드에서는 `setDisabled()`로 같은 동작을 수행합니다.

:::example {id="smart-components/range-slider/state-disabled" label="비활성 슬라이더"}
:::

### 읽기 전용

`readonly` • [참조 문서](#속성)

`readonly`은 읽기 전용입니다. 필드 높이의 옅은 테두리와 회색 손잡이 및 채움으로 표시됩니다. 손잡이는 `Tab` 순서에 남아 값을 읽습니다.

:::example {id="smart-components/range-slider/readonly" label="읽기 전용"}
:::

## 동작

### 값과 이벤트

손잡이를 놓거나 트랙을 클릭하거나 키보드로 손잡이를 이동하면 `change` 이벤트가 버블링됩니다. `event.detail`는 다음 값을 포함합니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `value` | 숫자 하나 또는 두 손잡이의 숫자 두 개를 담은 배열 |
| `values` | 모든 손잡이의 값 배열 |
| `handleCount` | 손잡이 수(1 또는 2) |
| `handle` | 조절한 손잡이의 0부터 시작하는 번호 |

코드에서 설정한 값은 `change` 이벤트로 간주되지 않습니다. 드래그하는 동안 값이 계속 바뀌며 `onUpdateValue(handler)`는 단계마다 현재 값을 첫 번째 인수로 하여 핸들러를 호출합니다.

:::example {id="smart-components/range-slider/range" label="가격 범위"}
:::

### 코드와 폼에서 값 사용하기

`value` 프로퍼티는 현재 값을 문자열로 반환하며 손잡이가 두 개이면 쉼표로 구분합니다. 값을 대입하거나 `setValue()`을 호출할 때 문자열, 숫자 또는 배열을 사용할 수 있습니다. `value` 속성은 손잡이 값을 반영합니다.

`name`을 지정하면 슬라이더 값도 폼과 함께 제출됩니다. 손잡이가 하나면 숫자 하나, 두 개이면 같은 이름의 항목 두 개(`price=5000&price=20000`)를 보냅니다. 비활성 슬라이더는 제출하지 않습니다.

```js
const price = document.querySelector('sf-slider-range[name="price"]');
price.addEventListener('change', (event) => {
  console.log(event.detail.values);
});
price.setValue([10000, 30000]);
```

### 키보드 조작

방향키는 한 단계 이동하고 `PageUp`과 `PageDown`는 `page-step`만큼 이동합니다. `Home`와 `End`는 허용된 양 끝값으로 이동합니다. `keyboard="false"`는 키보드 제어를 끕니다. 다른 입력 방법이 없으면 키보드 제어를 유지하세요.

## 접근성

- `<sf-slider-range>`에 표시 레이블 `label` 또는 `aria-label`로 이름을 지정하면 손잡이에 전달됩니다. 두 손잡이의 이름은 `lower-label`와 `upper-label`에서 각각 지정하세요.
- 각 손잡이는 `slider` 역할을 가진 별도의 `Tab` 정지점입니다. `prefix-text` 및 `suffix`를 포함한 현재 값과 다른 손잡이를 고려한 허용 범위를 읽습니다.
- 방향키로 한 단계씩, `Home`과 `End`로 허용된 끝값으로 이동합니다. `keyboard="false"`으로 키보드 제어를 끌 수 있지만 다른 입력 방법이 없으면 켜 두세요.
- RTL 환경에서는 최솟값이 오른쪽에 있습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `min` | 숫자 | `0` | — | — |
| `max` | 숫자 | `100` | — | — |
| `start` | 문자열 | 비어 있음 | — | — |
| `multiple` | 예/아니요 | 아니요 | — | — |
| `step` | 숫자 | — | — | — |
| `page-step` | 숫자 | — | — | PageUp, PageDown 및 Shift+방향키 이동량입니다. 생략하면 sf-input-quantity처럼 10단계입니다. |
| `ticks` | 예/아니요 | 아니요 | — | 단계 수가 20 이하이면 각 위치에 점을 표시합니다. 슬라이더 배경과 같은 색으로 트랙을 파낸 것처럼 표시합니다. |
| `scale` | 예/아니요 | 아니요 | — | 트랙 아래에 양 끝값(min 및 max)을 슬라이더 언어의 숫자 형식으로 표시합니다. |
| `marks` | 문자열 | 비어 있음 | — | 트랙 아래 지정값에 붙일 레이블입니다. ‘값:텍스트’를 쉼표로 구분합니다(‘1:나쁨,3:보통,5:좋음’). 텍스트를 생략하면 숫자를 표시합니다. 양 끝 레이블을 대체합니다. |
| `field` | 예/아니요 | 아니요 | — | 범위 입력란입니다(C80, C202, C261). 슬라이더 자체 너비가 26rem 이상이면 트랙 끝에 ‘5,000–20,000 RUB’ 또는 숫자 하나를 표시합니다. 더 좁으면 트랙 아래에 전체 너비로 ‘최소’와 ‘최대’ 필드를 둡니다. 각 숫자가 잘리지 않으며 한 줄에 둘 다 들어가지 않으면 두 번째 필드를 다음 줄에 놓습니다(C261). 단위는 ‘가격, RUB’처럼 이름에 붙입니다. 필드 높이는 크기 단계를 따릅니다. 단위를 포함하거나 생략해 값을 입력한 뒤 Enter를 누르거나 포커스를 옮기면 손잡이가 이동하며 드래그하면 필드 값도 바뀝니다. 이름 행 끝의 값은 숨깁니다. |
| `margin` | 문자열 | 비어 있음 | — | — |
| `connect` | 문자열 | 비어 있음 | — | — |
| `keyboard` | 예/아니요 | 예 | — | — |
| `label` | 문자열 | 비어 있음 | — | 필드 레이블처럼 슬라이더 위에 표시할 이름입니다. aria-label, aria-labelledby, lower-label/upper-label이 없으면 손잡이 이름이 됩니다. 2027-01-01까지는 none, text, tooltip 값이 이전과 같이 value-display를 설정합니다. |
| `hint` | 문자열 | 비어 있음 | — | sf-input의 `hint`처럼 필드 아래에 놓는 도움말입니다(C153). 값보다 한 단계 작고 보조색을 사용하며 각 손잡이와 최소·최대 입력란의 설명(`aria-describedby`)이 됩니다. |
| `help` | 문자열 | 비어 있음 | — | sf-input의 `help`처럼 레이블 뒤 물음표(sf-help-mark, 모양 C133)를 통해 여는 설명입니다(C153 (8)). 레이블과 같이 값보다 한 단계 작고 레이블 행 높이를 유지합니다. 물음표는 손잡이 이름에 포함되지 않습니다. |
| `value-display` | 문자열 | `none` | `none`, `text`, `tooltip` | 값을 숨기거나(각 손잡이는 여전히 값을 읽음), 이름 행 끝에 텍스트로, 또는 드래그 및 키보드 포커스 중에 손잡이 위 말풍선으로 표시합니다. 이전 이름 label은 2027-01-01까지 지원합니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 공통 폼 필드 크기 단계입니다. 슬라이더 행은 컨트롤 높이(32/40/48px, 모바일 28/36/44px), 손잡이는 20/24/28px입니다. |
| `prefix-text` | 문자열 | 비어 있음 | — | — |
| `suffix` | 문자열 | 비어 있음 | — | — |
| `lower-label` | 문자열 | 비어 있음 | — | — |
| `upper-label` | 문자열 | 비어 있음 | — | — |
| `precision` | 정수 | — | 0~20 | 표시 및 음성 안내의 소수 자릿수입니다. 생략하면 sf-input-quantity처럼 `step`에서 가져옵니다(0.5는 한 자리). 단계에 맞지 않는 반올림을 피하려고 단계보다 적은 소수 자릿수는 사용하지 않습니다. 이전 이름 `decimals`은 2027-01-01까지 지원합니다. |
| `grouping` | 예/아니요 | 예 | — | 페이지 언어의 천 단위 구분 방식을 따릅니다(예: ‘20,000’). 연도나 코드에는 `grouping="false"`로 구분 없이 숫자를 나열합니다. |
| `locale` | 문자열 | 비어 있음 | — | 값을 표시하는 언어입니다. 생략하면 페이지 언어(`lang`)를 따릅니다. 예를 들어 러시아어 페이지에서는 ‘2,5 kg’에 해당하는 현지 형식으로 읽습니다. |
| `tooltip-position` | 문자열 | 비어 있음 | — | 드래그할 때 값 말풍선을 둘 위치입니다. top(기본값) 또는 bottom입니다. |
| `label-position` | 문자열 | 비어 있음 | — | — |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `readonly` | 예/아니요 | 아니요 | — | 읽기 전용입니다. 필드 높이의 밝은 테두리, 중립색 손잡이와 채움으로 표시합니다. 손잡이는 포커스를 받고 aria-readonly와 값을 전달하며 키보드 및 포인터 조작으로 바뀌지 않습니다. 값은 폼과 함께 제출됩니다. |
| `name` | 문자열 | 비어 있음 | — | 폼 제출 시 사용할 이름입니다. 숫자 하나, 또는 두 손잡이이면 같은 이름으로 두 값(price=5000&price=20000)을 제출합니다. 비활성 상태에서는 제출하지 않습니다. |
| `value` | 문자열 | 비어 있음 | — | — |
| `aria-label` | 문자열 | 비어 있음 | — | — |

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
| `getSliderRoot()` | 객체 또는 비어 있음 | 내부 슬라이더 루트(.sf-range-slider)를 반환합니다. 렌더링 전이면 null입니다. |
| `getValue()` | 숫자, 목록 또는 빈 값 | 현재 값을 반환합니다. 손잡이가 하나면 숫자, 두 개면 숫자 두 개의 배열, 생성 전이면 null입니다. |
| `setValue(nextValue: number\|string\|array)` | 객체 | 코드에서 숫자, 쉼표로 구분한 문자열 또는 배열로 값을 설정합니다. multiple을 명시하지 않으면 값에 따라 손잡이 수가 정해집니다. range, step, margin에 맞춘 값이 value 속성에 반영됩니다. change는 보내지 않습니다. |
| `setDisabled(nextValue?: boolean)` | 객체 | disabled 속성을 추가하거나 제거한 뒤 다시 그립니다. |
| `setState(nextState: object)` | 객체 | value는 setValue, disabled는 setDisabled로 적용하고 multiple은 손잡이 수를 명시합니다. 그 밖의 키는 kebab-case 속성으로 기록합니다. false, null, undefined 또는 빈 값은 제거하고 true는 빈 속성을 추가합니다. |
| `onUpdateValue(handler: function, options?: object\|boolean)` | 객체 | sf-range-slider-update 핸들러를 등록합니다. (value, detail, event)로 호출하며 함수가 아니면 무시합니다. |
| `onSliderUpdate(handler: function, options?: object\|boolean)` | 객체 | onUpdateValue와 같습니다. |
| `onChange(handler: function, options?: object)` | — | 확정된 값의 change 이벤트에 handler(value, detail, event)를 연결합니다. 태그를 반환합니다. |
| `onSliderChange(handler: function, options?: object\|boolean)` | 객체 | 정식 이벤트 이름 change를 구독하는 onChange와 같습니다. |
| `onSet(handler: function, options?: object\|boolean)` | 객체 | sf-range-slider-set 핸들러를 등록합니다. (value, detail, event)로 호출하며 함수가 아니면 무시합니다. |
| `onSliderSet(handler: function, options?: object\|boolean)` | 객체 | onSet과 같습니다. |
| `onStart(handler: function, options?: object\|boolean)` | 객체 | sf-range-slider-start 핸들러를 등록합니다. (value, detail, event)로 호출하며 함수가 아니면 무시합니다. |
| `onSliderStart(handler: function, options?: object\|boolean)` | 객체 | onStart와 같습니다. |
| `onEnd(handler: function, options?: object\|boolean)` | 객체 | sf-range-slider-end 핸들러를 등록합니다. (value, detail, event)로 호출하며 함수가 아니면 무시합니다. |
| `onSliderEnd(handler: function, options?: object\|boolean)` | 객체 | onEnd와 같습니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `change` | `{ values: array, value: object, handleCount: number, handle: number }` | 사용자가 손잡이를 놓거나 클릭하거나 키를 눌러 값을 선택했습니다. `detail`에 `values`, `value`, `handleCount`, `handle`가 있습니다. 코드에서 값을 지정하면 이 이벤트는 발생하지 않습니다. 사용자 선택은 이 이벤트를 구독하세요. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-slider-range>`, 계약 `smart.slider-range` 버전 `1.8.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 슬라이더로 읽힙니다. 레이블 또는 `aria-label`이 필요합니다. 키보드에서는 `Tab`, `←`, `→`, `↑`, `↓`, `PageUp`, `PageDown`, `Home`, `End`을 사용합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/slider-range` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-slider-range` |

## 함께 보기

- [수량](/ko/smart/forms/quantity/)은 ‘−’와 ‘+’ 버튼으로 정확한 숫자를 조절합니다.
- [텍스트 필드](/ko/smart/forms/inputs/)은 눈금 옆에서 정확한 숫자를 직접 입력할 때 사용합니다.
- [클래스로 구성한 범위 슬라이더](/ko/components/forms/range-slider/)은 정적 마크업에서 사용하는 같은 슬라이더입니다.
