---
title: "파일 업로드 진행률"
description: "파일을 추가하면 진행 상태, 남은 작업, 파일별 실패 이유와 다시 시도할 동작을 표시합니다."
---

# 파일 업로드 진행률

사용자는 파일을 첨부하거나 드롭한 뒤 각 파일의 진행률과 완료 여부를 확인할 수 있어야 합니다. 업로드에 실패하면 해당 행에 원인과 ‘다시 시도’를 표시합니다. 파일이 열 개를 초과하거나 예상 업로드 시간이 30초를 넘으면 행을 화면 모서리의 패널에 모아 다른 작업을 계속할 수 있게 합니다.

## 예제

선택하거나 파일을 추가하세요 – “무작위로” 로 처리됩니다. 10개 이상의 파일이나 30초 이상의 파일은 무시됩니다.

:::example {id="recipes/file-upload-progress/overview" label="뉴스에 대한 문서" preview=sandbox log="sf-file-upload-rejected sf-file-upload-retry sf-file-upload-detach sf-progress-run-cancel sf-progress-run-minimize sf-progress-run-retry" log_console=true log_open=false}
:::

## 언제 사용하나요?

| 상황 | 권장 구성 |
|:---|:---|
| 파일은 기록, 편지, 메시지에 적용됩니다. | 이 레시피 |
| 10초까지 파일을 다운로드하고 30초 미만으로 다운로드 | 각각의 땅에, 각각의 땅에 |
| 10 초 이상의 파일 또는 30 초 이상의 다운로드 | 끈은 화면의 각도에 하나의 패널으로 굴러집니다. |
| 레코드에 첨부할 이미지 한 장 | 한 그림의 필드 |
| 서버에서 내용을 분석하는 파일 가져오기(표 또는 사이트 압축 파일) | 레시피 [장시간 작업](/ko/recipes/progress/long-job/) |
| 사람 없이 다운로드, 예를 들어 동기화 | 경고 센터 또는 경고 센터 |

## 상태

:::example {id="recipes/file-upload-progress/states" label="상태" preview=sandbox}
:::

## 모바일

전화에서 파일을 이동할 때, 다른 방법이 없어서 “파일 선택”이 계속 나타납니다. 화면 아래쪽 전체 폭으로 거의 이루어진 화면의 아래쪽에 패널이 나타납니다. 전체 화면으로 예시를 열고, 전화의 너비를 선택하세요.

:::example {id="recipes/file-upload-progress/phone" label="전화번호" preview=sandbox}
:::

## 밀도

관리 화면의 파일 영역에서, 압축 밀도를 `data-sf-density="compact"`로 설정하면 화면의 영역, 줄 및 슬롯의 크기를 줄입니다.

:::example {id="recipes/file-upload-progress/density" label="밀도" preview=sandbox}
:::

## 문구 작성

| 상황 | 권장 구성 | 그렇지 않아요. |
|:---|:---|:---|
| 타이틀이 오지 않았다. | “스메트.zip: 이러한 파일은 적합하지 않으며, PDF, DOCX, XLSX, JPG, PNG 파일이 더 적절합니다.” | “잘못된 파일 형식” |
| 너무 큰 | 비디오.mov : 340 MB - 20 MB 이상 | “파일이 너무 크다” |
| 떨어진 | “62%의 링크가 끊어졌다” · “다시” | “다운로드 오류 (ERR_NETWORK)” |
| 패키지 결과 | 46개 중 48개가 업로드되었습니다. 2개의 파일이 업로드되지 않았습니다. · "다시 시도" | “실수 준비가 되었습니다.” |

## 구성 요소

| 요소 | 요소 | 설정 |
|:---|:---|:---|
| 포인트 프레임 및 형식의 영역 | [파일 다운로드](/ko/smart/forms/file-upload/) | `formats`, `accept`, `max-size`, `multiple` |
| 파일 라인 : 유형, 이름, 크기, 비율 | [파일 다운로드](/ko/smart/forms/file-upload/) | `items[]`: `state: 'process'`, `progress` |
| 허용되지 않는 파일은 입력 필드 아래에 안내하고, 업로드 실패는 해당 행에 이유와 ‘다시 시도’를 표시합니다 | [파일 다운로드](/ko/smart/forms/file-upload/) | 이벤트 `sf-file-upload-rejected`; `state: 'error'`, `errorMessage`, `retryText` |
| 꼬리 꼬리: "M에서 N" 남아있다, 취소, 굴복 | [장시간 작업](/ko/smart/feedback/progress-run/) | `look="notice"`, `total`, `value`, `remaining`, `cancelable`, `minimizable`; 각도 - 페이지의 위치 |
| 언제 구석으로 가는가 | 페이지 | 10개 이상의 파일 또는 30초 이상의 평가 |
| 메시지에 투자 - 이름의 지분 반지 | [진보의 반지](/ko/smart/feedback/progress-ring/) | `size="1/3"`, `value`, `label` |
| 짧은 파일을 첨부한 후 ‘파일이 첨부된’ | [`SF.notify`](/ko/guide/functions/actions/notify/) | `status: 'success'`; 실수와 함께 결과는 크리스티스 전 패널에 남아 있습니다. |

## 접근성

- 존은 파일 선택 버튼으로, 레이블과 파일 형식을 제공합니다. 엔터 키 또는 스페이스바를 누르면 파일 선택 창이 나타납니다.
- 줄에서 이름, 크기, 그리고 비율이 함께 읽힙니다. 비율은 진행률을 나타내는 막대입니다.
- 행렬 오류 - 해당 텍스트로 인해; "재생" - 파일 이름의 버튼.
- 모서리에 있는 패널이 초점을 잡지 못합니다. "48개의 파일 로딩 중" 메시지로 종료됩니다.
- 키보드 경로: 영역 → 줄 (삭제, 복사) → 모서리에 있는 패널 (접기, 취소).

## 구현 방법

- **각 파일 행에 실패 이유를 표시합니다.** “banner.jpg: 62%에서 연결이 끊겼습니다” 옆에 ‘다시 시도’를 둡니다. 일반적인 ‘업로드 실패’만 표시하지 마세요.
- **대량 업로드 중에도 다른 일을 할 수 있게 합니다.** 파일이 열 개를 넘거나 30초보다 오래 걸리면 양식에 48개 행을 펼치는 대신 모서리 패널 하나에 묶습니다.
- **성공은 짧게, 오류는 닫을 때까지 알립니다.** ‘파일 업로드 완료’는 자동으로 사라집니다. 오류가 있으면 사용자가 읽고 닫을 수 있도록 결과를 남깁니다.

## AI에 전달하기

```html
<!-- 레시피 SIMAI Framework ‘파일을 업로드 하 고 진행, 출판 ui-1ed6b6c9a040.
규칙:
1. sf-file-upload multiple 초 formats, accept, max-size; 라인 — items[] {id, name, fileSize, state: process|done|error, progress, errorMessage, retryText: '다시 시도'}.
2. 로딩을 하게 됩니다. uploader 페이지 또는 서버; 오류 메시지는 "연결이 끊어졌습니다"로 표시됩니다. 62 %»), sf-file-upload-retry 반복하는.
3. 더 보기 10 파일 또는 더 오래 평가 30 2초 - 라인은 그리지 않고, 패키지는 떠나지 않습니다. sf-progress-run look="notice" 화면의 모서리 (total, value, remaining, cancelable, minimizable); 실수로 결론을 내리기 — run-state="partial", result-text, errors, retryable.
4. 결말은 실수 없음 — SF.notify({status: 'success', title: '파일 업로드 완료'}).
5. 메시지에 대한 투자 — sf-progress-ring size="1/3" 파일 이름으로. -->
<sf-file-upload id="files" multiple max-size="20971520" link-text="파일을 선택하거나" text="여기에 끌어다 놓으세요"
  formats="PDF, DOCX, XLSX, JPG 또는 PNG, 까지 20 MB" accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"></sf-file-upload>
<div class="upload-corner" hidden><sf-progress-run look="notice" label="사진 업로드" unit="개 파일" cancelable minimizable></sf-progress-run></div>
<script type="module">
  const files = document.querySelector('#files');
  const toCorner = (list) => list.length > 10 || list.reduce((sum, file) => sum + file.size, 0) / speed() > 30;
  files.uploader = async (file, {signal, onProgress}) => {
    const answer = await upload('/api/files', file, {signal, onProgress});
    return {value: answer.id, href: answer.url};
  };
  files.addEventListener('sf-file-upload-finished', () => SF.notify({status: 'success', title: '파일 업로드 완료'}));
</script>
```

## 사용처

- Larena의 레코드와 ‘파일’ 섹션
- SIMAI 프로 채팅 메시지 - 투자 반지.
- 우편에 편지를 넣어주세요.

## 유의 사항

파일 목록의 각 줄이 화면의 모서리로 자동 줄이지 않습니다. 이는 예시와 같이 페이지가 처리하는 방식입니다.

## 관련 문서

- [파일 다운로드](/ko/smart/forms/file-upload/) - 구성 요소
- [장시간 작업](/ko/recipes/progress/long-job/) - 서버에 대한 수입 및 다른 작업
- [페이지의 첫 렌더링](/ko/recipes/progress/first-paint/)
