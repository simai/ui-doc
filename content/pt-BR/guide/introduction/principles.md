---
title: "Princípios"
description: "Conheça os princípios que orientam o uso e a evolução do Framework."
---

# Princípios

Os princípios a seguir orientam todo o guia.

1. **Uma única fonte.** As alterações são feitas no código-fonte do Framework, que gera os arquivos de distribuição. A documentação, as referências e os contratos legíveis por máquina derivam da mesma fonte e são conferidos com ela.
2. **Versões fixas.** O projeto usa uma versão específica do Framework. A equipe escolhe quando migrar para uma nova versão.
3. **Mudanças previsíveis.** Antes de remover um nome público, o Framework publica um aviso. Toda alteração que exige ajustes no projeto entra no histórico com a data de remoção e segue o [ciclo de vida das alterações e as regras de compatibilidade](/pt-br/guide/connection/change-lifecycle/).
4. **Regras consistentes.** Todos os controles usam a mesma escala de tamanhos, os mesmos nomes de configuração, o evento `change` para mudanças de valor e os mesmos papéis semânticos de cor. Uma exceção a essas regras é tratada como defeito.
5. **Padrões da web.** O Framework usa recursos nativos dos navegadores: variáveis CSS, camadas da cascata, `light-dark()`, propriedades lógicas para escrita da esquerda para a direita e da direita para a esquerda, elementos HTML personalizados (Custom Elements) e navegação por teclado. O projeto dispensa npm e empacotador.
6. **Contratos legíveis por máquina.** Cada componente inteligente tem um manifesto. As alterações têm um histórico, a distribuição tem um registro de versão e o layout tem um esquema JSON. As pessoas leem o guia. As ferramentas de IA e as verificações automáticas consultam os contratos. Ambos descrevem o mesmo comportamento.
7. **Base aberta.** O Core, o Loader, os utilitários, os componentes, os componentes inteligentes, os padrões e as portas do Framework são distribuídos sob a licença Apache 2.0, inclusive para uso comercial. A licença não concede direitos sobre os nomes SIMAI e SIMAI Framework. Os componentes do pacote de um produto seguem a licença desse produto. Veja [Pacotes de componentes de produtos](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos). O código de terceiros incluído na distribuição mantém suas próprias licenças.
8. **Extensão por pacotes.** Os projetos compartilham o mesmo núcleo, o que permite atualizações centralizadas. Para estender o Loader, a base dos componentes inteligentes ou o sistema de idiomas, use os pontos de extensão previstos:
   - registro de pacotes com `SF.RuleLoader.registerPackage` e a declaração `SF_BOOT_CONFIG.packages`. Veja [Pacotes de componentes](/pt-br/guide/connection/loader/#pacotes-de-componentes);
   - registro de idiomas com `SF.language.register` e `SF.language.registerAll`. Veja [Idioma personalizado e seleção explícita do idioma](/pt-br/guide/size-and-type/language/#cadastre-um-idioma-e-selecione-o-explicitamente);
   - seleção de tema. Veja [Como a página escolhe o tema](/pt-br/guide/colour/themes/#como-a-página-seleciona-o-tema) e [Tema personalizado do projeto](/pt-br/guide/colour/themes/#temas-personalizados-do-projeto);
   - registro de tipos de composição. Veja [API de composição e renderização](/pt-br/guide/layouts/reference/api/) e [Tipo personalizado](/pt-br/guide/layouts/reference/custom-type/).

   Um pacote de extensão reúne componentes inteligentes de um mesmo responsável e segue o padrão `simai.component-package`. Veja [Pacotes de componentes de produtos](/pt-br/guide/introduction/structure/#pacotes-de-componentes-de-produtos) e [Pacote de componentes (`simai.component-package`)](/pt-br/guide/standards/map/#pacote-de-componentes-simai-component-package). O pacote acrescenta funcionalidades sem substituir os arquivos do Framework nem modificar seu código na página. A API pública de extensão tem um compromisso de compatibilidade. Suas mudanças são registradas no histórico, conforme o [ciclo de vida das alterações e as regras de compatibilidade](/pt-br/guide/connection/change-lifecycle/).
