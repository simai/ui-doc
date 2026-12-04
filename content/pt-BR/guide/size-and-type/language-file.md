---
title: "Padrão dos arquivos de idioma"
description: "Crie um pacote de idioma para componentes, cadastre uma tradução isolada e identifique mensagens ausentes que recorrem ao inglês."
---

# Padrão dos arquivos de idioma

Um arquivo de idioma contém traduções para as mensagens dos componentes. A equipe do produto, quem mantém o framework ou um desenvolvedor independente pode fornecer esse arquivo sem editar os componentes. Veja o formato do arquivo, a ordem de busca das mensagens e como cadastrar um idioma ou substituir uma única mensagem.

Para seleção de idioma a partir da marcação de página, consulte [Idioma da interface](/pt-br/guide/size-and-type/language/).

## Visão geral

- **O inglês é integrado.** Cada compilação inclui as mensagens em inglês. Eles não requerem solicitação de rede e fornecem o retalho.
- **Cada distribuição tem um pacote por idioma.** O framework, o pacote `pro` e um produto personalizado podem fornecer seus próprios pacotes. Cada componente tem suas mensagens, sem precisar compartilhar o dicionário com os outros.
- **Pacotes parciais funcionam.** As traduções perdidas voltam para o inglês. A verificação de cobertura lista as chaves faltantes.
- **Registar um idioma inteiro ou uma mensagem em uma única chamada.** O código do projeto usa o mesmo mecanismo de registro que o framework.

## Exemplo

O exemplo cadastra mensagens em alemão a partir de um arquivo. O pacote omite de propósito a mensagem de paginação “of 12”, que permanece em inglês. Marque a caixa de seleção para substituir apenas o nome acessível do botão de próxima página.

:::example {id="guide/language-file" label="Pacote de idioma personalizado"}
:::

```js
SF.language.registerAll(pack.lang, pack.words);                       // arquivo inteiro
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'}); // uma palavra
```

Passe o objeto `words` do pacote diretamente para `registerAll(code, words)`. Ele agrupa as mensagens por componente e depois por chave. Os registros são combinados com as entradas existentes, o que permite alterar uma mensagem sem repetir as demais.

## Formato do arquivo

Um arquivo de idioma é um documento JSON no formato `simai.language-pack`:

```json
{
  "schema": "simai.language-pack",
  "schema_version": 1,
  "delivery": "my-shop",
  "lang": "de",
  "name": "Deutsch",
  "dir": "ltr",
  "status": "draft",
  "review": "Rascunho, aguardando revisão de um falante nativo.",
  "words": {
    "sf-pagination": {
      "next-label": "Nächste Seite",
      "page-label": "Seite",
      "title-page": "Seite {page}",
      "shown": "{shown} von {total} angezeigt"
    },
    "sf-empty-state": {
      "nothing-found-title": "Nichts gefunden"
    }
  }
}
```

| Campo | Necessário | Significado |
|:---|:---|:---|
| `schema` | Sim | Sempre `simai.language-pack`. |
| `schema_version` | Sim | `1`. Os componentes pulam versões que não reconhecem. |
| `lang` | Sim | Código de língua minúscula, como `de`, `es`, ou `pt-br`. As buscas verificam o pacote regional antes do pacote de língua base. |
| `words` | Sim | Mensagens agrupadas primeiro por componente, depois por tecla. |
| `delivery` | Não | Distribuição que fornece as mensagens: `framework` (por omissão), `pro`, `chart`, ou seu nome de produto. Outras distribuições têm prioridade sobre a estrutura. |
| `name` | Não | Nome do idioma nesse idioma, como `Deutsch` ou `Español`. |
| `dir` | Não | Direção de gravação: `ltr` (por omissão) ou `rtl`. |
| `status` | Não | Use o `draft` até que um falante nativo revise todo o arquivo, depois o `reviewed`. |
| `review` | Não | Quem revisou o arquivo ou o que ainda precisa de revisão. |
| `coverage` | Não | Número de mensagens na distribuição traduzida por este pacote. Escrito pela compilação. |

Estes são os únicos campos de nível superior. Para datas, nomes de meses, formatos de números e regras pluriais, consulte [Números e datas](#números-e-datas).

### Componentes e chaves

Dentro de `words`, use o nome que o componente usa para cadastrar as mensagens. Nos componentes inteligentes, use a tag, como `sf-pagination` ou `sf-input-date`. Nos componentes baseados em classes, use o nome documentado, como `sf-modal` ou `sf-toast`. As chaves das mensagens correspondem às chaves com hífens da seção `runtime` do arquivo `lang/en.json` em inglês do componente, como `next-label` e `nothing-found-title`.

- Uma chave ausente da fonte inglesa é um erro de pacote.
- Uma tradução faltante é válida. O componente mostra a mensagem em inglês.
- Estúdio e documentos como `title`, `events`, e `settings` estão fora do pacote de execução.

### Marcadores de posição e pontuação

Uma mensagem simples é uma string. O componente preenche os marcadores de lugares em aparelhos ortopédicos:

- `{n}` é um número formatado com os dígitos e separadores da língua da página.
- `{name}`, `{count}`, `{page}`, `{total}`, e outros marcadores de lugares recebem texto fornecido pelo componente.

Preserve exatamente os marcadores de posição da mensagem original. Altere a ordem conforme necessário: “Loading {name}” em inglês torna-se “{name} wird geladen” em alemão. Siga as convenções locais para aspas, separadores decimais e espaçamento antes de `%`.

### Formas de plural

Para mensagens que dependem de uma contagem, forneça um formulário para cada categoria devolvida pelo `Intl.PluralRules` para essa língua. Inclua sempre o `other`.

| Língua | Categorias | Exemplo |
|:---|:---|:---|
| Inglês `en`, Alemão `de` | `one`, `other` | `{"one": "{n} Ergebnis", "other": "{n} Ergebnisse"}` |
| Espanhol `es`, francês `fr`, italiano `it`, português `pt-BR` | `one`, `many`, `other` | `{"one": "{n} resultado", "many": "{n} de resultados", "other": "{n} resultados"}`. O formulário `many` aplica- se a múltiplos exatos de um milhão neste exemplo. |
| Polonês `pl` | `one`, `few`, `many`, `other` | `{"one": "{n} wynik", "few": "{n} wyniki", "many": "{n} wyników", "other": "{n} wyniku"}` |
| Árabe `ar` | `zero`, `one`, `two`, `few`, `many`, `other` | |
| China `zh-Hans`, Japonês `ja`, Coreano `ko` | `other` | `{"other": "{n} 个结果"}` |

Pergunte ao navegador para as categorias de qualquer idioma com o `new Intl.PluralRules('de').resolvedOptions().pluralCategories`.

### Números e datas

Os pacotes não contêm dados de formatação. Os componentes usam `Intl` no idioma da página para números, datas, nomes de meses e dias da semana, tempos relativos, como “há 5 minutos”, e nomes de idiomas e países. A mensagem recebe a data ou a hora já formatada, por exemplo `"saved": "Projekt um {time} gespeichert"`.

Os dados localizados variam entre navegadores. Um navegador sem os dados relevantes pode exibir um mês como `M01`. Verifique a saída da data nos navegadores que seu público usa.

## Ordem de busca das mensagens

Em uma página usando `de`, o componente usa a primeira mensagem disponível:

1. Um atributo fornecido nessa instância, como o `next-label="…"`.
2. Uma tradução de produto registrada através de um pacote ou de uma sobreposição individual.
3. Uma tradução do pacote de linguagem framework.
4. Uma mensagem de componente incorporada para o idioma. Apenas o inglês é incorporado.
5. Para uma localização regional como o `de-AT`, repita a busca pela língua base (`de`).
6. Volte para o inglês. A seleção de cobertura marca a tradução como faltando.
7. Exibe a chave em si para que a mensagem faltante seja visível.

## Como a página carrega o pacote de idioma

Core carrega as mensagens automaticamente quando há um pacote do framework para o idioma da página. Lê as mensagens do núcleo em `core/lang/<code>/core.json` e os arquivos das famílias de componentes presentes na página em `core/lang/<code>/<family>.json`. O índice fica em `core/lang/index.json`. Em uma região com `[lang]` próprio, o idioma é carregado quando um componente solicita a primeira mensagem. Páginas em inglês dispensam essas requisições.

| Chamada ou configuração | Ação |
|:---|:---|
| `SF.language.load(code)` | Carregue todas as partes do idioma de uma vez. |
| `SF.language.addPack(code, url)` | Registrar um pacote de produtos a partir de um único arquivo. |
| `SF_BOOT_CONFIG.languages = {code: url}` | Configure um pacote de produtos antes do início do Core. |

### Carregue um pacote incluído na distribuição antes de Core

```html
<html lang="ru">
<head>
  <script src="/assets/simai/distr/core/lang/ru.js"></script>
  <script src="/assets/simai/distr/core/js/core.min.js"></script>
  <link rel="stylesheet" href="/assets/simai/distr/core/css/core.css">
</head>
```

O arquivo `core/lang/ru.js` incluído na distribuição é um script comum que contém o pacote completo. Carregue-o antes de Core para cadastrar todas as mensagens antes da primeira renderização e exibir os componentes no idioma escolhido sem requisições adicionais. O script funciona offline, em uma página aberta diretamente do disco ou em uma compilação de arquivo único, com seu conteúdo no mesmo `<script>` antes de Core. Carregá-lo depois de Core também funciona e provoca uma atualização.

Se você omitir este script, o Core carrega as peças necessárias sob demanda, assim como faz para outros idiomas com pacotes.

### Aguarde o idioma da página

Enquanto os arquivos de idioma carregam, o Loader pré-carrega os scripts dos componentes que gerencia e adia sua execução. Os downloads ocorrem em paralelo. O tempo máximo de espera padrão é de 800 ms. Após esse prazo, os componentes aparecem em inglês e são atualizados quando as mensagens chegam. A mesma regra vale para pacotes do framework e do produto configurados por `SF_BOOT_CONFIG.languages`.

```html
<script>window.SF_BOOT_CONFIG = {languageWait: 400};</script>  <!-- em ms; 0 desativa a espera -->
```

Um pacote registrado pelo `ru.js` antes do Core não precisa esperar.

## Cadastre um idioma em uma única chamada

Se um arquivo de idioma já estiver em memória, quer esteja associado com código de produto ou fornecido pelo servidor, registre-o da seguinte forma:

```js
import de from './lang/de.json';
SF.language.registerAll(de.lang, de.words);
```

Defina o `delivery` no pacote para o nome do seu produto, para que as mensagens do produto tenham prioridade sobre as mensagens framework na mesma língua.

## Substitua uma mensagem

```js
SF.language.register('sf-pagination', 'de', {'next-label': 'Weiter'});
SF.language.register('sf-pagination', 'de', null);   // remover entradas personalizadas para este componente
```

A mesma API pode sobrepor mensagens incorporadas. Para alterar apenas uma instância, definir seu atributo, por exemplo `<sf-pagination next-label="Weiter">`.

## Mensagens ausentes

Quando um pacote omite uma chave, o componente usa inglês. Os pacotes parciais podem, portanto, enviar sem quebrar a página.

## Diretrizes de tradução

Escreva para as pessoas que usam software na língua- alvo todos os dias.

- **Formulário de endereço.** Use o formulário apropriado para abordar um usuário desconhecido, como o alemão `Sie` (`Wählen Sie eine Datei`), francês `vous`, ou o formulário educado em japonês.
- **Redação direta.** Use verbos curtos e idiomáticos para botões, como infinitivos alemães `Schließen` e `Speichern`. Uma mensagem de erro deve dizer ao usuário o que fazer a seguir.
- **Termos familiares.** Siga a terminologia usada pelos sistemas operacionais e serviços amplamente utilizados nessa língua.
- **Ordem de palavras e números.** Coloque cada marcador onde pertence na frase. Siga as convenções locais para os ordinais e números de página, tais como `3. Schritt` e `Seite {page}`.
- **Mensagens completas.** Pode ser impossível traduzir uma frase montada a partir de fragmentos. Se o componente concatenar uma palavra com um número ou nome, altere-o para usar uma única mensagem com um marcador de posição.
- **Situação da revisão.** Use o `"status": "draft"` para traduções automáticas e traduções não avaliadas. Apenas um falante nativo que tenha lido todas as mensagens deve definir o `reviewed` e identificar- se no `review`.

## Veja também

- [Idioma da interface](/pt-br/guide/size-and-type/language/) — como os componentes escolhem um idioma e quais mensagens eles fornecem.
- [Direção do texto](/pt-br/guide/size-and-type/directions/) — escrita de direita para esquerda.
