---
title: "진행 링"
description: "도구 모음, 행, 아바타 둘레에 컨트롤 크기의 고리로 완료 비율을 표시합니다."
---

# 진행 링

:badge[sf-progress-ring]{variant=outline scheme=on-surface size=1/2} :badge[1.8.0]{variant=outline scheme=on-surface size=1/2}

진행률 링은 0~100의 값을 컨트롤 크기의 고리로 나타냅니다. 도구 모음, 사이드바, 아바타 둘레에 배치할 수 있습니다. 페이지 본문에서 장시간 작업을 표시하려면 [진행 막대](/ko/smart/feedback/progress-bar/)를, 진행 중이라는 사실만 알릴 수 있으면 [스피너](/ko/smart/feedback/spinner/)를 사용하세요.

같은 형태를 클래스로 구현하려면 [진행 링](/ko/components/feedback/progress-ring/)을 참고하세요. 이 요소도 해당 컴포넌트의 클래스를 사용하며 JavaScript 없는 정적 마크업에도 적용할 수 있습니다.

## 예제

:::example {id="smart-components/progress-ring/overview" label="파일 업로드"}
:::

## 마크업

마크업은 `label`와 `value`를 지정한 `<sf-progress-ring>` 태그 하나로 구성합니다. 페이지에서 값과 접근 가능한 이름을 지정하세요.

```html
<sf-progress-ring label="파일 업로드" value="62"></sf-progress-ring>
```

- `value`는 0~100 사이의 백분율입니다. 범위를 벗어난 값은 가장 가까운 경곗값으로 조정합니다.
- `label`는 진행 중인 작업을 나타내는 접근 가능한 이름입니다. 없으면 태그에 직접 설정한 `aria-label`로 링의 이름을 지정합니다.
- `value-text`는 ‘파일 5개 중 3개’와 같은 값 설명입니다. 스크린 리더가 백분율 대신 읽습니다.
- `show-text`는 `2` 크기부터 링 중앙에 백분율을 표시합니다. `1` 이하에서는 중앙에 숫자가 표시되지 않고 포인터를 올리면 어두운 툴팁에 ‘62%’처럼 표시됩니다. 스크린 리더는 계속 `aria-valuenow` 및 `aria-valuetext`에서 값을 읽습니다. ‘100%’처럼 네 글자인 값은 한 단계 작은 글자를 사용합니다. 넓은 화면의 조밀한 영역에서 `2` 크기라면 이 값도 툴팁으로 표시합니다.
- `content` 슬롯은 백분율 대신 중앙을 채웁니다. 중앙 공간에서는 양쪽에 각각 선 두께 2px와 여백 2px를 제외하므로 그림이 선에 닿지 않습니다. 링보다 한 단계 작은 아바타(`1` 링의 `size="1/2"`, `2` 링의 `size="1"`)가 중앙을 정확히 채웁니다.

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`size`는 공통 크기 단계인 `1/2`, `1`(기본값), `2`입니다. 각 단계의 링은 같은 크기 아이콘 버튼 또는 아바타와 외곽 치수가 같아 한 줄에 배치할 수 있습니다.

:::example {id="smart-components/progress-ring/sizes" label="세 가지 크기 단계"}
:::

### 상태

`status` • 기본값 `neutral` • [참조 문서](#속성)

`status`는 `neutral`(기본값), `info`, `success`, `warning`, `error` 등 공통 상태로 의미를 전달합니다. 링은 값으로 상태를 추론하지 않습니다. ‘80%부터 경고’와 같은 임계값은 페이지에서 판단하고 `status`를 지정하세요.

:::example {id="smart-components/progress-ring/statuses" label="다섯 가지 상태"}
:::

### 계수와 측정

`meter` • [참조 문서](#속성)

`meter`는 작업 진행률 대신 사용한 할당량처럼 범위가 정해진 수량을 나타냅니다. 역할이 `progressbar`에서 `meter`로 바뀝니다.

:::example {id="smart-components/progress-ring/meter" label="할당량과 중앙의 아바타"}
:::

## 상태

### 값을 모를 때

`indeterminate` • [참조 문서](#속성)

`indeterminate`는 작업이 진행 중이지만 비율을 모를 때 사용합니다. 스피너의 원호가 링을 따라 움직이고 값은 읽지 않습니다.

:::example {id="smart-components/progress-ring/indeterminate" label="완료 비율을 모르는 준비 작업"}
:::

## 동작

### 스크립트에서 값 지정하기

진행 상황에 따라 `value`를 변경하면 링의 채움과 `aria-valuenow`가 업데이트됩니다. `chunk({done, total})` 동작은 완료한 작업량을 표시합니다. `value`가 `total` 중 `done`의 백분율이 됩니다(`total` 기본값
100) 이며 `applied` 또는 `refused`로 응답합니다.

```js
const ring = document.querySelector('sf-progress-ring');
for (const [index, file] of files.entries()) {
  await upload(file);
  ring.chunk({done: index + 1, total: files.length});
}
ring.setAttribute('status', 'success');
ring.setAttribute('value-text', '업로드한 파일');
```

:::example {id="smart-components/progress-ring/upload" label="파일별 진행 상황" preview=sandbox}
:::

### 이미지 둘레의 링

아바타 둘레의 링은 그림을 그대로 두고 비율을 표시합니다. 링이 역할과 값을 제공하고 슬롯 콘텐츠는 그 옆에 배치되므로 이미지의 고유 이름도 유지됩니다. 버튼 안의 링은 버튼이 이름을 제공하므로 버튼의 이름에 값도 포함하세요.

```html
<button type="button" class="account" aria-label="김안나, 사용량 62 % 한도 기준">
  <sf-progress-ring value="62" meter label="사용량">
    <sf-avatar slot="content" size="1/2" text="안"></sf-avatar>
  </sf-progress-ring>
</button>
```

### 스크립트 없이 사용하기

로드 후 값이 바뀌지 않는 링은 클래스로 작성할 수 있습니다. 컴포넌트 자체도 스크립트가 시작되기 전에는 이 방식으로 표시됩니다. `sf-progress-ring` 블록에 크기 `sf-progress-ring--size-*`와 상태 `sf-progress-ring--success`, `--warning`, `--error` 또는 `--info`를 지정하고 `--sf-progress-ring--value` 변수로 비율(0~100)을 설정합니다. 내부에는 `progressbar` 역할과 스크린 리더용 값을 지정한 `sf-progress-ring-indicator`가 들어가며 선택적으로 스크린 리더에서 숨긴 `sf-progress-ring-content` 텍스트를 넣을 수 있습니다. `sf-progress-ring--indeterminate`는 비율을 모르는 대기 상태를 표시합니다.

```html
<div class="sf-progress-ring sf-progress-ring--size-1" style="--sf-progress-ring--value: 62">
  <span class="sf-progress-ring-indicator" role="progressbar" aria-valuemin="0"
        aria-valuemax="100" aria-valuenow="62" aria-label="파일 업로드"></span>
  <span class="sf-progress-ring-content" aria-hidden="true">62%</span>
</div>
```

클래스로 만든 링은 값을 직접 변경해야 합니다. 변수와 `aria-valuenow`를 모두 업데이트하세요. 비율이 변한다면 `<sf-progress-ring>`를 사용하세요.

:::example {id="smart-components/progress-ring/static" label="클래스로 구현한 링"}
:::

### 외형

공개 변수는 `--sf-progress-ring-size`, `--sf-progress-ring-line-width`(2px), `--sf-progress-ring-gap`(2px), `--sf-progress-ring-fill-color`, `--sf-progress-ring-track-color`, 백분율 텍스트 색인 `--sf-progress-ring-color`입니다. 선과 여백 모두 0을 허용합니다. 값이 바뀔 때 채움이 부드럽게 전환되며 시스템에서 동작 줄이기를 설정하면 정지합니다. 진행률을 모를 때의 원호도 마찬가지입니다.

## 접근성

- 링의 역할은 `progressbar`이며 `meter`를 지정하면 `meter`입니다. `aria-valuemin="0"`, `aria-valuemax="100"`, 현재 값인 `aria-valuenow`를 함께 제공합니다. `indeterminate`일 때는 값이 없습니다.
- `label`는 실행 중인 작업을 나타내는 접근 가능한 이름입니다. `value-text`는 백분율 대신 읽히는 문구입니다.
- 링은 포커스를 받지 않고 키 입력을 처리하지 않습니다. 버튼 안에 있으면 버튼에서 이름을 제공합니다.
- 스크린 리더는 값이 바뀔 때마다 알리지 않으므로 작업 완료나 오류는 `role="status"` 또는 [알림으로 표시](/ko/smart/feedback/alert/)가 있는 별도 텍스트로 알리세요.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `size` | 문자열 | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | 아바타 크기 단계를 따르므로 각 단계의 링은 같은 크기 sf-avatar의 외곽 치수와 같습니다. 넓은 화면에서 1/4~3 단계는 각각 16 / 24 / 32 / 40 / 48 / 56px, 휴대전화에서는 16 / 20 / 28 / 36 / 44 / 52px, 조밀한 영역에서는 16 / 20 / 24 / 32 / 40 / 48px입니다. 1/4는 항상 16px입니다. 따라서 같은 단계의 아바타 자리에 링을 놓고 한 단계 작은 아바타를 안에 배치할 수 있습니다. 넓은 화면에서는 1/3부터, 휴대전화와 조밀한 영역에서는 1/2부터 가능합니다(후자의 1/3은 20px이며 중앙 공간은 12px). 1/4보다 작은 아바타 단계는 없습니다. 3은 페이지의 빈 상태 아이콘 원에도 쓰입니다. 백분율은 1부터 표시합니다. |
| `value` | 숫자 | `0` | 0~100, 패턴 `^(?:100\|[1-9]?[0-9])(?:\.[0-9]+)?$` | 0~100 사이의 백분율입니다. 범위를 벗어난 값은 가장 가까운 경곗값으로 조정합니다. |
| `status` | 문자열 | 비어 있음 | 빈 값, `neutral`, `info`, `success`, `warning`, `error` | 공통 상태 어휘를 사용해 값의 의미를 표시합니다. 빈 값(기본값)은 테마의 primary, neutral은 sf-dot 및 sf-badge와 같은 회색을 쓰며 info, success, warning, error는 각각의 의미 색을 사용합니다. 이전 값 primary도 기본값과 같은 의미로 허용합니다. warning-at 또는 error-at이 지정되면 지정한 상태와 도달한 임계값 중 더 심각한 쪽을 사용합니다. |
| `warning-at` | 숫자 | — | 0~100 | 경고로 바뀌는 백분율 임계값입니다. 예를 들어 warning-at이 80이면 디스크 사용률 83%에서 경고를 표시합니다. 페이지가 임계값을 정하고 컴포넌트는 값만 비교합니다. 생략하면 임계값이 없습니다. |
| `error-at` | 숫자 | — | 0~100 | 오류로 바뀌는 백분율 임계값입니다. 예를 들어 error-at이 80이면 디스크 사용률 83%에서 오류를 표시합니다. 페이지가 임계값을 정하고 컴포넌트는 값만 비교합니다. 생략하면 임계값이 없습니다. 두 임계값을 모두 설정할 때는 warning-at보다 크게 지정하세요. |
| `indeterminate` | 예/아니요 | 아니요 | — | 값을 모르면 원호가 링을 따라 움직이고 숫자는 표시하지 않습니다. |
| `meter` | 예/아니요 | 아니요 | — | 사용한 할당량처럼 범위가 정해진 수량을 표시합니다. 역할은 `progressbar` 대신 `meter`가 됩니다. |
| `show-text` | 예/아니요 | 아니요 | — | `2` 크기부터 중앙에 백분율을 표시합니다. `1`까지는 링의 툴팁에 값을 표시합니다. ‘100%’처럼 네 글자인 값은 `2` 및 `3` 크기에서 한 단계 작은 글자를 사용합니다. 넓은 화면의 조밀한 영역에서 `2` 크기이면 중앙 값을 그리지 않고 `1` 이하와 마찬가지로 툴팁에 표시합니다. 슬롯 콘텐츠를 지정하면 중앙 숫자 대신 해당 콘텐츠가 표시됩니다. |
| `label` | 문자열 | 비어 있음 | — | 접근 가능한 이름입니다. 생략하면 태그에 지정한 `aria-label`가 링의 이름이 됩니다. |
| `value-text` | 문자열 | 비어 있음 | — | ‘파일 5개 중 3개’ 같은 값 설명입니다. 백분율 대신 읽습니다. |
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
| `chunk(args: object)` | 객체 | 작업의 완료량(`chunk {done, total}`)을 표시합니다. `value`는 `total` 중 `done`의 백분율이 되며 `total`의 기본값은 100입니다. `chunk({done, total})` 또는 `chunk(done, total)`를 받습니다. |

### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-progress-ring>`, 계약 `smart.progress-ring` 버전 `1.8.0` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 계량기로 읽습니다. 레이블 또는 `aria-label`가 필요합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-ring` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-ring` |

## 함께 보기

- [진행 막대](/ko/smart/feedback/progress-bar/) — 본문에 표시할 장시간 작업의 진행률 막대.
- [단계형 진행 표시](/ko/smart/feedback/progress-scale/) — 백분율 대신 큰 단위의 눈금 표시.
- [스피너](/ko/smart/feedback/spinner/) — 비율을 모르고 링을 배치할 공간이 없는 경우.
- 레시피: [‘진행률을 표시하는 파일 업로드’](/ko/recipes/progress/file-upload-progress/)
