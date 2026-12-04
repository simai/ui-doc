---
title: "장시간 작업"
description: "장시간 실행되는 서버 작업의 진행률, 대기·일시 중지 상태, 남은 시간과 최종 결과를 표시합니다."
---

# 장시간 작업

상품 가져오기, 백업, 사이트 생성, 문서 빌드, 대량 메일 발송은 몇 분에서 몇 시간까지 걸릴 수 있습니다. 작업이 진행 중임을 알리고 남은 시간과 진행 상황을 보여 주세요. 사용자는 화면을 떠났다가 돌아올 수 있어야 하며, 실제로 지원하는 작업만 일시 중지할 수 있어야 합니다. 일부 항목이 실패했다면 ‘완료’로 묶지 말고 실패 사실, 첫 오류와 전체 보고서를 제공합니다.

## 예제

선택 기능을 구현하세요. 카드 내의 버튼들은 실제 작동하며, 페이지는 서버의 응답처럼 반응합니다: "일시 중지"는 일시 중지를 적용하고, "취소"는 진행을 패널로 이동시킵니다.

:::example {id="recipes/long-job/overview" label="상품 가져오기" preview=sandbox log="sf-progress-run-pause sf-progress-run-resume sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-expand sf-progress-run-retry sf-progress-run-close sf-progress-run-report" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 서버에서 몇 초에서 몇 시간까지, 단계별로 또는 ‘N 중 M’ 방식으로 작동 | 이 레시피: [실행의 진행](/ko/smart/feedback/progress-run/) 작업 페이지 |
| 이 페이지를 벗어나고, 그 작업은 계속되고 있습니다. | “스위치”는 화면 오른쪽 모서리에 있는 패널로 전환됩니다 (`look="notice"`); 마지막으로, 작업에 대한 알림 메시지가 나타납니다. |
| 테이블에 몇 가지 작업 : 복사본, 메시지 | `look="row"` 셀에서 라인 - 얇은 줄과 "62 % · 3 분" |
| 모든 제품을 방해하는 작업 : 서비스, 업데이트 | 또 또 [헤더 위의 공지 배너](/ko/smart/feedback/alert-bar/) “더 자세한 내용” 버튼을 사용하여 |
| 작업량은 아직 알려지지 않았다. | 동일한 움직임, `total`: 줄이 지나가고, 그 줄이 다시 채워짐. |

이 레시피를 사용하지 마십시오 :

- 파일을 다운로드하고 각각의 지분이 알려져있다 - [파일 업로드 진행률](/ko/recipes/progress/file-upload-progress/);
- 사람은 옳은 일을 하는 것, 그것은 [발걸음](/ko/smart/navigation/steps/);
- 사람의 임무는 모든 순서로 진행됩니다 - 그것은 [시작 체크리스트](/ko/recipes/progress/onboarding-checklist/);
- 몇 분 정도 준비하면 움직임이 보이지 않는데, 이는 [빈 섹션](/ko/recipes/progress/empty-state/)에서 설명된 "준비 중"의 공허한 상태입니다.
- 버튼은 1~3초 동안 작동하는데, 충분히 `loading`의 기능을 수행합니다.

페이지 위에 나타나는 "단순 비율"만 표시하고, "N 중 M"과 카드 옆의 개별 상태 아이콘은 사용하지 마세요. 현재 진행 상황이 충분히 설명되어 있습니다.

## 상태

모든 상태에 같은 컴포넌트를 사용합니다. 서버는 단계와 버튼을 포함한 카드를 처음부터 렌더링하므로 높이가 유지됩니다. 별도의 로딩 스켈레톤은 필요하지 않습니다.

:::example {id="recipes/long-job/states" label="상태" preview=sandbox}
:::

연결이 되지 않으면 “일시 중지”와 “취소” 기능은 작동하지 않습니다. 명령이 서버에 전달되지 않습니다. 마지막 움직임은 화면에 표시되어 있으며, 상단에는 확인해야 할 내용이 있습니다.

## 모바일

카드 이미지는 전체 열 너비를 차지하며, 버튼들은 아래 줄에 배치됩니다. 스마트폰의 ‘모서리’ 패널은 거의 전체 너비로 화면 아래에 있는 패널로 변경됩니다. 파일 이름들은 단어 중간이 아닌 전체적으로 이동됩니다. 예시를 전체 화면으로 열고, 스마트폰의 너비를 선택하세요.

:::example {id="recipes/long-job/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면의 레이아웃은 콤팩트 모드로 구성됩니다: `data-sf-density="compact"` 화면의 중앙 부분에 텍스트, 단계 간의 줄, 간격이 표시됩니다. 왼쪽은 일반적인 레이아웃이고, 오른쪽은 콤팩트 모드입니다. 동일한 구성 요소입니다.

:::example {id="recipes/long-job/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 어디서 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 제목 | 작업 및 관련 내용: “프라이스_11월.xlsx”에서 상품 가져오기”, “shop.test 백업” | “수술”, “수업 No.4812”, “제발 기다리십시오” |
| 전개 | “12,000 상품 중 4,812개 · 40%”, “6분 남았습니다” | 단지 "40 %"; "5 분 47 s 남아있다" |
| 실수로 끝나는 결과 | 18 줄이 로드되지 않았습니다. 수정하고 실패한 부분을 다시 시도하세요. | 실수로 성공적으로 끝났다. |
| 실패 | 원인과 해결 방법: “디스크 공간 부족: 2GB를 확보하고 다시 시도하세요.” | ‘500’이 잘못된 것 같아요. |
| 마지막 메시지 | 상품명 : “제품의 수입은 실수로 준비되어 있습니다.” | “ 준비” |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 제목 및 서명 | [실행의 진행](/ko/smart/feedback/progress-run/) | `label` — 인간의 말로 하는 작업, `caption` — 언제와 어디, `heading-level` — 목차의 수준 |
| 진행 막대, ‘M개 중 N개 · %’, 예상 남은 시간 | [실행의 진행](/ko/smart/feedback/progress-run/) | `value`, `total`, `unit` (형태를 `\|`을 통해), `remaining` (밀리초 또는 속도 계산) |
| 한 줄의 계산기 | [실행의 진행](/ko/smart/feedback/progress-run/) | 특성 `counters`: `{id, label, value, status, zero}` |
| 단계 및 단계 잡지 | [실행의 진행](/ko/smart/feedback/progress-run/) | 특성 `steps`· 방법 `step({id, state, value})`신문 - `chunk({text, step})` |
| 휴식, 취소, 퇴원 | [실행의 진행](/ko/smart/feedback/progress-run/) | `pausable` 진실이 일어나는 곳에만 `cancelable`, `minimizable` |
| 결과 : 결과, 첫 번째 실수, 보고서 | [실행의 진행](/ko/smart/feedback/progress-run/) | `run-state`, `result-text`, `errors`, `errors-total`, `retryable`, `hideable`; 이벤트 `sf-progress-run-report` |
| 둥근 모서리 패널 | 페이지 규칙 | 화면 가장자리의 전용 컨테이너에 `look="notice"`를 둡니다. ‘접기’와 ‘펼치기’로 표시 형태를 전환합니다. |
| 마지막 메시지 | [`SF.notify`](/ko/guide/functions/actions/notify/) | 결과에 따라 `status`를 표시합니다. 성공 메시지는 자동으로 사라지고, 일부 오류 또는 실패 메시지는 사용자가 닫을 때까지 유지됩니다. |

모서리에 있는 패널은 페이지의 조립일 뿐이며, SIMAI 프레임워크의 일부가 아닙니다. 여러 작업으로 구성된 공간, 그림자, 그리고 작업 모음이 제품을 완성합니다.

## 접근성

- 카드 – `label`에서 가져온 이름 영역; 제목 – `heading-level` 레벨의 실제 제목이며, 페이지 목록에 있습니다.
- 진행 지표인 ‘진행률’은 작업 진행 상태를 나타냅니다. 일시 정지 상태에서는 진행자가 “일시 정지”를 듣게 됩니다. 양이 아직 정해지지 않은 경우, 진행률은 값을 표시하지 않습니다.
- 일시중지, 완료, 일부 오류, 실패로 상태가 바뀌면 예시처럼 페이지의 정중한 알림 영역(`role="status"`)을 통해 알립니다. 진행률이 바뀔 때마다 읽어 주지는 않습니다.
- 신문은 요청에 따라 읽고 스스로 말하지 않습니다.
- 키보드 경로: 제목 → “일시 중지” → “취소” → “뒤로” → “결과”. “뒤로” 이후에는 상단 오른쪽 패널의 “복구”로 포커스가 이동하며, 이는 페이지를 변경합니다.
- 텍스트의 상태는 줄의 색깔만으로 판단하는 것이 아니라, 줄의 내용 자체로 판단합니다. “오류가 있는” 줄은 경고색이며, “성공적인” 줄은 초록색으로 표시됩니다.

## 구현 방법

:::example {id="recipes/long-job/do-dont" label="구현 방법"}
:::

- **일부 실패를 성공으로 표시하지 않습니다.** 초록색 ‘완료’ 대신 경고, 오류 개수, 처음 발생한 오류와 ‘실패 항목 다시 시도’를 보여 줍니다.
- **서버가 지원할 때만 일시 중지를 제공합니다.** 실제 작업이 멈추지 않는데 ‘일시 중지’를 누르게 하면 사용자가 아무 이유 없이 기다리게 됩니다.
- **처리 중에도 다른 작업을 할 수 있어야 합니다.** 작업을 모서리로 접거나 페이지를 떠났다가 돌아오게 하세요. 페이지 전체를 가로막는 대화상자는 필요하지 않습니다.

## AI에 전달하기

전체 블록을 복사하세요. 여기에는 움직임의 구조와 이를 구성하는 규칙이 포함되어 있습니다.

```html
<!-- 레시피 SIMAI Framework ‘오랜 수술, 출판 ui-1ed6b6c9a040.
규칙:
1. 서버에서 일하는 — sf-progress-run 작업 페이지에서: label — 인간의 말을 하는 일, caption — 어디서 언제.
2. 전개: value 및 total 작업 단위에서, unit — 형태를 통해 «|»; remaining 밀리초 단위 또는 속도로 계산한 값. 총량을 모르면 다음 항목을 생략합니다: total: 끈이 흐르고, 그 다음에 끈이 채워집니다..
3. 단계 - 특성 steps {id, title, state waiting|running|done|failed|skipped}; 한 걸음이 방법을 바꾸는 것이다. step({id, state, value}).
4. pausable — 서버가 진실로 작업을 중단하는 곳; cancelable, minimizable; 이벤트 sf-progress-run-pause/-resume/-cancel — 요청: run-state 페이지를 삽입.
5. 요약: run-state done|partial|failed|cancelled; ‘실수와 함께’ — partial 초 errors (첫째는 5), errors-total 및 retryable, 아니요 done.
6. ‘돌려보내기’ (sf-progress-run-minimize) — 페이지가 보여줍니다 look="notice" 모서리에 별도 패널로 표시합니다. ‘펼치기’» (sf-progress-run-expand) — 링크 - 페이지를 모으는 방법.
7. 만약 사람이 페이지를 떠나면, — SF.notify, 이것은 일에 대한 설명으로, 성공은 스스로 찾아오지만, “실수”와 실패는 끝날 때까지 기다리고 있습니다..
8. 페이지 상태 변경은 자신의 영역으로 발표 role="status". 관리자 화면 — data-sf-density="compact". -->
<div data-sf-density="compact">
  <sf-progress-run id="import-run" label="가격표에서 상품 가져오기_11월.xlsx»" caption="전자제품 카탈로그’ · 시작 시간 14:02"
    value="4812" total="12000" unit="개 상품|개 상품|개 상품" cancelable pausable minimizable retryable hideable>
    <script type="application/json" data-sf-settings>
      {"steps": [
        {"id": "read", "title": "파일 읽는 중", "state": "done", "duration": 8200},
        {"id": "write", "title": "상품 저장 중", "state": "running"},
        {"id": "images", "title": "이미지", "state": "waiting"}
      ],
      "counters": [
        {"id": "added", "label": "추가됨", "value": 3610},
        {"id": "updated", "label": "업데이트됨", "value": 1202},
        {"id": "errors", "label": "{n} 오류|{n} 개 오류|{n} 개 오류", "value": 0, "status": "error", "zero": "오류 없음"}
      ]}
    </script>
  </sf-progress-run>
  <p class="sr-only" role="status" id="import-live"></p>
</div>
<script type="module">
  const run = document.querySelector('#import-run');
  const live = document.querySelector('#import-live');
  run.addEventListener('sf-progress-run-pause', async () => { await api.pause(); run.setAttribute('run-state', 'paused'); live.textContent = '휴식 시간에 수입'; });
  run.addEventListener('sf-progress-run-resume', async () => { await api.resume(); run.setAttribute('run-state', 'running'); });
  run.addEventListener('sf-progress-run-cancel', async () => { await api.cancel(); run.setAttribute('run-state', 'cancelled'); });
  run.addEventListener('sf-progress-run-minimize', () => run.setAttribute('look', 'notice')); // 페이지는 각도에 있는 패널에 옮겨집니다.
  run.addEventListener('sf-progress-run-expand', () => run.setAttribute('look', 'full'));
  api.onProgress((p) => { run.setAttribute('value', String(p.done)); run.step({id: 'write', state: 'running', value: p.done, total: p.total}); });
</script>
```

## 사용처

| 제품 | 화면 |
|:---|:---|
| Larena 관리자 화면 | 상품 수입, 백업, 업데이트 |
| Docara | 문서 수집 |
| 포스트 시마이 프로 | 배송 |
| 서버 제어판 | 웹사이트 만들기 |

## 유의 사항

모서리에 있는 패널은 SIMAI 프레임워크의 독립적인 부분이라기보다는 페이지의 구성 요소입니다.

## 관련 문서

- [실행의 진행](/ko/smart/feedback/progress-run/) - 모든 구성 요소 설정
- [파일 업로드 진행률](/ko/recipes/progress/file-upload-progress/) 파일이 다운로드되면
- [시작 체크리스트](/ko/recipes/progress/onboarding-checklist/) 사람의 일은 어떠한 방식으로든
- [헤더 위에 있는 줄](/ko/smart/feedback/alert-bar/) 일하는 것이 모든 제품을 방해한다면
