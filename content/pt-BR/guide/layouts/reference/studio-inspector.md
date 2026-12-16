---
title: "Inspetor de layouts"
description: "O inspetor de layouts permite alterar o JSON e consultar imediatamente a validação, o hash, o HTML e os diagnósticos."
---

# Inspetor de layouts

No **inspetor de layouts**, é possível alterar o JSON e ver o resultado na hora. Ele usa a mesma distribuição fixada do Core e executa a validação, a normalização e a renderização reais. Mostra o hash do documento, o HTML gerado e os diagnósticos com o caminho do campo incorreto. A prévia fica em um iframe isolado que não executa scripts da saída. Os estilos básicos ajudam a visualizar a estrutura. O projeto fornece a aparência e o comportamento finais.

Experimente alterar o tipo de um nó para `unknown.type`. Será exibido um erro com o caminho do campo.

O inspetor está nas páginas sobre layouts desta documentação. A lista “Exemplo” inclui um catálogo, uma página informativa e uma interface composta.

:::internal_preview {size="tall" title="Exemplo interativo"}
[Abrir a demonstração](/pt-br/demos/guide/layout-inspector/)
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.html" lang="html" title="index.html"}
:::

:::code {src="../../../../../examples/guide/layout-inspector/index.pt-BR.js" lang="javascript" title="index.js"}
:::

Use o inspetor para estudar um exemplo, preparar um arquivo de referência, discutir um erro ou delegar uma tarefa a uma IA. O projeto continua responsável pelo acesso e pela publicação.
