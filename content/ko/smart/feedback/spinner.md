---
title: "스피너"
description: "회전하는 원호와 레이블로 남은 시간을 알 수 없는 작업의 대기 상태를 표시합니다."
---

# 스피너

:badge[sf-spinner]{value=1.5.4 variant=outline scheme=on-surface size=1/2}

스피너는 서버 요청이나 보고서 준비처럼 진행 중이지만 남은 시간을 알 수 없는 작업을 표시합니다. 완료 비율을 알면 [진행 막대](/ko/smart/feedback/progress-bar/)를, 표시할 콘텐츠의 배치를 알면 [스켈레톤](/ko/smart/feedback/skeleton/)를 사용하세요. 스피너는 SIMAI Framework의 공통 로딩 표시기로, [버튼](/ko/smart/actions/buttons/#로딩) 및 [아이콘 버튼](/ko/smart/actions/icon-buttons/#로딩)도 `loading` 상태에서 같은 스피너를 표시합니다.

같은 형태를 클래스로 구현하려면 [스피너](/ko/components/feedback/spinner/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/spinner/overview" label="레이블이 있는 스피너"}
:::

## 마크업

대기 중인 스피너에 `infinite`와 레이블을 지정하세요.

```html
<sf-spinner infinite label="목록 업데이트 중"></sf-spinner>
```

대기 시간을 알 수 없을 때는 `infinite`를 지정하세요. 페이지에 스피너가 있는 동안 애니메이션이 반복됩니다. 생략하면 한 번 회전하고 멈춥니다.

`label`는 표시기 아래에 보이는 레이블입니다. ‘목록 업데이트 중’처럼 진행 중인 작업을 구체적으로 적으세요. `label`를 생략하거나 빈 값으로 지정하면 러시아어 페이지에는 ‘로딩 중…’에 해당하는 러시아어 문구가, 다른 언어에는 ‘Loading…’이 표시됩니다. 따라서 `<sf-spinner>` 스피너에는 항상 레이블이 있습니다.

스피너는 원 둘레의 약 3분의 1을 차지하는 일정한 길이의 원호가 초당 한 바퀴씩 고르게 회전하는 형태입니다. 이전 `kind` 값(`breathing`, `comet`, `dots`), 점 관련 속성 `dots`, `filled`, `direction` 및 페이지의 `data-sf-spinner`는 2027년 1월 1일까지 같은 원호로 표시됩니다. 새 마크업에는 이 값을 쓰지 마세요. Framework가 페이지 로딩 시 표시하는 SIMAI 로고 시작 화면과 스피너는 별개입니다. 클래스 기반 마크업은 [스피너](/ko/components/feedback/spinner/#마크업)를 참고하세요.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`는 공통 크기 척도의 단계로 `1/3`, `1/2`, `1`(기본값), `2`, `3` 중 하나입니다. 각 단계의 지름과 선 두께는 같은 크기의 `sf-button` 아이콘과 일치하므로 버튼 옆이나 버튼 아이콘 자리에 그대로 배치할 수 있습니다.

| `size` | 좁은 화면에서의 지름 | 너비가 60rem를 넘는 화면에서의 지름 |
|:---|:---|:---|
| `1/3` | 16 | 16 |
| `1/2` | 16 | 20 |
| `1` | 20 | 24 |
| `2` | 24 | 28 |
| `3` | 24 | 36 |

옆에 있는 요소와 같은 크기를 선택하세요. 영역 전체의 대기 상태를 표시할 때는 `2` 또는 `3`가 적합합니다.

:::example {id="smart-components/spinner/sizes" label="크기"}
:::

### 색상

단독 스피너와 그 아래 레이블에는 주변 텍스트보다 옅은 `on-surface-variant` 색을 사용합니다. 상위 요소의 텍스트 색을 변경해도 바뀌지 않습니다. 버튼, 아이콘 버튼, 배지, 모달 창 안에서는 해당 요소의 색을 따릅니다. 렌더링된 요소에 색상 유틸리티(`root-class="color-primary"`)를 적용하거나 `<sf-spinner>` 또는 상위 요소에 `--sf-spinner-color` 변수를 지정해 색을 변경할 수 있습니다. 배경색이 있는 영역에서는 회색 원호가 잘 보이지 않으므로 `root-class="color-on-primary"`처럼 그 영역의 텍스트 색을 지정하세요.

:::example {id="smart-components/spinner/color" label="스피너 색상"}
:::

### 스크린 리더 전용 레이블

`label-hidden` • [참조 문서](#속성)

`label-hidden`는 화면에서 레이블을 숨기지만 표시기의 접근 가능한 이름으로 유지합니다. 스크린 리더는 ‘주문 불러오는 중’이라고 읽고 화면에는 고리만 표시됩니다. 버튼이나 표 행 등 근처에 로딩 대상이 이미 적혀 있을 때 사용하세요.

:::example {id="smart-components/spinner/label-hidden" label="레이블 표시 및 숨기기"}
:::

## 동작

### 표시 지연

`delay` • 기본값 `1000` • [참조 문서](#속성)

`delay`밀리초(기본값 1초)가 지나면 스피너가 나타납니다. 그 전에 응답이 오면 표시하지 않으므로 화면이 깜박이지 않습니다. `delay="0"`로 설정하면 바로 나타납니다. ‘불러오기’를 누르면 왼쪽 스피너는 1초 뒤에, 오른쪽은 즉시 나타납니다.

:::example {id="smart-components/spinner/delay" label="표시 지연"}
:::

### 코드에서 생성하기

영역에 데이터를 불러올 때 코드에서 스피너를 생성하고 응답을 받으면 제거합니다.

```js
const spinner = await SF.createAsync('spinner', {
  infinite: true,
  announce: true,
  label: '보고서 준비 중',
});
report.setAttribute('aria-busy', 'true');
report.append(spinner);
```

‘보고서 준비’를 누르세요. 영역에 `aria-busy="true"`가 설정되고, `announce`가 있는 스피너는 `role="status"`가 되어 화면 낭독기가 ‘보고서를 준비하는 중’을 한 번 읽습니다. 로그에 역할과 레이블이 표시되고, 3초 뒤 스피너 자리에 보고서가 나타납니다.

:::example {id="smart-components/spinner/announce" label="대기 알림" preview=sandbox log_console=true log_open=false}
:::

## 접근성

- 레이블은 일반 텍스트로 읽힙니다. 스피너가 나타났을 때 스크린 리더가 레이블을 알리도록 하려면 `announce`를 지정하세요. 요소에 `role="status"` 및 `aria-live="polite"`가 적용됩니다. 목록의 스피너마다 알리는 대신 대기 영역별로 한 번만 알리세요.
- 데이터 대기 영역에 `aria-busy="true"`를 설정하고 로딩이 끝나면 이 속성과 스피너를 제거하세요.
- 스피너는 포커스를 받지 않습니다. 요청하는 동안 버튼 자체를 스피너로 교체하지 말고 버튼을 비활성화한 뒤 그 옆이나 내부에 스피너를 표시하세요.
- 시스템에서 동작 줄이기를 설정하면 원호가 회전하지 않고 고리 전체가 스피너 색의 32% 농도로 표시됩니다. 정지한 원호를 진행률로 오인하는 것을 방지합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/3`, `1/2`, `1`, `2`, `3` | 각 크기 단계에서 표시기는 같은 크기 버튼의 아이콘과 치수가 일치하므로 아이콘 자리에 넣을 수 있습니다. |
| `label` | 문자열 | — | — | 비워 두면 페이지 언어에 맞는 텍스트를 사용합니다(영어는 ‘Loading…’). |
| `delay` | 정수 | `1000` | 0 이상 | 표시기를 보여 주기까지 기다릴 시간(밀리초)입니다. 더 빨리 끝나면 표시하지 않으며 0이면 즉시 표시합니다. data-delay로 지정하고 생략하면 스타일의 기본값인 1초를 적용합니다. |
| `label-hidden` | 예/아니요 | 아니요 | — | 화면에는 고리만 표시하고 레이블은 스크린 리더가 읽는 이름과 announce가 알리는 문구로 유지합니다. `label=""`은 두 경우 모두 기본 문구를 사용합니다. |
| `kind` | 문자열 | 비어 있음 | 빈 값, `arc` | 모양은 원호 한 종류입니다. 이전 값 breathing, comet, dots 및 페이지의 data-sf-spinner는 2027-01-01까지 원호로 표시됩니다. |
| `infinite` | 예/아니요 | 아니요 | — | — |
| `announce` | 예/아니요 | 아니요 | — | — |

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
| `refreshSpinner()` | 객체 | 연결된 로딩 표시기의 루트를 현재 설정으로 다시 그립니다. 연결 전에는 동작하지 않습니다. |
| `getSpinnerRoot()` | 객체 또는 비어 있음 | 내부 로딩 표시기 루트(.sf-loader-container)를 반환합니다. 렌더링 전에는 null을 반환합니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-spinner>`, 계약 `smart.spinner` 버전 `1.5.4` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 상태 메시지로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/spinner` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-spinner` |

## 함께 보기

- [스피너](/ko/components/feedback/spinner/) — 클래스로 구현한 스피너.
- [진행 막대](/ko/smart/feedback/progress-bar/) — 완료 비율을 알 수 있는 작업의 진행 상태.
- [스켈레톤](/ko/smart/feedback/skeleton/) — 앞으로 표시할 콘텐츠의 자리표시자.
- 레시피: [‘페이지의 첫 화면’](/ko/recipes/progress/first-paint/)
