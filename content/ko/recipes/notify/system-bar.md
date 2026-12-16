---
title: "서비스 공지 배너"
description: "점검이나 라이선스 만료처럼 서비스 전체에 영향을 주는 상태를 헤더 위 배너로 알립니다."
---

# 서비스 공지 배너

라이선스 만료, 디스크 공간 부족, 고객 사이트 장애나 야간 점검은 어느 페이지에서나 알 수 있어야 합니다. 헤더 위 배너에 가장 심각한 메시지와 해결을 위한 동작 하나를 표시합니다. 나머지 공지는 ‘N개 더 보기’로 엽니다. 원인이 해소될 때까지 배너를 유지합니다.

## 예제

서버에서 받은 내용을 선택하세요: 표시줄은 가장 중요한 메시지를 보여주고 색이 바뀝니다. "더 3"은 나머지 메시지를 열고, "읽음"은 경고를 제거합니다.

:::example {id="recipes/system-bar/overview" label="서버 제어판" preview=sandbox log="sf-alert-bar-navigate sf-alert-bar-acknowledge sf-alert-bar-minimize" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 발생한 문제 | 어디에서 말할까요? |
|:---|:---|
| 제품 또는 서버 전반에 적용되며 조치가 필요한 경우: 라이선스, 디스크, 웹사이트 접속 불가 | 헤더 위에 있는 줄 |
| 특정 페이지 또는 섹션에 적용됩니다: 읽기 전용 섹션, 필터가 기록을 숨깁니다. | [알림](/ko/smart/feedback/alert/) 페이지의 시작 부분에서 |
| 사용자의 입력이 저장되었지만, 전송되지 않았습니다. | [토스트 메시지](/ko/smart/feedback/toast/) |
| 어제는 어떤 하루였으며, 각자 무엇을 했나요? | 알림 센터 - 관리 메뉴에 표시 |

포인트는, 원인이 계속 존재하는 한, 작동합니다. 포인트에 쿠키 동의를 추가하지 않습니다. 모든 메시지 위치 중에서 어떤 것을 선택할지 - 레시피 [메시지 형식 선택](/ko/recipes/notify/which-message/)에서 확인하세요.

## 변형

### 계획된 작업

계획된 작업에 대한 알림이 미리 제공됩니다. "완료" 표시가 24시간 동안 사라졌다가, 작업 시작 1시간 전에 다시 나타나고 더 이상 사라지지 않습니다. "완료"를 누르고, 시간을 다시 설정하세요.

:::example {id="recipes/system-bar/variants" label="계획된 작업" preview=sandbox log="sf-alert-bar-acknowledge" log_console=true log_open=false}
:::

## 상태

각 상태는 동일한 줄로 구성되어 있지만, 다른 목록을 가지고 있습니다. 서버에서 목록을 보내기 전까지, 줄은 나타나지 않습니다. 화면 상단에 위치하며, 그 아래의 내용을 움직이지 않습니다.

- **문제가 없으면 배너를 숨깁니다.** 목록이 비면 자리를 남기지 않습니다. 별도의 ‘모두 정상’ 배너도 표시하지 않습니다.
- **첫 렌더링부터 표시합니다.** 서버가 메시지 목록을 페이지와 함께 제공하면 배너도 즉시 나타납니다. 목록이 나중에 도착하면 배너를 표시하고 화면 낭독기에 알립니다.
- **상태를 확인하지 못한 경우** 배너를 생략하고 페이지 로그에 기록합니다. 상태 조회 실패 자체를 제품 장애로 표시하지 마세요.

:::example {id="recipes/system-bar/states" label="상태" preview=sandbox}
:::

## 모바일

버튼들이 텍스트 아래로 이동하여 텍스트의 시작 부분에서 시작됩니다. 마지막 버튼 아래에는 아이콘 위와 동일한 공간이 있습니다. 예를 전체 화면으로 열고, 휴대폰의 너비를 선택하세요.

:::example {id="recipes/system-bar/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리자 화면의 알림 표시줄은 화면의 밀도 설정을 따릅니다. 루트 요소에 `data-sf-density="compact"`를 적용하면 텍스트, 필드, 버튼이 다른 요소와 함께 한 단계씩 작아집니다.

:::example {id="recipes/system-bar/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 상황 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 라이선스 | "SIMAI Pro 라이센스는 11월 30일에 만료됩니다. 그 이후에는 업데이트가 제공되지 않습니다." | 주의! 라이선스. |
| 디스크 | “디스크 용량 98% 사용: 웹사이트에서 파일 및 데이터 저장 중단” · “공간 확보” | 디스크 오류 |
| 사이트 | "shop.example.ru는 이미 12분 동안 응답하지 않고 있습니다. '웹사이트 열기'" | 사이트에 접속할 수 없습니다 (502 오류). |
| 작업 | 11월 16일 02:00부터 03:00 (MSK)까지 예정된 정기적인 유지보수 작업으로 인해 패널에 접속할 수 없습니다. | 기술적인 작업을 하세요!! |
| 마크 | ‘읽기’ | “보았던 것을 알아보자” |

이 문장은 어떤 일이 발생했고, 그로 인해 어떤 결과가 초래될지 설명하고, 어떤 조치를 취해야 하는지 제시합니다. 특별한 강조나 오류 코드는 포함되지 않았습니다.

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 헤더 위의 끈, 전체 폭, 강한 덮개 | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | `size="1/2"` 에 관리, `size="1"` 웹사이트; `label` - 지역 이름 |
| 가장 큰 메시지 첫 번째 | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | `items[].level`: `error` → `warning` → `info`, 새 첫 번째 `time` |
| 눌러서 ‘읽기’ | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | `action: {label, href}`, `acknowledge: {label: '읽음'}`; 낮은 높이의 버튼 |
| “다른 N” | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | 메시지 하나 이상이 나타나면 |
| 오류는 숨기지 않는다. | [서비스 공지 배너](/ko/smart/feedback/alert-bar/) | 에서 `level: 'error'` ‘읽기’가 없고 ‘창의’가 아니라 ‘돌아다니기’가 있다. |
| 하루에 계획된 작업을 덮어 | 페이지 | `sf-alert-bar-acknowledge`가 발생하면 숨김 기한을 저장합니다. 최대 하루이지만 작업 시작 한 시간 전에는 다시 표시합니다 |
| 예를 들어 움직이는 | [세그먼트 스위치](/ko/smart/actions/segmented/) | 단지 상태를 보여주기 위해서만 |

## 접근성

- 표시줄은 ‘중요 알림’이라는 이름이 있는 영역(`label`)입니다. 페이지를 열 때 자동으로 읽지 않습니다.
- 늦게 나타난 것은 다음과 같습니다: 새로운 오류는 즉시 발생하고, 나머지는 정중하게 처리됩니다. 화면 강조 기능은 작동하지 않습니다.
- 키보드 경로: 동작 버튼 → "완료" → "더 N" → "닫기". 엔터 키와 스페이스바를 누르면; Esc 키를 누르면 "더 N" 목록을 닫고 버튼으로 포커스를 되돌립니다.
- 텍스트의 의미를 전달하기 위해 단어("오류", "경고")의 사용 여부를 기준으로 판단하며, 단순히 색상만으로 판단하지 않습니다.

## 구현 방법

- **서비스 배너는 하나만 둡니다.** 공지가 여러 개면 가장 심각한 메시지 하나와 ‘N개 더 보기’를 표시합니다. 배너를 여러 개 쌓지 마세요.
- **클릭 결과는 배너로 표시하지 않습니다.** ‘저장됨’ 또는 ‘발송 실패’는 토스트로 알리고 배너는 서비스 전체의 상태에 사용합니다.
- **해결되지 않은 오류를 숨기지 않습니다.** 디스크가 가득 차 있는 동안 배너를 유지합니다. 사용자는 배너를 접을 수 있습니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘시스템 밴드, 출판 ui-1ed6b6c9a040.
규칙:
1. sf-alert-bar — 전체 제품의 상태 및 필요한 조치; 원인이 존재하는 한 계속 유지됩니다. — sf-alert, 압력에 대한 응답 — sf-toast.
2. 헤더 위에 한 개의 끈; size="1/2" 관리자 화면, size="1" WEB에서; label="중요 알림".
3. items: {id, level: error|warning|info, text, source, time, action: {label, href}, acknowledge: {label: '읽음'}}. 첫 번째는 가장 심각한, 나머지는 "다른"에 N».
4. 실수 없어 acknowledge: 그냥 던질 수 있을 뿐이다..
5. 계획 작업 : P sf-alert-bar-acknowledge 숨기기까지 min(지금은 + 24 시간, 시작 − 1 1시간(시간)부터 시작까지 - 표시하지 않고 acknowledge.
6. 텍스트 – 무슨 일이 일어났는지와 어떤 위험이 있는지; 버튼 – 행동 동사. 감탄 부호나 오류 코드 없이. -->
<sf-alert-bar id="system-bar" size="1/2" label="중요 알림"></sf-alert-bar>
<script type="module">
  const HOUR = 3600000;
  const bar = document.querySelector('#system-bar');
  const start = Date.parse('2026-11-16T02:00:00+03:00');
  const hiddenUntil = Number(localStorage.getItem('work-hidden-until') || 0);
  const soon = Date.now() >= start - HOUR;
  const work = {id: 'work', level: 'info', text: '16 11월, 시작 시간 02:00 까지 03:00 모스크바 시간 기준 정기 점검으로 제어판을 이용할 수 없습니다.'};
  bar.items = [
    {id: 'disk', level: 'error', text: '디스크 사용률 98 %: 사이트에서 파일과 데이터베이스를 더 이상 저장할 수 없습니다.', source: '서버', action: {label: '공간 확보', href: '/server/disk'}},
    {id: 'licence', level: 'warning', text: '라이선스 SIMAI Pro 만료 예정 30 11월.', action: {label: '갱신', href: '/licence'}, acknowledge: {label: '읽음'}},
    ...(soon ? [work] : Date.now() >= hiddenUntil ? [{...work, acknowledge: {label: '읽음'}}] : []),
  ];
  bar.addEventListener('sf-alert-bar-acknowledge', (event) => {
    if (event.detail?.id === 'work') localStorage.setItem('work-hidden-until', String(Math.min(Date.now() + 24 * HOUR, start - HOUR)));
  });
</script>
```

## 사용처

- SIMAI Pro 서버 패널의 라이선스, 디스크, 웹사이트 접속 불가.
- Larena 관리자 권한 - 시험판, 계획된 작업.
- 고객 사이트 - 서비스 및 해제, `size="1"`.

## 유의 사항

“‘더 N’ 목록이 페이지의 아래쪽으로 스크롤되어 나타나고, 페이지의 흐름에 따라 이동합니다. 페이지 위에 나타나는 패널은 알림의 중심 기능이며, 여러 이벤트가 발생했을 때 나중에 확인하기 위한 또 다른 도구입니다.”

## 관련 문서

- [서비스 공지 배너](/ko/smart/feedback/alert-bar/) - 구성 요소
- [메시지 형식 선택](/ko/recipes/notify/which-message/)
- [알림](/ko/smart/feedback/alert/), [토스트 메시지](/ko/smart/feedback/toast/)
