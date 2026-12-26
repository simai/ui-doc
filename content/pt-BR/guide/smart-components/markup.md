---
title: "Marcação e templates"
description: "Use o template padrão como marcação do componente, expresse o estado em HTML e hidrate no navegador a marcação entregue pelo servidor."
---

# Marcação e templates

O padrão define templates HTML que usam as classes do SIMAI Framework e são compilados durante a construção. Na distribuição atual, os componentes renderizam sua marcação com JavaScript (`js/templates/`) e incluem um instantâneo da aparência inicial. Consulte [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/). Esta página descreve a sintaxe dos templates, a expressão do estado visível na marcação e a produção do HTML inicial no servidor.

## O template padrão define a marcação

O modelo `default` define um marcador de componente usando as classes SIMAI Framework CSS. Estas classes fornecem um vocabulário visual compartilhado, para que um novo componente inteligente possa usá-los diretamente sem criar primeiro um componente baseado em classes.

## Sintaxe de templates

| Sintaxe | Comportamento |
|:---|:---|
| `{{name}}` | Inseri texto ou parte de um valor de atributo. |
| `:attr="name"` | Define um atributo a partir de um valor. Um valor de `false`, `null`, ou uma cadeia vazia remove o atributo. Para `checked`, `value` e `disabled`, ele também define a propriedade. |
| `@event="action"` | Executa uma ação a partir do `behaviour.js`. |
| `if="name"` | Inclui o elemento somente enquanto o valor é verdade. |
| `each="item in name" key="item.id"` | Repetiu um elemento para cada registro. É necessário um `key`. |
| `<x-include name="…">` | Inclui um fragmento de modelo fornecido por um traço compartilhado. |

- Um nome de modelo refere-se a uma configuração, um valor ou um valor calculado do `behaviour.js`. Os modelos suportam o `!name` e o `a || b`. Coloque lógica mais complexa em um valor calculado.
- Um bloco `each` pode conter outro `each` sobre uma lista diferente, como o `each="column in columns"`.
- Dentro de um elemento repetido, `{{row.x}}`, `:attr="row.x"` e `@event="action(row)"` podem acessar o registro. Use o `{{row.@current}}` para ler o seu estado por registro.
- Um campo de texto recebe atualizações para o `:value` apenas enquanto não está focado. Isto mantém o cuidado no lugar como os tipos de usuário.
- Os componentes existentes podem usar modelos Lit em JavaScript durante a transição.

**Templates compilar para Lit.** O padrão define a sintaxe autoral independentemente do motor de renderização. A compilação converte cada modelo em um modelo de Lit. A lit manipula atualizações, repetição de teclados, eventos e escreve para atributos e propriedades. Uma futura compilação poderá alvo de outro motor sem alterações nos manifestos ou modelos. O padrão não tem o seu próprio motor de renderização.

O exemplo seguinte ilustra a sintaxe do modelo. O instantâneo mais tarde nesta página mostra a marcação enviado com o `sf-switch`.

```html
<label class="sf-switch flex items-cross-center gap-1/2">
  <input type="checkbox" class="sf-switch-input" role="switch"
         :name="name" :value="value" :checked="checked" :disabled="disabled">
  <span class="sf-switch-track"></span>
  <span class="sf-switch-label" if="label">{{label}}</span>
</label>

<ul class="sf-list">
  <li each="row in items" key="row.id" :aria-current="row.@current">
    <button type="button" @click="open(row)">{{row.title}}</button>
  </li>
</ul>
```

## O estado aparece na marcação

O próprio markup determina como um estado parece. Os estilos podem corresponder ao `:checked`, `[disabled]`, `[aria-*]`, ou aos atributos e classes escritos pelo modelo. A aparência correta deve estar disponível antes de um script executar.

- Declare **estados visíveis** fora do componente os valores públicos como atributos do host. Exemplos incluem alcançar um limite de intervalo, exibir um valor herdado e arrastar um item sobre um elemento:

  ```json
  "host-states": {"data-at-min": "boolean", "data-at-max": "boolean", "data-inherited": "boolean"}
  ```

  Estes estados não emitem `change`.
- Se um componente mudar a aparência com base nesse estado, reflitê-lo no hospedeiro e declare-o em `host-states`. A validação rejeita uma classe de estado adicionada por um script.
- Estilo o anel de foco com `:focus-visible`.

## Marcação estática

**O que a compilação produz.** A compilação abre todos os exemplos de cada componente de um navegador e salva o HTML renderizado como um instantâneo. Commita o instantâneo junto com as fontes e envie-o com o componente. Veja o [Instantâneos gerados na compilação](/pt-br/guide/smart-components/first-paint/#instantâneos-gerados-na-compilação).

| Arquivo | Conteúdo |
|:---|:---|
| `static/<template>/<example>.html` | Marcação renderizada para o exemplo |
| `static/<template>/<example>.skeleton.html` | Esqueleto para um exemplo cujo componente recebe seus dados mais tarde |
| `static/sheets.json` | Folhas de estilos necessárias para a marcação (Core, componente, ícones, famílias de utilitários) e se o `<html>` necessita de uma classe temática |

Por exemplo, o interruptor requer dez folhas de estilo além do `core.css`, mais `theme-light` ou `theme-dark` no `<html>`.

**De onde vem o HTML.** O marcador estático fornece o primeiro renderização do componente. Os servidores Larena e Bitrix, as páginas estáticas Docara e a documentação do componente baseada em classes podem emitir o instantâneo ou renderizar o próprio modelo usando as configurações marcadas como seguras para a renderização do servidor.

**Quais modelos suportam a renderização estática?** Cada nome no modelo deve se referir a um dos seguintes:

- Uma configuração.
- Um valor com um padrão.
- Um valor calculado declarado como uma função pura de configurações, por exemplo `"computed": {"state-classes": {"from": ["checked", "disabled"]}}`. Expresse o cálculo uma vez na sintaxe do modelo, ou implementá-lo em JavaScript e em código do servidor.

Forneça listas e objetos como um bloco de dados JSON no hospedeiro usando o `<script type="application/json" data-sf-settings>`. O elemento lê-lo antes do seu primeiro renderização. Para informações disponíveis apenas no navegador, tais como dimensões, foco ou dados da porta, use o `skeleton.html` como retalho estático. Suas dimensões externas devem corresponder às do componente carregado. Veja o [Primeira renderização e carregamento sob demanda](/pt-br/guide/smart-components/first-paint/).

## Hidratação no navegador

Quando um elemento vivo toma o marcado estático, ele:

1. **Adota ou substitui** as crianças estáticas marcadas com `data-sf-static` no seu primeiro render, dentro de um único quadro. Apenas uma cópia aparece.
2. **Produzir o mesmo DOM** para as mesmas configurações.
3. **Leia seus valores iniciais a partir dos atributos do hospedeiro.** As diferenças nas crianças estáticas não podem reverter o estado do componente.
4. **Envia o mesmo valor de formulário** que a marcação estático.

A base de elementos inteligentes compartilhados implementa hidratação. Uma parte renderizada dentro de um pai rendido pelo servidor reclama o seu próprio marcador, evitando uma segunda cópia. O Core mantém a página visível quando contém marcadores estáticos ou esqueletos. Apenas os elementos não definidos que carecem de ambos podem ser ocultos.

Aqui está o instantâneo para o `sf-switch` enviado (exemplo `reference`, `static/default/reference.html`). O servidor emite este arquivo diretamente:

```html
<sf-switch style="display: contents;">
  <label class="sf-switch sf-switch--size-1 flex" data-sf-switch-bound="1" data-sf-static>
    <span class="sf-switch-toggler transition flex items-cross-center content-main-start">
      <input type="checkbox" role="switch" value="on">
      <span class="sf-switch-inner transition" aria-hidden="true"></span>
    </span>
  </label>
</sf-switch>
```

A renderização estática depende da visibilidade do estado no markup. Se o estilo dependia de um script, um interruptor que estava ligado poderia aparecer inicialmente desligado.

## Renderização de e-mail

As folhas de estilo SIMAI Framework usam `@layer`, `var()`, `:has()` e `light-dark()`. Os clientes de email desfazem estas funcionalidades, bem como os formulários. Para apresentar um componente de exibição num email, um passo de compilação separado produz um modelo dedicado com estilos inline.

## Veja também

- O [Aparência](/pt-br/guide/smart-components/look/) explica quando usar um modelo diferente ou alterar uma configuração.
- O [Entradas: Linhas e nós](/pt-br/guide/smart-components/entries/) descreve o estado por registro, como o `row.@current`.
- O [Verificações](/pt-br/guide/smart-components/quality/) cobre marcação estática e verificações de hidratação.
