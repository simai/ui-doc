---
title: "Selezione delle icone"
description: "SF.icons.choices offre un catalogo comune da cui scegliere l’icona di una sezione, di una voce di menu o di un riquadro."
---

# Selezione delle icone

Per assegnare un’icona a una sezione di un record, una voce di menu o un riquadro, è più facile scegliere da un catalogo mirato che da un font intero. `SF.icons.choices` raccoglie le icone condivise da tutti i set e le raggruppa per significato: oggetto, proprietario, tempi, costo o composizione. Il selettore le mostra in una griglia a discesa.

## Sintassi

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', …]
SF.icons.choices.length;   // numero di icone presenti nel catalogo
```

| Membro | Descrizione |
|:---|:---|
| `choices` | Array immutabile di nomi delle icone Material Symbols. |

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

L’elenco a discesa presenta una griglia costruita da `SF.icons.choices`. Ogni opzione è di tipo `icon`. Il registro mostra l’icona selezionata.

:::example {id="guide/functions/icons" label="Selezione delle icone" preview=sandbox log_console=true}
:::

## Casi particolari

- L’array è congelato. Per personalizzare l’elenco crea una copia, ad esempio `[...SF.icons.choices, 'rocket']`.
- Il catalogo contiene solo i nomi. La pagina fornisce le etichette delle opzioni per gli screen reader.

## Vedi anche

- [Elenco a discesa](/it/smart/navigation/dropdown/) — layout a griglia e opzioni con icona.
- [Icone](/it/components/content/icons/) — il font delle icone e il suo caricamento tramite il Loader.
