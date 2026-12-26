---
title: "Dimensione iniziale degli elementi flex"
description: "Imposta la dimensione iniziale di un elemento flex, prima che il contenitore distribuisca lo spazio libero o riduca gli elementi."
---

# Dimensione iniziale degli elementi flex

Le classi `basis-*` impostano `flex-basis`, la dimensione iniziale dell’elemento flex lungo l’asse principale. Accettano frazioni del contenitore, percentuali o parole chiave. Usale per assegnare larghezze proporzionali agli elementi di una riga.

## Esempio

### Frazioni

Le frazioni sono relative alla larghezza del contenitore. L’etichetta sopra ogni esempio indica le classi assegnate agli elementi della riga.

:::example {id="utilities/flex/flex-basis" label="Frazioni: metà, terzi, quarti e dodicesimi"}
:::

### Percentuali

Le classi da `basis-1` a `basis-100` indicano una percentuale della larghezza del contenitore, a incrementi di un punto percentuale.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0 e px

Con `grow` entrambi gli elementi occupano lo spazio libero. Con `basis-auto` ognuno parte dalla larghezza del proprio testo, quindi quello con il testo più lungo rimane più largo. Con `basis-0` partono entrambi da zero e si dividono lo spazio in parti uguali.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 e basis-px"}
:::

### Larghezza del viewport

Il prefisso del viewport applica la classe dalla larghezza indicata in poi. Ridimensiona il viewport: nel secondo esempio gli elementi occupano una riga ciascuno sugli schermi stretti, si dispongono a due per riga da `md` e a quattro per riga da `lg`.

:::example {id="utilities/flex/flex-basis-responsive" label="Dimensione iniziale flex in base alla larghezza del viewport"}
:::

## Classi

| Classe | CSS | Valori |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

Per i nomi precedenti delle classi di questo modulo e i relativi sostituti, vedi [Aggiornamento di un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

[Condizioni](/it/guide/utilities/conditions/): larghezze del viewport `sm:`, `md:`, `lg:`, `xl:`, `xxl:`. Nessuna variante di stato. Esempio: `sm:basis-auto`.

Classi e variabili provengono dal CSS della versione e vengono aggiornate a ogni rilascio.

## Utilizzo

### Scelta della classe

- Nei layout a colonne usa le frazioni da `basis-1/2` a `basis-11/12`. Sono disponibili metà, terzi, quarti, sesti e dodicesimi.
- Se la frazione necessaria non rientra nella scala, usa le percentuali da `basis-1` a `basis-100`.
- `basis-auto` prende le dimensioni da `width` o dal contenuto.
- `basis-0` con `grow` divide lo spazio libero ugualmente indipendentemente dal contenuto. [`flex-1`](/it/utilities/flex/flexibility/) fa lo stesso.
- Sia `basis-full` sia `basis-1/1` occupano l’intera larghezza del contenitore. Se è consentito andare a capo, l’elemento occupa una riga a sé.

### Colonne su più righe

Combina la dimensione iniziale flex con `flex-wrap`. Ogni elemento con `basis-full` occupa una riga. Con un prefisso del viewport puoi disporre più elementi sulla stessa riga.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Scheda</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Scheda</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Scheda</div>
</div>
```

## Limiti

- La base flex imposta la dimensione iniziale. Quando lo spazio scarseggia, `flex-shrink` può consentire all’elemento di restringersi; quando avanza spazio, `flex-grow` può consentirgli di espandersi. Se la somma delle frazioni occupa tutta la larghezza del contenitore, non resta spazio per `gap`: gli elementi con `basis-1/2` separati da una spaziatura si restringono.
- In un contenitore flex con `flex-col` la base flex imposta l’altezza.
- `basis-0` non può ridurre un elemento al di sotto della sua larghezza di contenuto minima. Una parola lunga o un'immagine può mantenere l'elemento largo.

## Vedi anche

- [Proprietà abbreviata flex](/it/utilities/flex/flexibility/)
- [Espansione degli elementi flex](/it/utilities/flex/flex-grow/)
- [Contrazione degli elementi flex](/it/utilities/flex/flex-shrink/)
- [Ritorno a capo degli elementi flex](/it/utilities/flex/flex-wrap/)
