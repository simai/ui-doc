---
title: "Creare un elemento"
description: "SF.create e SF.createAsync creano l’elemento di un componente per nome, con attributi, gestori di eventi e contenuto."
---

# Creare un elemento

Per costruire un elemento da script, ad esempio un pulsante nella riga di una tabella o un campo in una finestra, `SF.create` consente di specificare in una sola chiamata il nome breve del tag, gli attributi, i gestori di eventi e il contenuto. `SF.createAsync` inoltre carica il codice del componente e attende che il tag sia definito.

## Sintassi

```js
const button = SF.create('button', {
  text: 'Salva',
  appearance: 'filled',
  disabled: true,
  onClick: () => save(),
});

const tag = await SF.createAsync('tag', {text: 'Nuovo'});
list.append(tag);
```

| Parametro | Funzione |
|:---|:---|
| `name` | Nome breve del Framework (`button` per `sf-button`) o nome completo di un elemento del pacchetto. Un vecchio nome crea il tag con il nome aggiornato. Un nome vuoto provoca l’errore `SF.create(name, params): name is required`. |
| Chiavi di `params` | Ogni chiave imposta un attributo: `appearanceKind` diventa `appearance-kind`, `className` diventa `class`. `true` imposta un attributo vuoto, mentre `false`, `null` e `undefined` lo omettono. Un array viene unito con spazi, un oggetto in `style` diventa una stringa CSS. |
| `onNome` con una funzione | Gestore di eventi: `onClick` ascolta `click` e `onSfTabsChange` ascolta `sf-tabs-change`. |
| `attrs`, `attributes` | Gli stessi attributi in un oggetto separato. |
| `dataset` | Attributi `data-*`: `{rowId: 7}` produce `data-row-id="7"`. |
| `children` | Nodi e stringhe da inserire nell’elemento. Gli array annidati vengono appiattiti. |
| `html`, `textContent` | Contenuto come stringa: `html` interpreta il markup, `textContent` inserisce testo. |

`SF.create` restituisce subito l’elemento. `SF.createAsync` restituisce una Promise che si risolve con l’elemento dopo la definizione del tag. In entrambi i casi devi inserirlo nella pagina.

## Disponibilità

Nel Loader, `SF.create` e `SF.createAsync` sono disponibili dopo `sf-loader-init`. Attendi [`await SF.ready`](/it/guide/functions/loading/ready/).

## Esempio

Il pulsante usa `SF.createAsync` per creare un campo quantità e lo aggiunge alla riga. Il registro mostra il tag e indica se era definito al momento dell’inserimento.

:::example {id="guide/functions/create" label="Creare un elemento" preview=sandbox log_console=true}
:::

## Casi particolari

- `SF.create` non carica il codice. Se il componente manca nella pagina, il suo tag resta indefinito finché il Loader lo individua. Usa `SF.createAsync` quando l’elemento deve essere subito operativo.
- Un attributo contiene una stringa. Per passare dati sotto forma di oggetto o array, imposta una proprietà sull’elemento dopo la creazione.
- `html` inserisce direttamente il markup. Prima di usarlo con contenuto esterno, puliscilo con [`SF.sanitizeHtml`](/it/guide/functions/text/sanitize-html/).

## Vedi anche

- [Attendere un elemento](/it/guide/functions/loading/when-defined/) — attendere la definizione di un tag nel markup.
- [Caricamento su richiesta](/it/guide/functions/loading/loader/) — caricare il codice senza creare un elemento.
