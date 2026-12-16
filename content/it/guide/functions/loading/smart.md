---
title: "Creare un componente Smart"
description: "SF.smart, SF.SfBaseElement, SF.html, SF.render e SF.nothing costituiscono la base dei componenti Smart personalizzati."
---

# Creare un componente Smart

Un progetto può usare la stessa base dei componenti Smart del Framework per leggere le impostazioni dagli attributi, usare la lingua della pagina e generare il contenuto con un template. `SF.smart` espone la classe base e le funzioni di supporto. La classe e le funzioni di rendering sono accessibili anche direttamente da `SF`.

## Sintassi

```js
await SF.loadSmartBase();
const {SfBaseElement, html} = SF.smart;

class ProjectGreeting extends SfBaseElement {
  static get props() { return {name: {type: String, default: 'ospite'}}; }
  template() { return html`<p>Ciao, ${this.getProp('name')}!</p>`; }
}
ProjectGreeting.define('project-greeting');
```

| Nome | Descrizione |
|:---|:---|
| `SF.smart.SfBaseElement`, `SF.SfBaseElement` | Classe base di un elemento Smart. La sottoclasse dichiara le impostazioni in `static get props()`, usa `template()` per il rendering e registra il tag con `define(tag)`. |
| `SF.smart.html`, `SF.html` | Tag per i template Lit usati dagli elementi Smart. |
| `SF.smart.render`, `SF.render` | Visualizza il template in un nodo con `render(template, nodo)`. |
| `SF.smart.nothing`, `SF.nothing` | Segnaposto vuoto che non produce contenuto nel template. |
| `toBoolean`, `toNumber`, `normalizeEnum`, `parseJsonAttribute`, `toAttributeName` | Convertono attributi in booleani, numeri, valori ammessi e JSON, o derivano il nome dell’attributo da quello della proprietà. |

## Disponibilità

Nella base Smart, dopo il primo elemento Smart della pagina o dopo [`await SF.loadSmartBase()`](/it/guide/functions/loading/smart-base/). In assenza di entrambi `SF.smart` non è disponibile.

## Esempio

Il componente personalizzato `project-greeting` legge il nome da un attributo e visualizza un saluto. Il pulsante cambia l’attributo: il componente viene ridisegnato e il registro mostra il nuovo nome.

:::example {id="guide/functions/smart" label="Creare un componente Smart" preview=sandbox log_console=true}
:::

## Casi particolari

- Usa un prefisso del progetto per i tag personalizzati. Il prefisso `sf-` è riservato ai componenti del Framework.
- Il progetto deve includere lo script del proprio componente. Perché il Loader lo carichi automaticamente dal tag, distribuiscilo come pacchetto ([Pacchetti di componenti](/it/guide/connection/loader/#pacchetti-di-componenti)).

## Vedi anche

- [Modello del componente](/it/guide/smart-components/model/) — parti di un componente Smart.
- [Integrazione nel progetto](/it/guide/connection/project-setup/) — confine tra Framework e componenti del progetto.
