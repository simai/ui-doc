---
title: "마법사"
description: "여러 단계를 한 번씩 진행하는 절차입니다. 진행 표시, 폼이나 작업이 있는 단계, 공통 작업 버튼 행을 제공합니다."
---

# 마법사

:badge[sf-wizard]{variant=outline scheme=on-surface size=1/2} :badge[1.5.5]{variant=outline scheme=on-surface size=1/2} :badge[sf-wizard-step]{variant=outline scheme=on-surface size=1/2} :badge[1.0.8]{variant=outline scheme=on-surface size=1/2}

마법사는 서버 초기 설정, 설치, CSV 가져오기, 패키지 설치, 사이트 생성처럼 사용자가 한 번 수행하고 제품이 단계 사이에 작업을 처리하는 절차입니다. `sf-wizard`이 진행 표시, 단계 제목과 설명, 본문, 공통 버튼 행을 제공합니다. 단계는 자식 `sf-wizard-step`이며 그 안에 Framework 필드 폼, 이미지, 상태, 변경 계획 등을 넣습니다.

애플리케이션 데이터는 앱이 관리합니다. 단계 상태는 각 단계의 속성, 응답은 `value` 값이며 이동과 클릭은 이벤트로 알립니다. 사용자 개입 없는 작업의 진행은 [실행 진행 상황](/ko/smart/feedback/progress-run/), 본문 없는 단계 표시는 [단계](/ko/smart/navigation/steps/)을 사용하세요.

## 예제

:::example {id="smart-components/wizard/overview" label="새로운 웹사이트: 양식, 템플릿, 검토 및 결과" preview=sandbox log="sf-wizard-change sf-wizard-submit sf-wizard-completed" log_console=true log_open=false}
:::

## 마크업

```html
<sf-wizard heading="새로운 웹사이트">
  <sf-wizard-step name="name" label="이름" type="form"
    description="이 사이트는 관리 패널과 페이지 제목에 표시될 이름으로 설정됩니다..">
    <form>
      <sf-input name="title" label="사이트 이름" required></sf-input>
    </form>
  </sf-wizard-step>
  <sf-wizard-step name="template" label="템플릿" type="info">
    <p>템플릿 ’상점’: 카탈로그, 장바구니 및 결제가 설정되었습니다..</p>
  </sf-wizard-step>
  <sf-wizard-step name="done" label="완료" type="result">
    <p>사이트를 만들었습니다.</p>
  </sf-wizard-step>
</sf-wizard>
```

걸음의 특성:

| `sf-wizard-step` 속성 | 지정하는 내용 |
|:---|:---|
| `name` | 단계 키입니다. `current`이 이 값을 가리키고 이벤트에도 포함됩니다. `value`에서 단계 응답의 키로 사용합니다. 비우면 `step-1`, `step-2` 등 위치 기반 이름을 사용합니다. |
| `label` | 단계별로 간단한 이름. |
| `heading` | 단계 본문 위 제목입니다. 비어 있으면 `label`을 사용합니다. |
| `description` | 이 단계를 왜 하는지, 간단한 설명으로 제목에 포함. |
| `type` | `info`, `form`, `action`, `review`, `result` — 아래 설명 참조 |
| `optional` | 이 단계를 건너뛸 수 있습니다. ’건너뛰기’ 옵션이 나타납니다. |
| `href` | `pages` 배치에서 사용할 단계 URL입니다. |
| `action-text` | 이 단계의 기본 작업 레이블을 재정의합니다. |
| `message` | 그 단계를 수행한 결과는 무엇이었습니까? |
| `state` | `done`, `skipped`, `running`, `error`. 비어 있으면 시작 전입니다. |

제목, 설명, 진행 표시기, 결과와 버튼은 속성으로 렌더링하므로 단계 본문에 중복 작성하지 마세요. 입력과 작업 실행은 마법사 안에서 처리합니다. 다른 섹션이 필요하면 위에 대화 상자를 열거나 돌아올 수 있는 링크를 제공합니다.

단계와 주요 버튼:

| `type` | 동작 | 주요 버튼 |
|:---|:---|:---|
| `info` | 텍스트 또는 이미지를 보여줍니다. | 다음 |
| `form` | Framework 필드와 검증, 필드별 오류를 제공합니다. ‘다음’은 현재 단계를 저장합니다. | 다음 |
| `action` | 긴 작업을 시작합니다. | ‘실행’으로 시작하고 처리 중에는 대기합니다. 성공 후 ‘다음’, 오류 후 ‘다시 시도’가 표시됩니다. |
| `review` | 입력값 요약과 항목별 ‘편집’ | 적용 |
| `result` | 작업 결과와 다음 이동 위치를 안내합니다. ‘뒤로’ 버튼은 없습니다. | 완료 |

단계 유형과 관계없이 마지막 기본 버튼은 ‘완료’입니다. `action-text`로 ‘인증서 발급’이나 ‘가져오기’처럼 기본 작업 이름을 바꿀 수 있습니다. 작업 후의 ‘다시 시도’와 ‘다음’은 원래 문구를 유지합니다.

검토 단계 본문은 `ul.sf-wizard-plan` 목록입니다. 변경마다 한 행을 두고 왼쪽에 변경 전후 값, 오른쪽에 ‘편집’(`data-wizard-step`를 지정한 `sf-button`)을 놓고 얇은 선으로 구분합니다. 위 예제의 ‘검토’ 단계에서 확인하세요.

## 변형

### 단계별 진행

`progress="auto"`(기본값)은 단계가 7개 이하이고 마법사 너비에 들어가면 상단 가로 행을 사용합니다. 더 많거나 넘치면 ‘12단계 중 4단계’, 진행 막대, 전체 목록을 여는 ‘모든 단계’를 표시합니다. 너비가 바뀔 때마다 다시 측정해 공간이 확보되면 가로 행으로 돌아갑니다. `progress="row"`와 `progress="count"`로 모양을 고정할 수 있고 명시한 가로 행이 넘치면 가로 스크롤합니다. `progress="column"`는 자체 너비 40rem 이상에서 왼쪽 열, 미만에서 현재 단계와 막대가 있는 간단한 헤더를 표시합니다.

:::example {id="smart-components/wizard/count" label="열두 단계: 단계 5 중 12, 줄과 목록" preview=sandbox}
:::

`navigation`은 진행 표시에서 선택 가능한 단계입니다. `linear`(기본값)는 처음 미완료·미건너뜀 단계까지, `free`은 모든 단계, `visited`는 방문한 단계와 현재 단계입니다. ‘다음’과 ‘뒤로’는 항상 순차 이동합니다. `data-wizard-step="<name>"`가 있는 단계 내 요소에도 같은 이동 규칙이 적용됩니다.

### 어디에 표시되나요?

`place` • 기본값 `inline` • [참조 문서](#속성)

- `inline`은 페이지 안에 마법사를 배치합니다. ‘다음’은 필드를 검증하고 `sf-wizard-submit`를 보냅니다. 취소되지 않으면 현재 단계를 완료로 표시하고 다음 단계를 엽니다.
- `modal`은 폼 너비의 대화 상자입니다(36rem, 단계 열이 있으면 48rem, 휴대전화에서는 전체 화면). `for`에 지정한 요소나 `open()`으로 열며 대부분의 마법사에 적합합니다. 마지막 단계 뒤 창을 닫고 `sf-wizard-completed`를 보냅니다.
- `drawer`은 끝 가장자리의 30rem 측면 패널입니다. 레코드 안의 2~4단계 절차에 적합하며 여는 방법은 같습니다.
- `pages`은 단계마다 서버 페이지를 사용하고 브라우저에는 상태를 저장하지 않습니다([페이지 한 장](#페이지-한-장) 참조).

:::example {id="smart-components/wizard/modal" label="가져오기 CSV 창에" preview=sandbox log="sf-wizard-open sf-wizard-close sf-wizard-completed" log_console=true log_open=false}
:::

## 상태

### 발동

시작 전, 현재, 완료(`done`), 건너뜀(`skipped`), 실행 중(`running`), 오류(`error`)가 있습니다. 상태와 무관하게 `current`가 가리키는 단계가 현재 단계입니다. `inline` 및 `modal`에서 다음으로 이동하면 마법사가 `done` 또는 `skipped`를 설정합니다. 작업의 `state`과 `message`은 앱이 기록합니다.

실행 중에는 진행 표시기와 `message` 또는 `running-text`를 보여 주고 본문에 `aria-busy`를 설정합니다. 기본 버튼에도 진행 표시가 나타나 중복 실행을 막습니다. 결과는 성공 또는 오류 알림으로 표시합니다. 예제는 첫 시도가 실패하고 재시도가 성공합니다.

:::example {id="smart-components/wizard/action" label="수입: 오류, ’재시도’ 및 결과" preview=sandbox log_console=true log_open=false}
:::

```js
wizard.addEventListener('sf-wizard-submit', async (event) => {
  if (event.detail.action !== 'run' && event.detail.action !== 'retry') return;
  event.preventDefault();               // 이 앱이 작업을 수행합니다.
  const step = wizard.querySelector('sf-wizard-step[name="run"]');
  step.setAttribute('state', 'running');
  try {
    await importContacts(event.detail.value);
    step.setAttribute('message', '추가되었습니다. 124 연락처.');
    step.setAttribute('state', 'done');  // 결론 및 “다음”
  } catch (error) {
    step.setAttribute('message', error.message);
    step.setAttribute('state', 'error'); // 결과 및 “다시”
  }
});
```

## 동작

### 필드 검사

‘다음’은 브라우저 기본 검증(`required`, `type`, `pattern`, `min`, `max`와 사용자 지정 폼 검증)을 실행합니다. 잘못된 Framework 필드에는 `invalid`과 페이지 언어의 오류를 설정합니다. 빈 필수 필드는 ‘필드를 입력하세요’, 그 밖에는 ‘값을 확인하세요’입니다. 첫 오류에 포커스를 두고 `sf-wizard-invalid`를 보내며 현재 단계에 머뭅니다. 입력하면 마법사가 생성한 오류만 제거하며 서버에서 출력한 오류는 유지합니다. 필드에서 `Enter`를 눌러도 기본 버튼처럼 제출합니다.

### 버튼

아래쪽 버튼 순서는 ‘뒤로’(첫 단계와 결과 단계에는 없음), 선택적 단계의 ‘건너뛰기’, 끝의 기본 버튼입니다. 모두 `sf-button`입니다. 터치 입력에서는 헤더와 하단 버튼, 단계 행과 목록 항목 높이가 최소 44px입니다.

대화 상자나 측면 패널의 마법사 자체 너비가 30rem 미만이면 단계 스크롤 중 하단 작업 행을 고정하고 ‘뒤로’와 기본 버튼이 행을 나눠 씁니다. 기준은 화면이 아니라 마법사의 너비입니다. 30rem 이상이면 좁은 화면에서도 이 배치로 바뀌지 않습니다.

### 계속하기 및 종료

`later` 또는 `later-href`는 ‘나중에 계속’을 표시합니다. 누르면 `reason: later`, 현재 단계, 전체 단계 상태와 응답을 담은 `sf-wizard-close`을 보내고 창을 닫거나 `later-href`로 이동합니다. 닫기 버튼, `Escape`, 배경 클릭도 먼저 초안을 저장한 뒤 같은 방식으로 진행합니다. 추가 확인은 없습니다.

`inline`, `modal`, `drawer` 배치에서는 이동할 때마다, 수정 후 잠시 뒤에 현재 단계, 단계 상태와 응답을 초안으로 저장합니다([개인별 보기 설정](/ko/guide/smart-components/view-preferences/), 키 `sf-wizard/<키>`). `remember`로 키를 지정하고 생략하면 요소의 `id`를 사용합니다. `id`까지 없으면 페이지가 열려 있는 동안만 유지합니다. 다음에 같은 위치에서 열고 버튼 아래에 마지막 초안 저장 시각을 표시합니다. 완료하면 저장 기록을 지웁니다.

### 하나의 의미

`value`은 단계 이름과 필드 이름으로 그룹화한 모든 응답입니다.

```json
{"address": {"host": "panel.example.ru"}, "backups": {"keep": "7", "daily": "1"}}
```

이름 있는 단계 필드에서 값을 수집하고 같은 이름이 여러 번 나오면 목록으로 만듭니다. `value`은 읽기 전용이며 `change`, `submit`, `close`, `completed`에 포함됩니다. `modal` 배치에서 열린 창으로 단계 요소가 이동하므로 `wizard.querySelector` 대신 `id`로 단계를 찾으세요.

## 적용

### 페이지 한 장

`place="pages"`에서는 각 단계가 별도 서버 페이지입니다. 서버는 모든 단계의 마법사(`name`, `label`, `href`, `state`)와 현재 단계의 본문만 출력합니다. `current`이 현재 단계를 지정합니다.

```html
<sf-wizard place="pages" heading="서버 설정" current="protection" later-href="/" focus-title>
  <sf-wizard-step name="address" label="패널의 주소" href="/setup/address" state="done"></sf-wizard-step>
  <sf-wizard-step name="notify" label="알림" href="/setup/notify" optional state="skipped"></sf-wizard-step>
  <sf-wizard-step name="protection" label="보호" type="action" href="/setup/protection"
    action-text="인증서 발행" state="error"
    message="Let’s Encrypt 응답이 되지 않음: 도메인이 아직 이 서버로 연결되지 않음..">
    <form method="post" action="/setup/protection">…</form>
  </sf-wizard-step>
  <sf-wizard-step name="backups" label="복사본" href="/setup/backups"></sf-wizard-step>
</sf-wizard>
```

- 기본 버튼은 단계 폼의 제출 버튼입니다. `sf-button`에 `native-type="submit"`, 단계 폼의 `form`, `name="wizard-action"` 및 `value`(`next`, `run`, `retry`, `apply`, `done` 중 하나)를 지정합니다. 브라우저가 누른 버튼의 값과 함께 단계 폼을 제출합니다. 마법사는 숨은 필드를 추가하지 않습니다. `action-name`로 이름을 변경하며 폼에 `id`가 없으면 생성합니다.
- ‘건너뛰기’는 필드를 검증하지 않고 `skip` 값으로 폼을 제출합니다.
- ‘뒤로’ 및 단계 탐색은 각 단계의 `href`로 이동하는 링크입니다.
- 폼 없는 단계에서는 다음 단계의 `href`, 마지막 단계에서는 `done-href`로 이동합니다.
- 서버는 같은 단계에 필드 오류(`invalid`, `error-message`)나 결과(`state`, `message`)를 표시하거나 다음 단계가 있는 마법사 페이지를 반환합니다. `focus-title`는 단계 제목으로 포커스를 옮깁니다.

깜빡임을 피하려면 서버가 프레임, 진행 표시와 버튼을 정적 마크업(`data-sf-static`)으로 출력하고 단계는 프레임 안 `data-sf-live` 컨테이너에 한 번만 넣습니다. 마법사가 렌더링할 때 기존 단계 노드를 그대로 가져가므로 필드와 서버 오류가 유지됩니다([코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간) 참조).

## 접근성

- 마법사는 `heading`로 명명한 영역(`role="region"`)입니다. 없으면 `label`, 그마저 없으면 ‘단계별 설정’을 사용합니다.
- 행과 목록의 현재 단계는 `aria-current="step"`로 표시하고 접근 가능한 이름에 상태를 포함합니다.
- 이동 후 단계 제목에 포커스를 두고 숨은 상태 행이 ‘6단계 중 3단계: 알림’처럼 알립니다.
- 실행 중에는 본문에 `aria-busy`를 설정합니다.
- 버튼은 모두 `sf-button`의 네이티브 버튼 또는 링크입니다.

## 참조

### `<sf-wizard>`

#### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `place` | 문자열 | `inline` | `inline`, `modal`, `drawer`, `pages` | inline은 페이지 안에 표시합니다. modal은 트리거(for 또는 open)로 여는 36rem 창입니다(단계 열이면 48rem, 휴대전화는 전체 화면). 일반 마법사에 적합합니다. drawer는 레코드 안의 2~4단계 마법사용 30rem 측면 패널(sf-drawer size 2)로 같은 방법으로 엽니다. pages는 긴 설치 절차용 서버 페이지입니다. 현재 단계 본문을 출력하고 폼 제출 후 서버가 오류가 있는 같은 단계 또는 다음 단계를 반환합니다. 브라우저에는 저장하지 않습니다. |
| `navigation` | 문자열 | `linear` | `linear`, `free`, `visited` | 진행 표시에서 갈 수 있는 단계입니다. linear는 처음 미완료·미건너뜀 단계까지, free는 모든 단계, visited는 완료·건너뜀·오류 및 현재 단계입니다. ‘다음’은 항상 순차 이동합니다. |
| `progress` | 문자열 | `auto` | `auto`, `row`, `count`, `column` | row는 상단 가로 단계(sf-steps), count는 ‘12단계 중 4단계’와 막대 및 전체 목록, column은 너비 40rem 이상에서 왼쪽 열(더 좁으면 count)입니다. auto는 최대 7개가 한 줄에 들어가면 가로 배치하고 넘치면 count로 전환합니다. 너비가 바뀌면 다시 측정합니다. 40rem보다 좁은 마법사는 현재 단계와 막대만 있는 간단한 헤더를 사용합니다. |
| `size` | 문자열 | `1` | `1/2`, `1` | 진행 표시, 버튼, 텍스트, 여백에 공통 적용할 크기 단계입니다. |
| `heading` | 문자열 | 비어 있음 | — | “마스터 (“서버 설정”)는 진행 단계에 대한 설명; 비어있으면 설명이 없습니다.” |
| `label` | 문자열 | — | — | 영역 이름입니다. heading이 없으면 페이지 언어의 ‘단계별 설정’(영어: Step-by-step setup)을 사용합니다. |
| `level` | 정수 | `2` | 1~6 | 단계 제목의 레벨 (aria-레벨). |
| `for` | 문자열 | 비어 있음 | — | modal과 drawer에서 창을 여는 페이지 요소의 id입니다. 여럿이면 공백으로 구분합니다. |
| `later` | 예/아니요 | 아니요 | — | ‘나중에 계속’을 표시합니다. close {reason: later}에 위치와 응답을 담고 초안을 저장(remember)한 뒤 창을 닫거나 later-href로 이동합니다. 창의 ×도 같습니다. |
| `later-href` | 문자열 | 비어 있음 | — | ’‘나중에 계속’은 어떤 결과를 보여줄까요? 또한, 버튼도 함께 표시됩니다.’ |
| `remember` | 문자열 | 비어 있음 | — | inline, modal, drawer의 초안 저장 키입니다. 이동 직후와 수정 후 잠시 뒤 현재 단계·상태·응답을 SF.Preferences에 저장합니다(브라우저 localStorage sf-pref:sf-wizard/&lt;키&gt;, 사용자 설정을 관리하는 제품에도 전달). 다시 열면 같은 단계에서 시작하며 저장 시각을 표시합니다. 완료 시 기록을 지웁니다. 키가 비면 id를 사용하고 id가 없으면 현재 페이지에서만 유지합니다. pages는 서버가 관리합니다. |
| `done-href` | 문자열 | 비어 있음 | — | 마지막 단계에서 형태가 없는 단계에서 ’완료’는 어디로 향하는가? |
| `action-name` | 문자열 | `wizard-action` | — | pages에서 하단 제출 버튼의 값(next, run, retry, apply, done, skip)을 전송할 이름입니다. 서버가 누른 작업을 식별합니다. |
| `running-text` | 문자열 | — | — | 실행 중 단계의 message가 없을 때 진행 표시기 옆에 보이는 문구입니다(영어: Working…). |
| `focus-title` | 예/아니요 | 아니요 | — | pages에서 최초 렌더링 후 단계 제목에 포커스를 두도록 합니다. 서버가 단계 폼 응답 페이지에 출력합니다. |
| `current` | 문자열 | 비어 있음 | — | 표시할 단계 이름입니다. 비우면 완료되지도 건너뛰지도 않은 첫 단계, 없으면 첫 단계입니다. 사용자가 이동하면 갱신하고 change를 보냅니다. |
| `open` | 예/아니요 | 아니요 | — | 장면: 창문이 열려 있습니다. |
| `value` | 객체 | `{}` | — | 모든 단계의 모든 답변, 단계 이름과 필드 이름으로: {주소: {호스트: ’panel.example.ru’}, 알림: {이메일: ’…’}}. 읽기용으로만 사용: 관리자가 필드 변경에 따라 이를 수집합니다. 변경, 제출, 닫기 및 완료에 사용됩니다. |

##### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

#### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `open()` | 객체 | 모달 위치: 현재 단계에서 창을 엽니다. 페이지가 sf-wizard-open을 취소하거나 모달 위치가 없는 경우에만 적용됩니다. |
| `close()` | 객체 | 메뉴 모달: 창문을 닫습니다 (API 이유). 창문이 닫히거나 페이지가 취소되면 sf-wizard-close. |
| `goToStep(args: object\|string)` | 객체 | navigation 규칙과 무관하게 해당 단계를 표시합니다. 없는 이름이면 refused {reason: missing}, 이미 표시 중이면 {reason: current}입니다. 앱에서 이동했으므로 change는 보내지 않습니다. |
| `next()` | 객체 | 사용자가 기본 버튼을 누른 것처럼 검증, submit, 이동을 수행합니다. 실행 중이면 refused {reason: busy}, 입력 오류면 {reason: invalid}, submit이 취소되면 {reason: prevented}입니다. |

#### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-wizard-change` | `{ previous: string, current: string, value: object }` | 다음, 뒤로, 건너뛰기, 진행 표시의 단계, 요약의 편집을 눌러 이동했습니다. current는 새 단계입니다. goToStep 또는 코드의 current 대입에서는 발생하지 않습니다. |
| `sf-wizard-submit` | `{ step: string, action: "next" \| "run" \| "retry" \| "apply" \| "done" \| "skip", values: object, value: object }` | 유효한 단계에서 기본 버튼 또는 ‘건너뛰기’를 눌렀습니다. values는 현재 단계 응답, value는 전체 응답입니다. 취소하면 앱이 처리합니다(작업 단계는 state running에서 done 또는 error 및 message로 전환). 기본 처리에서 pages는 단계 폼을 제출하고 inline 및 modal은 완료나 건너뜀 상태로 다음 단계를 열며 마지막에는 completed를 보냅니다. |
| `sf-wizard-invalid` | `{ step: string, fields: array }` | 기본 버튼을 눌렀지만 필드가 유효하지 않습니다. 각 필드에 메시지를 표시하고 첫 필드에 포커스를 줍니다. fields는 해당 이름 목록이며 제출하지 않습니다. |
| `sf-wizard-navigate` | `{ id: string, href: string }` | pages에서 ‘뒤로’, 진행 표시, 폼 없는 ‘다음’ 또는 ‘완료’로 단계 URL을 방문하려는 요청입니다. id는 단계 이름입니다. 취소하면 페이지가 직접 이동하고 그렇지 않으면 브라우저가 이동합니다. |
| `sf-wizard-open` | 빈 객체 | modal에서 트리거나 open으로 열기 직전입니다. 취소하면 창은 닫힌 채로 유지됩니다. |
| `sf-wizard-close` | `{ reason: "later" \| "close" \| "escape" \| "outside" \| "api", current: string, steps: array, value: object }` | ‘나중에 계속’(later), ×, Escape, 배경 클릭 또는 close로 중단했습니다. 추가 질문 없이 먼저 초안을 저장합니다(remember). steps는 각 단계의 {name, state}, value는 응답이며 제품에서 자체 초안과 함께 저장할 수 있습니다. |
| `sf-wizard-completed` | `{ steps: array, value: object }` | inline 및 modal에서 마지막 단계를 제출했습니다. 창은 이후 닫힙니다. |

#### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-wizard>`, 계약 `smart.wizard` 버전 `1.5.5` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 페이지 영역으로 읽으며 컴포넌트가 이름을 지정합니다. Tab은 ‘나중에 계속’, 접근 가능한 단계, 필드, ‘뒤로’, ‘건너뛰기’, 기본 버튼 순입니다. 단계 필드에서 Enter는 제출합니다. `modal` 및 `drawer`에서 Escape는 ×처럼 확인 없이 초안을 저장하고 닫습니다. `{reason: escape}`를 사용하는 `close`를 지원합니다. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard` |

### `<sf-wizard-step>`

#### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `name` | 문자열 | 비어 있음 | — | current와 이벤트에서 쓰는 단계 키이며 마법사의 value에서 해당 단계 응답을 담습니다. 생략하면 step-1, step-2 등 위치 기반 이름입니다. |
| `label` | 문자열 | 비어 있음 | — | 단계별로 단축된 움직임 이름 (“패널 위치”). |
| `heading` | 문자열 | 비어 있음 | — | 제목: 육체 위로의 순간; 공백 – 레이블. |
| `description` | 문자열 | 비어 있음 | — | 이 단계를 취하는 이유 – 짧게 설명 |
| `type` | 문자열 | `info` | `info`, `form`, `action`, `review`, `result` | info는 안내와 ‘다음’, form은 필드 검증 및 저장과 ‘다음’, action은 긴 작업의 ‘실행’과 완료 후 ‘다음’ 또는 실패 후 ‘다시 시도’, review는 항목별 편집이 있는 검토와 ‘적용’, result는 작업 결과와 ‘완료’입니다. |
| `optional` | 예/아니요 | 아니요 | — | 다음 단계는 생략 가능합니다. 예술가는 ’생략’을 그리는 대신, 생략된 동작은 다시 생략된 것처럼 나타납니다. |
| `href` | 문자열 | 비어 있음 | — | 자신의 페이지 위치: 단계별로 이동하는 경로. ’이전’ 버튼이나 단계별로 진행할 때 ’다음 단계’를 클릭하여 이동합니다. |
| `action-text` | 문자열 | 비어 있음 | — | 이 단계를 위한 주요 버튼의 설명 (“인증 발행”, “수입”) ; 비어있는 경우, 단계의 설명 단어. “재실행” 및 작업 후 전환은 기존 단어를 유지합니다. |
| `message` | 문자열 | 비어 있음 | — | 결과를 설명하는 한 문장입니다. done에서는 성공, error에서는 오류 sf-alert 알림으로 표시합니다. 작업 중에는 진행 표시기 옆에 나타납니다. |
| `state` | 문자열 | 비어 있음 | 빈 값, `done`, `skipped`, `running`, `error` | 비어 있으면 시작 전이며 done, skipped, running, error를 지원합니다. 앱이 설정하며 inline 및 modal은 이동 시 done과 skipped를 자동 기록합니다. |

##### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

#### 메서드

공개 메서드가 없습니다.

#### 이벤트

고유 이벤트가 없습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

#### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-wizard-step>`, 계약 `smart.wizard-step` 버전 `1.0.8` |
| 배포 | Framework 릴리스 `ui-da57c86bfa12` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로드되는 동안 컴포넌트 위치에 블록 자리표시자를 표시합니다. 서버는 `data-sf-skeleton="block"`을 출력합니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 화면 낭독기 전용 역할은 없으며 이름은 컴포넌트가 지정합니다. 키보드: `Tab`. |
| 소스 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/wizard-step` |
| 클래스 규칙 | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-wizard-step` |

## 함께 보기

- [단계](/ko/smart/navigation/steps/)
- [실행 진행 상황](/ko/smart/feedback/progress-run/)
- [모달 창](/ko/smart/overlays/modal/)
