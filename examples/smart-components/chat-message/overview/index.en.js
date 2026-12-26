// The host hands the message in; the element draws it and reports what the
// person does. Nothing is loaded here.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-message');
  const node = document.querySelector('#chat-message-overview');
  if (!node || node.dataset.exampleReady === 'true') return;
  node.dataset.exampleReady = 'true';
  node.message = {
    id: 'msg_03',
    role: 'assistant',
    status: 'completed',
    verification: 'verified',
    html: '<h2>Vacation</h2><p>Annual vacation — <strong>28 calendar days</strong>[1]. Submit a request to reschedule[2].</p><ul><li>Article <code>Russian Labor Code 115</code></li></ul>',
    text: 'Annual vacation — 28 calendar days[1]. Submit a request to reschedule[2].',
    sources: [
      {n: 1, kind: 'base', title: 'Vacation policy', excerpt: 'Employees are entitled to annual paid leave of 28 calendar days.'},
      {n: 2, kind: 'web', title: 'Labor Code, Article 124'},
    ],
    summary: {text: 'Found 2 sources and checked the answer'},
  };
};

initialize();
