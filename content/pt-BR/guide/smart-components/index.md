---
title: "Componentes inteligentes"
description: "Consulte o padrão de componentes inteligentes do SIMAI Framework: interface em quatro partes, diretório com cinco arquivos, visualizações iniciais, portas declaradas no elemento, runtime compartilhado, composições, dados, pacotes, idiomas e acessibilidade."
---

# Componentes inteligentes

O padrão de componentes inteligentes do SIMAI Framework se aplica tanto a um interruptor quanto a uma tela completa de administração. Use este guia para incluir componentes em páginas, compor telas, conectar dados e desenvolver componentes.

> **Status.** Este guia cobre o `simai.smart-component` 1.3.15, o vocabulário `simai.smart-vocabulary` 1.1.5 e a pasta do componente da versão 1.4 com cinco arquivos escritos pelo autor. Cada componente inteligente SIMAI Framework tem um manifesto padrão, uma visão inicial e uma pasta da versão 1.4. Veja o [Comparação com o modelo anterior](/pt-br/guide/smart-components/comparison/) para saber como os conceitos anteriores mapeam o padrão atual.

## Visão geral do modelo

Cada componente inteligente expõe a mesma interface de quatro partes:

:::diagram {engine=mermaid title="Interface de componentes inteligente: configurações e ações entram, valores e eventos saem"}
flowchart LR
    settings["Configurações"] --> box["Componente inteligente: parte ou composição"]
    actions["Ações"] --> box
    box --> values["Valores"]
    box --> events["Eventos"]
:::

- **Configurações** e **ações** são entradas. A montagem da página ou pai fornece configurações e solicita ações.
- **Valores** e **eventos** são saídas. Eles descrevem o que o componente contém e o que aconteceu.
- Estas quatro listas compõem toda a interface visível para as ferramentas de página, Studio e IA.

Os componentes visam navegadores modernos. Eles contam com recursos disponíveis em todos os principais motores do navegador e usam capacidades específicas do motor apenas como melhorias. Para a política do navegador, consulte [Navegadores](/pt-br/guide/smart-components/runtime/#navegadores). O padrão não especifica versões mínimas do navegador.

Internamente, um componente pode ser uma **parte**, implementada diretamente em código, ou uma **montagem**, composta por partes e descrita por três conceitos:

| Conceito | Significado |
|:---|:---|
| **Partes** | Componentes atribuídos a papéis como pesquisa, lista ou fonte |
| **Datos** | Valores de montagem nomeados, cada um com um dono |
| **Regras** | Quando → Apenas se → Fazer |

As peças leem e escrevem dados. As regras tratam eventos, para que as peças possam trabalhar juntas sem ligar diretamente. Uma montagem expõe a mesma interface que uma peça e pode ser anidada numa montagem maior.

## Por onde começar

| Tarefa | Páginas |
|:---|:---|
| Adicionar um componente à página | [Modelo de componentes](/pt-br/guide/smart-components/model/), [Na página](/pt-br/guide/smart-components/page/), [Slots](/pt-br/guide/smart-components/slots/) |
| Construir uma tela a partir de componentes | [Composições de componentes](/pt-br/guide/smart-components/assemblies/), [Regras](/pt-br/guide/smart-components/rules/), [Dados do servidor](/pt-br/guide/smart-components/data/), [Preferências de visualização](/pt-br/guide/smart-components/view-preferences/) |
| Exibir e editar as propriedades do registro | [Campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/), [Galeria de tipos de propriedade](/pt-br/guide/smart-components/property-types/) |
| Escreva um componente | [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/), [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/), [Marcação e templates](/pt-br/guide/smart-components/markup/), [Verificações](/pt-br/guide/smart-components/quality/), [Regras para autores](/pt-br/guide/smart-components/authors/) |
| Trabalho em estúdio ou com IA | [Studio](/pt-br/guide/smart-components/studio/), [Ferramentas de IA](/pt-br/guide/smart-components/ai/) |
| Solicite parceiros ou componentes de projeto | [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/), [Verificações](/pt-br/guide/smart-components/quality/) |

## Páginas desta seção

- O [Modelo de componentes](/pt-br/guide/smart-components/model/) cobre os quatro membros da interface, tipos, valores, ações e resultados, efeitos colaterais e versão da interface.
- O [Na página](/pt-br/guide/smart-components/page/) cobre eventos e ações de elementos, botões `data-sf-action` e pedidos que podem ser recusados.
- O [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) mostra onde desenvolver um componente, que cinco arquivos para escrever e quais arquivos a compilação gera. Também cobre nomes reservados, o manifesto completo, visualizações salvas, impressões digitais do contrato e exemplos.
- O [Marcação e templates](/pt-br/guide/smart-components/markup/) cobre os modelos HTML, o estado da marcação, a marcação estático e a hidratação.
- O [Composições de componentes](/pt-br/guide/smart-components/assemblies/) cobre dados de um só proprietário, chaves derivadas, papéis e ligamentos, mostrando e escondendo partes, papéis por registro, layouts, a interface, o quadro e o escopo de instância.
- O [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/) cobre instantâneos em tempo de compilação de visualizações iniciais, esqueletos de instantâneos ou linhas reais e reserva de espaço antes da execução do código. Explica a hidratação, as três fases de uma primeira pintura de montagem sem mudanças de layout, e como iniciar as peças imediatamente, quando mostrado, ou quando aberto.
- O [Carregamento e runtime compartilhado](/pt-br/guide/smart-components/runtime/) cobre a página do tempo de execução de elementos inteligentes compartilhados, seu ABI, ordem de carregamento e suporte do navegador.
- O [Regras](/pt-br/guide/smart-components/rules/) cobre gatilhos, passos suportados, leituras e condições, esperando pelo hospedeiro, ramos de retenção, execução concorrente e prevenção de loop.
- O [Dados do servidor](/pt-br/guide/smart-components/data/) cobre portas, declarando uma porta em um elemento, a primeira resposta e revalidação de fundo, fontes, respostas do hospedeiro, os sete estados de dados, alterações e fluxos.
- O [Preferências de visualização](/pt-br/guide/smart-components/view-preferences/) cobre como armazenar as alterações visuais de um usuário, incluindo a chave de preferência, campos de valor, armazenamento do host `SF.Preferences`, e reiniciar.
- O [Slots](/pt-br/guide/smart-components/slots/) cobre o conteúdo da página dentro de um componente, slots com uma interface e slots por registro.
- O [Campos de formulário](/pt-br/guide/smart-components/forms/) cobre os valores do formulário, reinicia, valida, usando uma montagem como um formulário, e os valores herdados.
- O [Campos por tipo de propriedade](/pt-br/guide/smart-components/field-renderers/) descreve o `SF.fieldRenderers`, que mostra uma propriedade de registro em uma vista, editor ou célula de acordo com o seu tipo.
- O [Galeria de tipos de propriedade](/pt-br/guide/smart-components/property-types/) mostra cada tipo de propriedade na visualização e modos de edição.
- O [Entradas: Linhas e nós](/pt-br/guide/smart-components/entries/) cobre o estado de registro, seleção, registros em células e janelas para listas grandes.
- O [Janelas e painéis](/pt-br/guide/smart-components/layers/) cobre a pilha de camadas compartilhada, foco, razões para fechar e pedir ao usuário.
- [Aparência](/pt-br/guide/smart-components/look/) explica quando usar uma configuração, um modelo ou um novo componente e quais variáveis CSS são públicas em cada nível.
- O [Idioma](/pt-br/guide/smart-components/language/) cobre arquivos de língua, procurando strings por chave em uma regra, rótulos para listas fixas, precedência de língua e plurales.
- O [Acessibilidade](/pt-br/guide/smart-components/accessibility/) cobre nomes acessíveis, chaves e suas ações, e anúncios de montagem.
- O [Nomes e vocabulário compartilhado](/pt-br/guide/smart-components/names/) cobre nomes de rótulo, verbos, termos de dados e alias para nomes mais antigos.
- O [Pacotes de parceiros e projetos](/pt-br/guide/smart-components/packages/) cobre os prefixos de pacote, o acesso através da interface pública e um registro de elementos para cada versão de pacote principal.
- O [Verificações](/pt-br/guide/smart-components/quality/) cobre verificações de compilação, o ambiente de teste de administração usado antes da liberação, perfis de qualidade, verificações de IC e o log de depuração.
- O [Regras para autores](/pt-br/guide/smart-components/authors/) explica quando regenerar arquivos após uma alteração de contrato, retomar um instantâneo após uma mudança visual e bloquear a versão após mudar arquivos.
- O [Studio](/pt-br/guide/smart-components/studio/) mostra como o editor de montagem apresenta o modelo e o preserva ao abrir e salvar.
- O [Ferramentas de IA](/pt-br/guide/smart-components/ai/) descreve o resumo lírico por máquina, os manifestos de amostras, o catálogo de peças e a correção de um manifesto.
- [Comparação com o modelo anterior](/pt-br/guide/smart-components/comparison/) mapeia conceitos anteriores aos seus equivalentes atuais.

## Fontes

- Padrão de autoria: `simai.smart-component` 1.3.15. Para o padrão de pasta de cinco arquivos (1.4), veja `docs/developer/component-files-1.4-report.md` em `simai/ui-source`.
- Tempo de execução compartilhado e portas declaradas por elementos: veja `docs/developer/shared-runtime.md` e `docs/developer/early-port.md` no `simai/ui-source`.
- Registros de conexão, inventários e verificações de versão: `simai.linkage` 1.0.0.
- Vocabulário compartilhado: `simai.smart-vocabulary` 1.1.5.
- Resumo da AI: `build-ai-summary.mjs` gera `simai.smart-component.ai.json` a partir do padrão, vocabulário, manifestos de amostras e `parts-catalogue.json`, o catálogo de interface para os componentes na distribuição.

O texto em inglês do padrão é autoritário se as descrições diferem.
