// لا الآن: العنصر يحسب من ساعة القارئ ويرسم نفسه مرة أخرى كل دقيقة بينما تكون اللحظة نسبية.
const time = document.querySelector('#time-live');
if (time && !time.getAttribute('datetime')) time.setAttribute('datetime', new Date().toISOString());
