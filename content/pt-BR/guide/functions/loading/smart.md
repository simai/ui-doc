---
title: "Definir um componente inteligente"
description: "Use SF.smart, SF.SfBaseElement, SF.html, SF.render e SF.nothing para criar um componente do projeto sobre a base compartilhada dos componentes inteligentes."
---

# Definir um componente inteligente

Um projeto pode usar a mesma base que os componentes do framework para ler as configurações dos atributos, usar o idioma da página e renderizar um modelo. O `SF.smart` expõe a classe base e os ajudantes. As funções de classe e modelo também estão disponíveis diretamente no `SF`.

## Como usar

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'guest'}}; }
  template() { return html`<p>Olá, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Membro | Finalidade |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Classe de base de elementos inteligentes. Uma subclasse declara configurações em `static get props()`, renderiza com `template()`, e registra sua rótulo com `define(tag)`. |
| `SF.smart.html`, `SF.html` | Marca de modelo literada usada para renderizar elementos inteligentes. |
| `SF.smart.render`, `SF.render` | Encontra um modelo em um nó com o `render(template, node)`. |
| `SF.smart.nothing`, `SF.nothing` | Representa uma posição vazia num modelo e não torna conteúdo. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Ajudantes para ler booleans, números, valores permitidos e JSON, e converter um nome de propriedade para um nome de atributo. |

## Disponibilidade

O primeiro elemento inteligente na página carrega a base. Um script também pode [`await SF.loadSmartBase()`](/pt-br/guide/functions/loading/smart-base/). Numa página com nenhum dos dois, o `SF.smart` não está disponível.

## Exemplo

O componente `project-greeting` lê um nome de um atributo e renderiza uma saudação. O botão altera o atributo. Os reencadeadores do componente e o log mostram o novo nome.

:::example {id="guide/functions/smart" label="Definir um componente inteligente" preview=sandbox log_console=true}
:::

## Casos especiais

- Use o seu prefixo de tag do projeto. O prefixo `sf-` está reservado para os componentes da framework.
- O projeto inclui o seu próprio script de componentes. Para ter o Loader carregar o componente por tag, registre-o como um [pacote componente](/pt-br/guide/connection/loader/#pacotes-de-componentes).

## Veja também

- O [Modelo de componentes](/pt-br/guide/smart-components/model/) descreve as partes de um componente inteligente.
- O [Configuração do projeto](/pt-br/guide/connection/project-setup/) explica o limite entre o framework e os componentes do projeto.
