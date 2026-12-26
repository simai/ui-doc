// يوضح المثال فشل state دون طلب حقيقي: الإطار ليس له أصل ، لذلك سينتهي الطلب إلى موقع التوثيق بخطأ CORS في وحدة التحكم. الجواب هنا هو 404 عادي.
const realFetch = window.fetch.bind(window);
window.fetch = (input, init) => String(input).includes('/parts/missing/')
  ? Promise.resolve(new Response('', { status: 404, statusText: 'Not Found' }))
  : realFetch(input, init);
document.getElementById('part-missing').setAttribute('src', '/ar/parts/missing/');
