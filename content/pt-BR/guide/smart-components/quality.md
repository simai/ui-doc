---
title: "Verificações"
description: "Consulte as verificações dos componentes, os testes de integração contínua, as medições do ambiente de demonstração e a interpretação dos níveis de prontidão e dos registros de depuração."
---

# Verificações

A compilação do SIMAI Framework rejeita qualquer componente que falhe em uma verificação do padrão, inclusive na verificação de versão 27a. As seções agrupam essas verificações por finalidade. Os números entre parênteses identificam os requisitos do padrão. O perfil de qualidade define limites numéricos. A referência informa separadamente o nível de prontidão e a fase do ciclo de vida.

## Contrato e código

- O manifesto passa validação do esquema. Os nomes usam o kebab- case e evitam palavras reservadas. Os campos de nível superior vêm de uma lista fechada. O validador verifica o texto fonte para chaves de objeto duplicadas (1).
- A compilação gera código de elemento, métodos, regra Loader e a entrada de registro do manifesto (2). Com o formato de diretório 1.4, cinco entradas mantidas pelo autor produzem sete arquivos: `rule.js`, `aliases.json`, `meta.mjs`, `studio.fixture.json`, `studio.scenario.json`, `probe.json` e `smart.manifest.json`. Qualquer diferença entre um arquivo gerado e a saída de compilação esperada falha na verificação.
- Cada modelo de análise e cada nome que ele refere existe (3).
- Cada ícone existe na fonte icon (9).
- Cada porta de hospedagem enviada passa pelo seu esquema (10).
- Nomes de eventos e cargas úteis seguem o vocabulário (11).
- Os nomes de membros do trait não colidem com os nomes de membros do componente (18).
- O componente declara todos os efeitos colaterais e especifica a sua versão (19). Esta verificação também cobre a acessibilidade no navegador, conforme descrito abaixo.

## Composições, vínculos e regras

- Cada ponto de conexão e conexão corresponde à interface e tipo da parte. Cada tecla tem um proprietário. As conexões em todos os níveis não formam ciclos. As teclas derivadas usam apenas as operações permitidas e não formam ciclos. As configurações constantes de um papel são válidas para a sua parte. O `each` nomeia uma tecla de lista, e as teclas booleanas `if` e `hidden`. Um layout contém um `<x-role>` para um papel com o `each`. Se a marcação de localização estiver dentro de um painel de contêineres, o contêiner usa a lista de funções como itens (4).
- Cada regra tem um `id` único e refere eventos, ações, chaves e campos de carga útil existentes. Passos, leituras e condições vêm de listas fechadas. As mutações não podem usar o `latest`. Cada gatilho aparece apenas uma vez numa lista de gatilhos, e o `from` lê apenas campos compartilhados por todos os gatilhos. Uma leitura do `{"outcome": …}` ocorre apenas dentro do `otherwise`. O tempo de execução verifica os gatilhos e campos de carga útil novamente no tempo de carga (5).
- A interface de montagem está completa. Cada valor nomeia uma chave e pelo menos uma regra emite cada evento declarado (6).
- Cada interface de uma lista `accepts` de slots ressolve. Nenhum exemplo tem uma slot rejeitada. Quando uma slot repetida recebe uma nova lista, ela preserva as instâncias existentes (31).
- Duas instâncias de cada exemplo de montagem executam na mesma página, mantenham as chaves separadas e produzam IDs únicos. Nenhum modelo gera IDs a partir de um contador (32).
- A compilação registra a impressão digital do contrato. Remover ou mudar um membro desde a versão anterior requer uma nova versão principal. Adicionar um membro requer uma nova versão menor. Cada papel preenchido com o `@<major>` resolve para essa versão principal. Um exemplo de montagem rejeita uma parte com um membro da interface alterado que ele usa e relata o motivo (35).
- O candidato do par de frameworks executa a sonda de escopo de instância e concorrencia (`tests/browser/instance-scope.browser.mjs`) em um navegador para cada exemplo. Montar e remover uma instância 100 vezes não deixa manipuladores, temporizadores, pedidos, fluxos ou observadores. Uma regra `drop` recusa um segundo gatilho cancelável com o `busy`. Uma regra `latest` aborta o pedido anterior. Um passo que excede o `timeout` retorna o `unavailable` (36).

## Exemplos e teste de conformidade

- Cada exemplo renderiza e satisfaz as suas afirmações `expect`. Um exemplo de montagem scripted produz o registro esperado (7).
- Pelo menos um exemplo exercita cada tecla declarada no teclado (16).
- A sonda de conformação `probe.json` passa contra o elemento construído (20).
- A documentação do componente segue a versão 2 do padrão da página do componente inteligente (13).

## Primeira renderização

- Cada componente tem uma visão inicial. A compilação captura um instantâneo do navegador para cada exemplo, os instantâneos são cometidos e o modo de verificação dos instantâneos não encontra nenhum desfecho (8).
- Um instantâneo é idêntico entre as rodadas e fica dentro de 8 KB, a menos que o exemplo declare um sobreposição com o `"first-paint": {"max-bytes", "why"}` (24).
- Cada exemplo é estático sem um navegador ou nomes não resolvidos (21).
- As caixas de limites estáticos e ao vivo concordam com ±0,5 px. Cores, propriedades de acessibilidade (rolo, nome e estado), e os valores do formulário correspondem. Falta um marcador estático 21. A comparação ainda é executada (22).
- Hidratando a marcação estático produz uma instância, com 0 px de mudança de layout e sem moldura em que o componente desaparece (23).
- Em todos os exemplos, o esqueleto declarado corresponde à caixa de limites finais. Nas larguras do visor de 1280 e 390 px, uma primeira pintura de montagem dá a cada parte os seus limites finais dentro de ±0,5 px, incluindo as partes medidas com o seu contêiner fechado, bem como abertas. A medição começa quando as folhas de estilo da primeira pintura chegam e cobrem três fases: HTML e folhas de estilo, hidratação e chegada de dados. Cada exceção conhecida registra a sua razão e deslocamento medido (24).
- Uma parte que não começou carrega nenhum código e não solicita dados. Abrindo-o ou rolando-o para a vista carrega o código e os dados uma vez cada. O esqueleto permanece visível até que os dados cheguem. Reabrindo-o não carrega nada (33).

## Dados

- Um componente com uma porta passa pela suíte de testes e reproduz as respostas gravadas através do adaptador gerado (25).
- Cada resposta do hospedeiro leva um componente de dados para um estado no vocabulário. Ele aceita o `populated` apenas como um nome (26).
- Enquanto `total-exact` for `false`, a contagem aparece com um til à esquerda (`~N`, item 29).

## Campos, camadas e registros

- As verificações de campo de formulário cobrem o valor enviado, reiniciar, desativar e validar apenas a leitura, e o comportamento que bloqueia a submissão. Uma parte excluída pelo `if` não contribui com um valor nem com um erro de validação. Os campos num contêiner oculto não enviam valores nem bloqueiam a submissão. Um componente Os campos internos permanecem fora do formulário de página. Um conjunto de formulários `valid` e `value` corresponde aos de um formulário nativo embrulhado ao redor (14).
- Uma camada move o foco dentro, aprisiona-a e a restaura com um alvo de reposição. Apenas a camada superior manipula o Escape e os cliques externos (15).
- Com grandes conjuntos de registros, seleção e estado por registro sobrevivem a uma nova lista `items`. A reprodução de um registro preserva o foco e a seleção dentro dele. O componente cumpre os limites de perfil de qualidade sob o enrolamento da CPU (17). Veja [Entradas, linhas e nós](/pt-br/guide/smart-components/entries/).

## Acessibilidade e idioma

- Cada exemplo é executado em um navegador. Verifica o papel, nome exato acessível, comportamento do teclado, anel de foco, alterações de valores e resultados do núcleo de machado (segunda parte da verificação 19). Veja [Acessibilidade](/pt-br/guide/smart-components/accessibility/).
- Cada arquivo de idioma enviado marca a interface completa e as chaves de regra e inclui cada string `runtime` da língua fonte. Mensagens selecionadas por papéis de montagem de referência de código e usa códigos de caso de kebab. Formulários pluriais seguem as regras de idioma e incluem `other` e `{n}`. Cada código de mensagem literal em uma regra tem uma string correspondente. As entradas de lista fixa não contêm texto de exibição. Cada um tem uma rótulo em `roles.<role>.items` ou `roles.<role>.columns` (12).

## Fidelidade do manifesto

- Todas as variáveis CSS com aparência público lidas pelo código (`--sf-<tag>-<name>` com um retalho) aparecem em `css-variables`. O manifesto declara os efeitos colaterais presentes no código. Nenhuma seção do manifesto é copiada por byte de outro componente (28).
- Um manifesto convertido do formato anterior não contém itens `unmapped`. O registro de alterações documenta cada item `partial` (27).
- Versão de rastreamento de alterações de arquivos em `simai.linkage` 1.0.0. Cada unidade tem um descritor com seu identificador, versão, hash de todos os seus arquivos e dependências. Uma versão falha se uma unidade mudar hash sem uma mudança de versão. Um comando recalcula hashes e dependências. As atualizações de versões são explícitas. Esta verificação aplica-se a partir do primeiro par de frameworks que envia o inventário de unidades (27a). Veja [Diretrizes de autoria](/pt-br/guide/smart-components/authors/).
- Os nomes Framework usam o `sf-`. Os pacotes de parceiros usam o seu próprio prefixo e não podem usar o `sf-`. Um nome contém no máximo três palavras após o prefixo e exclui `--`, `__`, `.`, e palavras em `naming-words.json`. Deve ser único e registrado no registro ou na lista do próprio pacote. O nome do diretório corresponde à rótulo. O manifesto declara `family`, e um componente do pacote também declara `package` (30).

## Salvar manifestos e gerar o resumo para IA

- Abrir e salvar um manifesto sem editar preserva os seus bytes. Após uma edição scripted, a abertura e a salvação de novo também preserva os seus bytes. O editor preserva os campos `x-`, `$comment`, e a ordem de regra, e rejeita as chaves duplicadas (34).
- O resumo da IA de lançamento é construído a partir do padrão, vocabulário, catálogo de peças e manifestos de amostra válidos. Cada amostra incluída, juntamente com o seu layout e arquivo de idioma, passa as verificações 1, 4-6 e 12. O catálogo incorporado corresponde ao `parts-catalogue.json` que o validador usa para resolver partes (37).

## Ambiente de demonstração da administração

Antes do lançamento, a dupla de pacotes do Framework passa pelo **admin playground** (38), um aplicativo de administração construído com os componentes lançados, dados de teste e um simulador que introduz latência. Os cenários incluem abrir uma lista e um registro, alternar abas, pesquisar, filtrar, mudar de página e de tamanho de página, realizar uma ação em massa com contagem aproximada (`~N`), abrir uma janela e um menu e alternar entre computador e celular. Os testes combinam os perfis de rede `fast`, `fast-4G` e `slow-3G`, CPU sem limitação ou com desaceleração de 4× e 6×, cache frio e quente e larguras de 1440, 1024 e 390 px.

| Medição | Limitação |
|:---|:---|
| Mudança de layout de página | No máximo 0,02 para a página e 0 para os componentes próprios caixas |
| Quadros iniciais | Nenhum quadro em branco ou sem estilo, nenhum nome de ícone visível no lugar do ícone e um estado de menu consistente a partir do primeiro quadro |
| Lista de pedidos de dados | Dentro de 100 ms do código da lista se tornando pronto. Uma porta declarada solicita dados mais cedo. |
| Loader após carregamento | Nenhuma tarefa superior a 50 ms |
| Tempo até a lista ser interativa | Dentro de 2,5 s em fast-4G com 4× desaceleração da CPU e um cache frio |

A lista é **interativa** no final destes dois pontos:

- **As rodas estão visível.** O componente tem linhas de renderização da resposta da porta, removido o `data-sf-awaiting` e exibido a sua primeira linha de dados na tela. As linhas da página apresentada anteriormente, tais como linhas estáticas ou uma tabela de rendibilidade do servidor, são visível antes que o componente seja interativo.
- **A primeira entrada recebe uma resposta.** A partir deste ponto, o rolo principal vai 500 ms sem um quadro de animação longo (mais de 50 ms), permitindo que a lista maneje o primeiro clique ou teclado dentro de um quadro.

Na configuração do teste, as linhas estáticas apareceram após 0.7 s. Uma medida baseada apenas na primeira linha visível teria passado mesmo que as próprias linhas do componente tivessem levado 5.3 s para aparecer.

## Perfil de qualidade

O **perfil de qualidade** para uma versão padrão é usado em `quality.json`. Ele define os limites numéricos para a verificação 17, o limiar de janelas para listas grandes (300 registros), e os limites de tempo do IC. As verificações leram os limites deste arquivo.

- Os números neste guia refletem o perfil atual.
- O perfil registra a versão padrão, a implementação de referência usada para as medições e a data de medição.
- As medições nos componentes de referência podem justificar um novo limite de perfil sem alterar a versão padrão. O registro de mudanças registra o ajuste.

## Prontidão do componente

Uma página de referência do componente informa dois campos da versão gerada pelo `smart.manifest.json`. Os autores não os inserem no diretório do componente. O catálogo lê o ciclo de vida do `catalogue.json`. As verificações nesta página estabelecem a prontidão.

**Assunto** indica como o componente foi testado.

| Exibir a rótulo | Nível | Significado |
|:---|:---|:---|
| Descrita | `described` | O componente pode ser carregado, funciona de acordo com o seu manifesto e tem um cenário de teste. A aceitação do produto está pendente. Um projeto pode usá-lo, inclusive na produção, após testar o seu próprio cenário em um navegador. |
| Executa em um cenário de estúdio | `runnable` | Atinge o nível descrito e passou de um cenário Studio. A aceitação do produto está pendente. |
| Verificado por testes de aceitação | `verified` | O cenário primário passou em testes de aceitação. |
| Aceito em um produto | `accepted` | Um produto aceitou o componente e o usa com sucesso. |
| `host-required` | `host-required` | Requer um aplicativo conectado através de uma porta. Veja o [Dados do servidor](/pt-br/guide/smart-components/data/#porta). |

**Ciclo de vida** indica se a interface pode mudar. Uma interface * experiencial* pode mudar entre as versões, por isso pin a versão framework no seu projeto. Substitua um componente *depreciado* antes de remoção. Um componente * interno* é apenas para uso framework. Veja [Atualizar um projeto](/pt-br/guide/connection/updating/#como-atualizar-o-projeto).

## Verificações de integração contínua

| Tópico | Comportamento |
|:---|:---|
| Ambiente | Verificações 7, 20– 25, 33 e 36 executam em um navegador sem cabeça no SIMAI Framework e IC ui- pro contra o **candidato ao lançamento**. O campo de recreio (38) executa antes do par ser cortado para o lançamento. |
| Retirar o pedido | Testes mudaram componentes. Alterações para Core, um ajudante ou um gatilho de traço verifica para cada componente. |
| Versão distribuída | Cada componente deve passar antes que o par possa enviar. |
| Falha conhecida | Uma entrada `baseline.json` aparece como pulada com uma referência. Se uma falha conhecida passar inesperadamente, a execução falha para que a entrada possa ser removida. |
| Esperando | Verificar espera que uma condição se torne verdadeira. |
| Limites de tempo | Verificar 20 permite 15 s por componente, verificar 22 permite 10 s por exemplo e verificar 23 permite 20 s por componente. Exceder um limite falha a verificação. |
| Relatório | JUNIT XML com um caso de teste por verificação |
| Orçamento de tempo | Cerca de 15 minutos para todos os componentes e até 3 minutos por pedido de puxação |

Na configuração do teste, duas rodadas consecutivas terminaram dentro do orçamento sem resultados intermitentes.

## Tratamento de erros

Um erro de componente deixa a página utilizável. O componente reporta operações incompletas com precisão.

| Situação | Comportamento dos componentes |
|:---|:---|
| Valor de configuração inválido | Usa o padrão. |
| Os estilos não conseguem carregar | Continua a renderização sem bloquear a página. |
| Porta faltante | Relatórios da capacidade indisponível através do estado de dados `unavailable`. Veja o [Sete estados dos dados](/pt-br/guide/smart-components/data/#sete-estados-dos-dados). |
| Erro de renderização | Registra o erro no console, configura o `data-sf-error` para a fase (`render`) e envia o evento base bubulante `sf-component-error` com o `detail: {phase, message, element}`. O [limite de fragmento](/pt-br/guide/layouts/building/interface-fragments/#limite-do-fragmento) mostra um estado de erro no lugar do componente. |

O componente registra o uso de nomes legados suportados no `SF.deprecations`. Ligue para o `SF.deprecations.list()` para ver o que ainda os usa nesta página e para o `SF.deprecations.clear()` para reiniciar a lista. Veja [Aliases de nomes anteriores](/pt-br/guide/smart-components/names/#aliases-de-nomes-anteriores) e [Ciclo de vida das alterações](/pt-br/guide/connection/change-lifecycle/).

## Registro de depuração

No modo de desenvolvimento ( habilitado pelo `?sf-debug` no URL ou `SF_BOOT_CONFIG.debug.scope`), cada ônibus mantém um registro de:

- Cada cadeia de causas, as regras que correram, foram puladas ou interrompidas, cada passo e suas leituras, cada resposta do host e os escrevos aplicados.
- As rotações começaram enquanto outro estava esperando e como o `concurrency` as lidava, respostas do `cancelled` resultantes de ações do usuário, dados não solicitados da porta e a intenção de porta correspondente, e diferenças de impressão digital detectadas no tempo de carga.
- Tudo que atravessou o limite da montagem em qualquer direção.
- Um mapa de chaves com seus donos e leitores, e o histórico de viagem no tempo.

O registro mostra frases retiradas dos arquivos de idioma e suporta a exportação do JSON. O modo de produção não registra nada. Uma virada se parece com esta:

```text
Run 14 · reason: list.open {id: "42"}
  rule r-open completed
    set chosen ← id = "42"
    emit open {id: "42"}
  applied: chosen = "42"; outbound: selected = "42"
```

## Veja também

- O [Diretório e manifesto do componente](/pt-br/guide/smart-components/folder/) descreve o `examples.json`, o `probe.json` e o `baseline.json`.
- [Regras](/pt-br/guide/smart-components/rules/) explica as voltas gravadas no log.
- O [Resumo da AI](/pt-br/guide/smart-components/ai/) descreve as restrições fornecidas às ferramentas IA.
