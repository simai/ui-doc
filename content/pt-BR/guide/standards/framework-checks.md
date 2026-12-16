---
title: "Como o Framework verifica a si mesmo"
description: "Conheça as verificações obrigatórias de uma versão do Framework e as garantias que a distribuição publicada oferece ao projeto."
---

# Como o Framework verifica a si mesmo

Cada versão publicada passa por várias camadas de verificações. Cada camada captura problemas que os outros podem perder.

| Camada | O que ele verifica | Como ele funciona |
|:---|:---|:---|
| Testes de contrato | Esquemas, regras do CSS, manifestos, padrões e o registro de mudanças | `npm run test:unit` (incluído em `npm test`) |
| Verificação de contrato de componentes inteligentes | Manifestes e o registro | `npm run contract:verify` |
| Testes no navegador | Geometria, foco, eventos e comportamento do ciclo de vida na saída construída | `node scripts/run-browser-probes.mjs <build-output>` |
| Construir reprodutibilidade | Duas compilações da mesma versão produzem bytes idênticos | Verificação da reprodutibilidade no construtor de framework |
| Verificação da documentação | A documentação corresponde ao contrato público | `npm run test:public-docs` (incluído no `npm test`) e as verificações do site de documentação |
| Verificação do site publicado | O navegador recebe a versão esperada do site | [Verificações de projeto](/pt-br/guide/standards/project-checks/) |

## Verificações do mantenedor

O **dono do portão** cobre todas as camadas na tabela que uma alteração de framework deve passar. São necessários vários comandos para executar o portão completo.

Execute o `npm test` nas fontes de framework para as verificações de núcleo:

- Todos os testes do contrato (`npm run test:unit`, arquivos correspondentes ao `tests/*.test.mjs`).
- A verificação da documentação pública (`npm run test:public-docs`) contra uma revisão exata e pinneada das fontes de documentação. Um diretório ou ramo de trabalho vizinho não identifica essa revisão.

As Ações do GitHub executam estas verificações para cada alteração. Verificação do manifesto (`npm run contract:verify`), testes no navegador e a verificação da reprodutibilidade é executada separadamente.

Um **contrato teste** lê código fonte ou um contrato para verificar uma regra, tais como um esquema manifesto, herança padrão, mudanças de entradas de log, tokens declarados, contraste calculado a partir de teclas primitivas ou port. Estes testes são rápidos e determinísticos. Sondas do navegador verificam o resultado renderizado.

## Testes no navegador

Uma sonda **browser** abre uma página real e mede a renderização e o comportamento: espaçamento, alturas, eixos de alinhamento, contraste, foco, número de eventos por ação e o que acontece quando um elemento é adicionado, removido e adicionado novamente.

Ao executar sondas:

- Alvo o candidato **construído**. Testar a fonte ou a versão publicada anteriormente deixa o candidato não testado.
- Verifica que leu a distribuição padrão para a versão publicada. Antes de publicar, passe explicitamente os diretórios raiz do candidato.
- Use o corredor compartilhado, `scripts/run-browser-probes.mjs`. Ele determina os argumentos para cada sonda. Os argumentos não reconhecidos falham na execução assim como uma sonda falhada. O corredor lista as sondas que requerem um ambiente de teste separado por nome e dá a razão para cada uma.

As sondas adicionais são executadas em páginas de exemplo dedicadas. Estas mostram todas as variantes, tamanhos e aparências de um componente ao lado dos seus vizinhos, como um campo próximo a uma lista, botões próximos a um campo ou uma caixa de seleção próxima a um campo.

## Reprodutibilidade da distribuição

O construtor de framework gera a distribuição `ui` a partir da fonte. Todas as alterações pertencem às fontes.

- Antes da publicação, construa a versão **duas vezes** de checkouts de fonte limpa.
- Ambas as construções devem produzir bytes idênticos para cada parte da distribuição: Core, componentes, utilitários e componentes inteligentes.
- Construa um pacote de produto duas vezes, usando a revisão da fonte de framework que produziu a versão nomeada no recibo do pacote.

Qualquer pessoa pode repetir o compilado a partir das mesmas fontes e obter os mesmos bytes.

Uma versão recebe um ID do formulário `ui-<revision>`. Uma compilação de pacotes de produto recebe um recibo. Um projeto pins a versão completa do Framework e pins o pacote pelo seu recibo. Veja [Versão e registro da versão](/pt-br/guide/connection/delivery/#versão-e-registro-de-versão) e [Pin uma versão](/pt-br/guide/connection/versions/).

## Verificação da documentação

O **verificação da documentação** requer uma atualização da documentação **na mesma distribuição** para qualquer alteração para um token público, comportamento de componentes, contrato, nome anterior ou estado suportado.

1. Atualize o contrato lírico pela máquina nas fontes do Framework.
2. Gere a sua representação de documentação com um hash de conteúdo.
3. Copia a representação gerada inalterada nas fontes de documentação. Atualize a explicação, os exemplos e as notas de compatibilidade ao lado dela.
4. Execute a verificação da frescura nas fontes do Framework para ver a revisão exata do site de documentação.
5. Execute as verificações próprias do site de documentação.

As seguintes regras se aplicam:

- Use a representação gerada como fonte de valores. Uma segunda tabela, manualmente mantida pode divergir.
- Um valor deve aparecer na linha correta da tabela. Uma correspondência em outro lugar da tabela ou na prosa não conta.
- **Os dados perdidos atualizam a publicação em bloco.**

O site de documentação também verifica a existência de cada classe utilitária referenciada, atributo de componentes inteligentes, exemplo e token, juntamente com links de página e a consistência do seu [saída legível por máquina](/pt-br/guide/standards/ai/#fontes-legíveis-por-máquina).

## O que uma versão publicada garante

Uma versão publicada passou por todas as camadas de verificação e tem um ID e registro de versão. Passar testes sozinho não publica uma versão.

Uma garantia de lançamento publicada:

- O verificações do mantenedor passou, incluindo verificação de manifestos contra o registro.
- As testes no navegador correram contra os bytes exatos da liberação.
- Duas compilações produzidas por byte- for-byte saída idêntica.
- A mesma distribuição inclui documentação atualizada.

Ao avaliar a versão:

- Use os resultados de verificação reais como evidência.
- Um teste de aprovação em um projeto não pode estabelecer compatibilidade entre os projetos.
- Afirme que a produção só está pronta após a aceitação conjunta da liberação por todos os consumidores necessários.
- Identificar a versão publicada pelo seu ID. Nem `main` nem `latest` identifica uma versão.

## Veja também

- O [Princípios de qualidade](/pt-br/guide/standards/quality-principles/) explica o que esses cheques fazem valer.
- O [Como o projeto verifica seu uso do Framework](/pt-br/guide/standards/project-checks/) cobre verificações específicas do projeto.
- [Distribuições e versões](/pt-br/guide/connection/delivery/) e [Pin uma versão](/pt-br/guide/connection/versions/) explicam como um projeto seleciona uma versão.
- O [Verificações de componentes inteligentes](/pt-br/guide/smart-components/quality/) cobre verificações específicas para componentes inteligentes.
