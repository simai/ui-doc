const startModalSize = (Modal) => {
  const variants = {
    'question': ['Excluir a pasta “Termos”?', '<p class="m-0">A janela de confirmação mede 28rem.</p>', {size: 'question'}],
    'form': ['Renomear pasta', '<p class="m-0">A janela padrão de formulário mede 36rem e atende tarefas curtas com até cinco a sete campos.</p>', {}],
    'wide': ['Comparação de planos', '<p class="m-0">A janela larga mede 48rem e serve para leitura, tabelas e comparações.</p>', {size: 'wide'}],
    'full': ['Contrato_2026.pdf', '<p class="m-0">O documento está aberto em tela cheia.</p>', {size: 'full'}],
  };

  Object.entries(variants).forEach(([key, [title, html, options]]) => {
    const id = `modal-size-${key}`;
    if (Modal.registry.has(id)) return;

    new Modal({
      id,
      param: {
        container: '#modal-example-box',
        title,
        html,
        ...options,
      },
    });
  });
};

if (window.SF?.Loader) {
  window.SF.Loader.ready('Modal', startModalSize);
} else {
  window.addEventListener('sf-loader-init', () => window.SF.Loader.ready('Modal', startModalSize), {once: true});
}
