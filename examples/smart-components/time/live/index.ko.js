// now가 없으면 독자의 시계를 기준으로 상대 시간을 매분 갱신합니다.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
