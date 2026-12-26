// الحاوية على الصفحة من الحمل الأول وهي المنطقة الحية: يتم قراءة نخب وضعت في ذلك ، وبالتالي فإن الخبز المحمص نفسه لا يحتاج إلى role. تحدد الحاوية الزاوية والنظام والفجوة ؛ كل نخب يزيل نفسه عند إغلاقه أو عندما يحين وقته.
const initializeToastContainer = () => {
  const trigger = document.getElementById('toast-container-trigger');
  const container = document.getElementById('toast-container-demo');
  if (!trigger || !container || trigger.dataset.exampleReady === 'true') return;
  trigger.dataset.exampleReady = 'true';

  trigger.addEventListener('click', () => {
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('heading', 'مشروع حفظ');
    toast.setAttribute('duration', '5000');
    toast.setAttribute('close-label', 'إغلاق الرسالة');
    container.append(toast);
  });
};

initializeToastContainer();
