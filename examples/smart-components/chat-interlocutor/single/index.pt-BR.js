// Um interlocutor é um nome, não uma escolha: o botão é inerte.
const initialize = async () => {
  await customElements.whenDefined('sf-chat-interlocutor');
  const picker = document.querySelector('#chat-interlocutor-single');
  if (!picker || picker.dataset.exampleReady === 'true') return;
  picker.dataset.exampleReady = 'true';
  picker.options = [{id: 'personal', title: 'Meu assistente'}];
};

initialize();
