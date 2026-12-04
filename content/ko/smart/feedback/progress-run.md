---
title: "실행 진행 상황"
description: "장시간 작업의 단계별 상태와 시간, 출력, 결과를 보여 주고 취소, 다시 시도, 숨기기 작업을 제공합니다."
---

# 실행 진행 상황

:badge[sf-progress-run]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

사이트 생성, 업데이트, 백업과 복원, 가져오기, 게시, 패키지 설치 등 장시간 작업의 진행 상황을 사용자에게 보여 줍니다. 단계별 상태와 시간, 접을 수 있는 출력 패널, 작업이 끝난 뒤의 결과, ‘취소’, ‘다시 시도’, ‘숨기기’ 버튼을 제공합니다.

단계 없이 막대만 표시하려면 [진행률 막대](/ko/smart/feedback/progress-bar/)를, 사용자가 직접 진행하는 단계에는 [단계 표시기](/ko/smart/navigation/steps/)를 사용하세요.

## 예제

작업은 자동으로 진행됩니다. ‘취소’를 누르고 ‘다시 시도’를 선택한 뒤 작업이 끝나면 ‘숨기기’를 누르세요. 예제 아래 로그에 이벤트가 표시됩니다.

:::example {id="smart-components/progress-run/overview" label="사이트 만들기" preview=sandbox log_console=true log_open=false}
:::

## 마크업

서버에서 출력하는 JSON 블록이나 `steps` 속성으로 단계 목록을 전달하세요.

```html
<sf-progress-run label="‘우리 동네 그릇가게’ 사이트 만들기" cancelable retryable hideable>
  <script type="application/json" data-sf-settings>
    {"steps": [
      {"id": "dns", "title": "주소", "state": "done", "duration": 1200},
      {"id": "files", "title": "사이트 파일", "state": "running", "started": "2026-11-07T09:00:00Z"},
      {"id": "ssl", "title": "인증서", "state": "waiting"}
    ]}
  </script>
</sf-progress-run>
```

단계 필드는 다음과 같습니다.

| 필드 | | 값 |
|:---|:---|:---|
| `id` | 필수 | 호스트가 단계를 수정할 때 사용하는 이름입니다. |
| `title` | 필수 | 단계 제목입니다. |
| `state` | | `waiting`, `running`, `done`, `failed`, `skipped` 중 하나입니다. 그 밖의 값은 `waiting`로 처리합니다. |
| `text` | | 제목 아래에 표시할 문구입니다. |
| `started`, `finished` | | 단계의 시작 및 종료 시각입니다(ISO 8601). |
| `duration` | | 단계의 소요 시간(밀리초)입니다. 없으면 `finished`에서 `started`를 뺍니다. |

단계 시간은 `분:초`로 표시하고 한 시간을 넘으면 `시:분:초`로 표시합니다. 진행 중인 단계에 `started`가 있으면 매초 경과 시간을 갱신합니다.

`label`는 작업 제목이자 영역 이름입니다. 생략하면 러시아어 페이지에는 ‘진행 상황’에 해당하는 문구가, 그 밖의 페이지에는 ‘Progress’가 표시됩니다.

컴포넌트는 작업을 직접 실행하거나 주기적으로 조회하지 않습니다. 호스트가 단계를 지정하고 출력을 추가하며 ‘취소’, ‘다시 시도’, ‘숨기기’ 요청을 처리합니다. 이를 감싸는 서랍 패널이나 확인 창은 페이지에서 구성합니다.

```js
const run = document.querySelector('sf-progress-run');
job.on('output', (text) => run.chunk({text}));
job.on('step', ({id, state, duration}) => run.step({id, state, duration}));
run.addEventListener('sf-progress-run-cancel', () => job.cancel());
run.addEventListener('sf-progress-run-retry', () => job.start());
```

## 변형

### 크기

`size` • 기본값 `1` • [참조 문서](#속성)

`1`는 페이지용, `1/2`는 좁은 서랍 패널용입니다. 단계 제목, 텍스트, 시간, 출력, 버튼의 크기가 달라집니다.

:::example {id="smart-components/progress-run/sizes" label="크기 1 및 1/2" preview=sandbox}
:::

## 상태

### 완료, 실패, 취소

`run-state`, `result-text` • 기본값 `auto` • [참조 문서](#속성)

`run-state="auto"`에서는 각 단계로 작업 상태를 판단합니다. 한 단계라도 실패하면 실패, 진행 중인 단계가 있으면 실행 중, 모든 단계를 완료하거나 건너뛰면 완료, 그 밖에는 대기입니다. `cancelled`는 실제 작업을 중단한 호스트만 설정합니다. 화면에 표시한 상태는 호스트가 `data-state` 속성에서 읽을 수 있습니다.

`result-text`는 작업 종료 후 표시할 결과입니다. 성공 시 ‘사이트를 만들었습니다’, 실패 시 실패 원인을 지정하세요. 생략하면 ‘완료’, ‘실패’, ‘취소됨’ 중 하나가 표시됩니다.

:::example {id="smart-components/progress-run/states" label="완료, 실패 및 취소 상태" preview=sandbox}
:::

### 버튼

`cancelable`, `retryable`, `hideable` • [참조 문서](#속성)

`cancelable`는 실행 중에 ‘취소’, `retryable`는 실패하거나 취소된 뒤 ‘다시 시도’, `hideable`는 종료 후 ‘숨기기’를 표시합니다. 페이지 첫 번째 예제에서 세 작업을 사용해 볼 수 있습니다.

:::example {id="smart-components/progress-run/buttons" label="취소, 다시 시도, 숨기기" preview=sandbox}
:::

## 동작

### 출력

`output`, `output-open`, `output-label`, `file-name` • [참조 문서](#속성)

`output`는 마크업을 포함하지 않는 일반 텍스트 출력입니다. `chunk({text})`로 추가하고 `clear()`으로 지웁니다. ‘출력’ 버튼으로 패널을 열고 닫으며 오류가 발생한 경우처럼 페이지가 `output-open`로 열 수도 있습니다. 출력의 끝을 보고 있을 때만 새 줄을 따라 스크롤합니다. 위로 스크롤해 둔 경우 위치가 유지됩니다. 마지막 500,000자까지 보관하며 초과한 줄은 처음부터 줄 단위로 제거합니다.

복사 버튼으로 출력을 복사하거나 다운로드할 수 있습니다. 다운로드를 누르면 `{fileName}`를 담은 `sf-progress-run-download`를 보냅니다. 이벤트를 취소하지 않으면 브라우저가 텍스트를 `file-name`라는 이름으로 저장합니다. 전체 로그를 보유한 페이지는 이벤트를 취소하고 자체 파일을 제공할 수 있습니다. 패널을 열거나 닫으면 `{open}`를 담은 `sf-progress-run-toggle`를 보냅니다.

:::example {id="smart-components/progress-run/output" label="출력" preview=sandbox log_console=true log_open=false}
:::

### 코드에서 단계 변경하기

`step({id, state, text, started, finished, duration})`는 한 단계의 필드를 전달된 값으로 변경합니다. 호스트가 전체 목록을 새로 지정할 때까지 변경을 유지합니다. 알 수 없는 `id`에 대해서는 `{reason: 'missing'}`로 거부합니다. 페이지 첫 예제가 이 방식으로 단계를 진행합니다.

### 이벤트

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-progress-run-cancel` | `{}` | ‘취소’를 눌렀습니다. 호스트가 작업을 중단하고 `run-state="cancelled"`를 설정합니다. |
| `sf-progress-run-retry` | `{}` | ‘다시 시도’를 눌렀습니다. 호스트가 작업을 다시 시작하고 단계를 설정합니다. |
| `sf-progress-run-close` | `{reason: 'close'}` | ‘숨기기’를 눌렀습니다. 이벤트가 취소되지 않으면 호스트가 작업을 제거하거나 이를 표시하는 패널을 닫습니다. |
| `sf-progress-run-download` | `{fileName}` | 출력 다운로드를 눌렀습니다. |
| `sf-progress-run-toggle` | `{open}` | 출력 패널을 열거나 닫았습니다. |

## 접근성

- 작업은 `label`에서 이름을 가져오는 페이지 영역입니다.
- 단계는 순서 있는 목록입니다. 각 제목 뒤에 상태를 텍스트로 알리고 실행 중인 단계를 현재 단계로 표시합니다.
- 작업이 끝나면 결과 문구를 알립니다. 단계가 바뀔 때마다 소리 내어 읽지 않습니다.
- ‘출력’ 버튼은 펼침 상태를 알립니다. 출력 영역은 키보드로 스크롤할 수 있는 로그입니다.
- `Tab`로 ‘출력’ 버튼, 출력 내용, 복사, 다운로드, 작업 버튼 순으로 이동합니다. `Enter` 또는 `스페이스`로 버튼을 실행합니다. 컴포넌트 자체는 포커스를 가져오지 않습니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `look` | 문자열 | `full` | `full`, `row`, `notice` | 표시 형태입니다. full은 상태 배지가 있는 제목, ‘M개 중 N개 · %’와 남은 시간을 표시하는 전체 진행률 막대, 집계, 주요 오류, 각 단계의 로그, 작업 버튼이 있는 카드입니다. 작업 종료 후 결과도 표시합니다. row는 표 행용입니다. 실행 중에는 ‘62% · 3분’과 가는 막대, 멈춘 뒤에는 상태 배지와 아이콘 작업 버튼을 보여 줍니다. 이름은 행의 별도 셀이 제공하므로 표 밖에서 이름이 필요하면 notice를 사용하세요. notice는 모서리 패널용 한 줄 형태로 아이콘 영역의 링, 이름, 수치, ‘펼치기’를 표시합니다. 세 형태의 데이터는 같고 애플리케이션이 접기와 펼치기를 처리합니다. view는 요소 기반 클래스가 사용하므로 속성 이름은 look입니다. 이전 값 compact는 2027-01-01까지 row로 표시됩니다. compact는 밀도만 뜻하며 SF.deprecations에 지정합니다. |
| `label` | 문자열 | 비어 있음 | — | 사용자가 이해할 수 있는 작업 이름입니다(예: ‘11월가격표.xlsx에서 상품 가져오기’). `heading-level` 수준의 제목과 영역 이름이 됩니다. 지정하지 않으면 영역 이름은 러시아어 또는 영어의 ‘진행 상황’(Progress)이 되며 전체 형태에서 제목 줄은 생략합니다. |
| `heading-level` | 문자열 | `3` | `1`, `2`, `3`, `4`, `5`, `6` | 페이지 구조에서의 제목 수준(h1~h6)이며 기본값은 3입니다. 의미에만 영향을 줍니다. 모든 수준에서 현재 크기 단계의 굵은 글자를 사용하므로 밀도와 휴대전화 크기 척도를 따릅니다. |
| `caption` | 문자열 | 비어 있음 | — | 제목 아래의 일반 텍스트입니다. 위치와 시각을 표시할 수 있습니다(예: ‘전자제품 카탈로그 · 14:02 시작’). |
| `value` | 숫자 | — | 0 이상 | 처리한 양으로, `total`의 단위로 지정합니다(예: `4812`). `total`가 있으면 전체 막대에 비율을 표시하며 ‘상품 12,000개 중 4,812개 · 40%’처럼 읽습니다. `total`가 없으면 막대가 움직이며(진행률 미확정) 지금까지 처리한 양을 숫자로 표시합니다. |
| `total` | 숫자 | — | 0 이상 | 전체 작업량입니다(예: 12000). 생략하거나 0이면 전체량을 모른다는 뜻입니다. 단계 유무와 관계없이 실행 또는 일시 정지 상태에서 숫자 없는 막대가 움직입니다. 전체량을 지정하면 같은 막대가 실제 값만큼 한 번 채워집니다. |
| `unit` | 문자열 | 비어 있음 | — | 수치의 단위입니다. 언어에 여러 복수형이 있으면 페이지 언어의 범주 순서에 따라 `\|`로 구분합니다. 예를 들어 러시아어는 세 형태, 영어는 ‘item\|items’를 사용합니다. 한 형태만 지정하면 모든 수에 적용합니다. |
| `remaining` | 숫자 | — | 0 이상 | 애플리케이션이 알고 있는 남은 시간(밀리초)입니다. 생략하면 `value`의 증가 속도로 계산합니다. 5초간 변화해 속도가 안정될 때까지 숨긴 뒤 항상 올림해 표시합니다(예: ‘약 6분 남음’, ‘1분 미만’). |
| `started-at` | 문자열 | 비어 있음 | — | 작업 시작 시각(ISO 8601)입니다. 전체량을 모를 때는 경과 시간을, 완료 후에는 ‘8:08 소요’ 같은 문구를 표시합니다. 생략하면 컴포넌트가 처음 실행 상태를 관찰한 시점부터 계산합니다. |
| `finished-at` | 문자열 | 비어 있음 | — | 작업 종료 시각(ISO 8601)입니다. 서버가 출력하는 결과에서 소요 시간은 `finished-at` − `started-at`입니다. |
| `run-state` | 문자열 | `auto` | `auto`, `running`, `paused`, `done`, `partial`, `failed`, `cancelled` | 작업 상태입니다(state라는 이름은 기반 요소에서 사용합니다). auto는 단계로 상태를 계산합니다. 실패한 단계가 있으면 failed, 실행 중인 단계가 있으면 running, 모두 완료하거나 건너뛰면 done, 나머지는 waiting(‘대기열에 있음’)입니다. 단계가 없고 total이 있으면 value가 total보다 작은 동안 실행 중이며 도달하면 완료됩니다. 완료 후 errors-total 또는 오류 개수가 0보다 크면 모든 형태에서 partial(‘오류 있음’)입니다. paused는 앱이 중지했지만 재개할 수 있는 상태로 경고 배지와 막대를 표시합니다. partial은 오류와 함께 끝난 상태로 성공이 아닌 경고 배지와 막대를 표시합니다. cancelled는 작업이 완전히 중단된 중립 상태입니다. |
| `result-text` | 문자열 | 비어 있음 | — | 완료 후 표시할 결과 설명입니다. 성공하면 ‘사이트를 만들었습니다’, 실패하면 ‘디스크 공간 부족’과 같은 이유, 일부만 성공하면 후속 조치를 표시하세요. 생략하면 ‘완료’, ‘오류와 함께 완료’, ‘실패’, ‘취소됨’ 중 하나가 표시됩니다. |
| `errors-total` | 숫자 | — | 0 이상 | 전체 오류 개수입니다(예: 40). 표시된 오류보다 많으면 ‘오류 35개 더 보기’가 report 이벤트를 보냅니다. 자동 실행이 종료될 때 이 값이 0보다 크면 일부 성공입니다. 종료는 모든 단계가 끝났거나 단계 없이 값이 total에 도달한 시점을 뜻합니다. |
| `output` | 문자열 | 비어 있음 | — | 서버가 출력한 현재까지의 일반 텍스트입니다. action으로 조각을 추가할 수 있습니다. 마크업으로 해석하지 않고 고정폭 글꼴로 표시합니다. 출력이 없으면 ‘출력’ 버튼을 숨기고 첫 출력이 오면 표시합니다. |
| `output-label` | 문자열 | — | — | 출력 패널 버튼의 레이블입니다. 생략하면 러시아어 페이지는 ‘출력’에 해당하는 러시아어를, 그 밖의 페이지는 ‘Output’을 사용합니다. |
| `file-name` | 문자열 | `output.txt` | — | 다운로드 버튼으로 출력을 저장할 파일 이름입니다. |
| `cancelable` | 예/아니요 | 아니요 | — | 실행 중에 ‘취소’를 표시합니다. 누르면 `sf-progress-run-cancel`를 보냅니다. |
| `pausable` | 예/아니요 | 아니요 | — | 실행 중에는 ‘일시 정지’, 멈춰 있을 때는 ‘계속’을 표시합니다. 각각 `pause`와 `resume`를 보냅니다. 애플리케이션이 실제로 작업을 멈추고 재개할 수 있을 때만 사용하세요. |
| `retryable` | 예/아니요 | 아니요 | — | 실패, 취소, 일부 성공 후에 다시 시도 버튼을 표시합니다. 누르면 `retry {scope, from?}`를 보냅니다. 일부 성공이면 ‘실패 항목 다시 시도’(`scope: failed`), 실패이면 실패한 단계부터 ‘다시 시도’(`scope: all`)합니다. |
| `hideable` | 예/아니요 | 아니요 | — | 작업이 끝나면 ‘숨기기’를 표시합니다. 누르면 `sf-progress-run-close`를 보냅니다. |
| `minimizable` | 예/아니요 | 아니요 | — | 전체 형태에 ‘접기’를 표시합니다. 누르면 `minimize`를 보내며 애플리케이션이 알림 형태로 전환합니다. 모서리 패널은 페이지에서 구성합니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 단계 제목, 텍스트, 시간, 출력 및 단계 높이에 적용되는 크기입니다. `1/2`는 좁은 서랍 패널용입니다. |
| `output-open` | 예/아니요 | 아니요 | — | 출력 패널이 열린 상태입니다. 사용자가 버튼으로 열고 닫거나 페이지가 오류 발생 시 직접 열 수 있습니다. 현재 출력의 끝에 있을 때만 새 줄을 따라 스크롤합니다. |
| `steps` | 목록 | `[]` | — | 작업 순서대로 나열한 `{id, title, state waiting\|running\|done\|failed\|skipped, text?, value?, total?, unit?, log?, started?, finished?, duration?}` 단계입니다. 속성 또는 서버가 출력하는 JSON 블록으로 전달합니다. 애플리케이션이 전체 목록을 재지정하거나 `step` 동작으로 개별 단계를 수정합니다. 단계 시간은 밀리초 단위의 `duration`(예: 800, 4000)가 있으면 그 값을, 아니면 ISO 8601 일시인 `finished` − `started`를 사용합니다. 실행 중인 단계에 `started`가 있으면 매초 시간이 증가합니다. 초 단위로 반올림하며 0보다 크면 최소 0:01을 표시합니다. 알 수 없는 상태는 `waiting`로 처리합니다. `value`와 `total`로 단계 텍스트 앞에 ‘파일 42,600개 중 18,240개’처럼 수치를 표시합니다. `log`는 서버가 출력한 해당 단계의 일반 텍스트 로그이며 `chunk({text, step})`로 추가합니다. |
| `counters` | 목록 | `[]` | — | 집계 결과를 고정 너비 숫자로 한 줄에 표시합니다(예: ‘추가 9,227 · 업데이트 2,755 · 오류 18개’). 각 집계는 `{id, label, value, status?, zero?}`이며 레이블 뒤에 값이 붙습니다. 숫자 자리에 `{n}`를 넣을 수도 있습니다. 언어별 복수형은 `\|`로 구분합니다. 값이 0이면 생략하지만 완료 후 오류 개수가 0이면 `zero`(예: ‘오류 없음’)를 차분한 색으로 표시합니다. 0보다 큰 오류 개수만 강조색을 쓰며 `report`를 보내는 링크가 됩니다. |
| `errors` | 목록 | `[]` | — | 첫 오류 목록으로 각 항목은 `{where?, key?, text}`입니다. 발생 위치(예: 218행), 대상(예: 품목 코드 TV-55-QL), 원인을 지정합니다. 결과에는 처음 5개가 표시되며 전체 수는 `errors-total`에 지정합니다. |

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
| `chunk(args: object\|string)` | 객체 | 출력에 텍스트를 추가합니다. `chunk({text, step?})`를 사용하며 `chunk(text)` 문자열은 축약형입니다. `step`가 있으면 해당 단계 로그에 추가합니다. 단계 행을 열면 로그가 보이고 실패한 단계는 자동으로 열립니다. `step`가 없으면 전체 출력에 추가합니다. 줄바꿈이 한 줄을 끝내며 사용자가 끝에 있을 때만 추가된 텍스트를 따라갑니다. 텍스트가 없으면 `{reason: invalid}`, 단계가 없으면 `{reason: missing}`로 거부합니다. |
| `clear()` | 객체 | 새로 시작하는 작업 등을 위해 출력을 지웁니다. |
| `step(args: object)` | 객체 | 한 단계의 필드를 새 값으로 변경합니다(`state`, `text`, `value`, `total`, `started`, `finished`, `duration`). 단계가 없으면 `{reason: missing}`로 거부합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-progress-run-cancel` | 빈 객체 | 실행 중에 사용자가 ‘취소’를 요청했습니다. 호스트가 작업을 중지하고 `cancelled` 상태 또는 실패 단계를 설정합니다. 컴포넌트는 직접 상태를 변경하지 않습니다. |
| `sf-progress-run-retry` | `{ scope: "all" \| "failed", from?: string }` | 사용자가 ‘다시 시도’를 요청했습니다. 일부 성공 후 `{scope: failed}`는 실패 항목만 다시 시도합니다. 실패(`from`는 실패한 단계) 또는 취소 후에는 `{scope: all, from?}`입니다. 앱이 작업을 다시 시작하고 단계를 재지정합니다. |
| `sf-progress-run-close` | `{ reason: any }` | 사용자가 종료 후 ‘숨기기’를 요청했습니다. 이벤트가 취소되지 않으면 호스트가 작업을 제거하거나 패널을 닫습니다. 컴포넌트가 스스로 숨지는 않습니다. |
| `sf-progress-run-download` | `{ fileName: string }` | 사용자가 출력 다운로드를 눌렀습니다. 이벤트가 취소되지 않으면 브라우저가 `file-name`라는 이름의 텍스트 파일을 저장합니다. 전체 로그를 가진 페이지는 이벤트를 취소하고 자체 파일을 제공할 수 있습니다. |
| `sf-progress-run-toggle` | `{ open: boolean }` | 버튼으로 출력 패널을 열거나 닫았습니다. `open`는 변경 후 상태입니다. |
| `sf-progress-run-pause` | 빈 객체 | 실행 중에 사용자가 ‘일시 정지’를 눌렀습니다(`pausable`). 앱이 작업을 일시 정지하고 `run-state="paused"`를 설정해야 하며 컴포넌트는 직접 변경하지 않습니다. |
| `sf-progress-run-resume` | 빈 객체 | 일시 정지 상태에서 사용자가 ‘계속’을 눌렀습니다(`pausable`). 앱이 작업을 재개하고 `run-state="running"`를 설정합니다. |
| `sf-progress-run-minimize` | 빈 객체 | 전체 형태에서 사용자가 ‘접기’를 눌렀습니다(`minimizable`). 앱이 모서리 패널에 알림 형태를 표시합니다. |
| `sf-progress-run-expand` | 빈 객체 | 알림 형태에서 사용자가 ‘펼치기’를 눌렀습니다. 앱이 서랍 패널 또는 현재 위치에 전체 형태를 표시합니다. |
| `sf-progress-run-report` | 빈 객체 | 사용자가 오류 개수 링크 또는 ‘오류 N개 더 보기’를 눌렀습니다. 이벤트가 취소되지 않으면 결과의 오류 목록으로 이동합니다. 전체 보고서 파일이나 페이지는 앱이 제공합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-progress-run>`, 계약 `smart.progress-run` 버전 `1.6.1` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 페이지 영역으로 읽으며 컴포넌트가 이름을 지정합니다. Tab은 오류 링크, 단계 로그, 출력 전환 버튼, 출력 내용, 복사, 다운로드, 작업 순으로 이동합니다. Enter 또는 스페이스로 버튼을 누르고 Enter로 오류 링크를 엽니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/progress-run` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-progress-run` |

## 함께 보기

- [진행 막대](/ko/smart/feedback/progress-bar/) — 단일 진행률 막대.
- [단계](/ko/smart/navigation/steps/) — 사용자가 직접 진행하는 단계.
- [복사 버튼](/ko/smart/actions/copy-button/) — 같은 복사 기능을 개별적으로 사용하기.
- 레시피: [‘장시간 작업’](/ko/recipes/progress/long-job/), [‘진행률을 표시하는 파일 업로드’](/ko/recipes/progress/file-upload-progress/)
