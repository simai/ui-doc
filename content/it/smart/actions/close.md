---
title: "Pulsante di chiusura"
description: "Chiude una finestra, un pannello o un messaggio con un pulsante a croce."
---

# Pulsante di chiusura

:badge[sf-button-close]{variant=outline scheme=on-surface size=1/2} :badge[1.4.7]{variant=outline scheme=on-surface size=1/2}

Usa lo stesso pulsante «Chiudi» per finestre, pannelli laterali, notifiche, banner, tag, campi da svuotare e visualizzatori di foto. `<sf-button-close>` è un vero pulsante: riceve il focus da tastiera e si attiva con `Enter` o con la barra spaziatrice. Il nome predefinito è «Chiudi» nella lingua della pagina. La pagina ascolta il suo evento `click`. Il tratto della croce resta di 2 px a tutte le dimensioni, così il simbolo rimane leggibile anche nei pulsanti piccoli.

Per il markup statico senza JavaScript usa il [pulsante di chiusura basato su classi](/it/components/actions/close/).

## Esempio

:::example {id="smart-components/close/overview" label="Pulsante di chiusura" preview=inline}
:::

```html
<!-- Finestre, pannelli, notifiche e banner -->
<sf-button-close aria-label="Chiudi la notifica"></sf-button-close>
<!-- Tag, campi da svuotare e rimozione di una voce dalla riga -->
<sf-button-close appearance="plain" scheme="on-surface-variant" aria-label="Cancella la ricerca"></sf-button-close>
<!-- Sopra foto e video -->
<sf-button-close appearance="media" size="1" aria-label="Chiudi l’anteprima"></sf-button-close>
```

## Quando usarlo

- **Per chiudere una finestra, un pannello o un messaggio, o per rimuovere un tag**, usa `<sf-button-close aria-label="…">`. Fornisce sia il pulsante sia la croce della dimensione corretta.
- **Il markup precedente con il simbolo dentro un pulsante nativo** (`<button class="sf-icon-button …"><sf-button-close>`) continua a funzionare. L’elemento disegna solo la croce e il pulsante esterno gestisce nome e azione. Per migrare, usa direttamente `<sf-button-close aria-label="…">`.
- **Per eliminare dati usa il pulsante con l’icona del cestino.** La croce serve a chiudere o nascondere elementi.

## Aspetto

### Aspetto

`appearance` • valore predefinito `ghost` • [riferimento](#attributi)

| Aspetto | Aspetto | Quando usarlo |
| :--- | :--- | :--- |
| `ghost` | Croce nel colore del contesto, con uno sfondo che compare al passaggio del puntatore | Finestre, pannelli, notifiche e schede |
| `plain` | Senza sfondo: al passaggio del puntatore la croce si scurisce. Il focus è indicato da un anello | Tag, campi da svuotare e comando di rimozione su una riga |
| `media` | Cerchio scuro semitrasparente con croce bianca in entrambi i temi | Sopra foto e video |

`radius="rounded"` rende circolare lo sfondo della variante `ghost` per abbinarla ai pulsanti con icona rotondi. Usa `backdrop="color"` su una barra o un banner colorato per ereditare il colore del testo.

:::example {id="smart-components/close/appearance" label="Varianti ghost, plain e media" preview=inline}
:::

### Dimensione

`size` • valore predefinito `1/3` • [riferimento](#attributi)

Le dimensioni seguono la scala dei controlli. `1/3`, `1/2`, `1`, `2` e `3` corrispondono a 28, 32, 40, 48 e 56 px su desktop e a 24, 28, 36, 44 e 52 px su telefono, come `sf-button-icon` della stessa dimensione con altezza `sf-button`. Il valore predefinito `1/3` è 28 px. Accanto a pulsanti di dimensione `1`, usa `size="1"`.

:::example {id="smart-components/close/sizes" label="Dimensioni" preview=inline}
:::

`height` regola l’altezza indipendentemente dalla dimensione con i valori `low`, `default`, `high` e `highest`, come in `sf-button`. Il pulsante resta quadrato e la croce mantiene la sua dimensione. `<sf-button-close height="low">` senza `size` misura 32 px, oppure 28 px in un’area compatta e su telefono, come il pulsante di chiusura di una notifica.

## Accessibilità

`<sf-button-close>` è un pulsante. Si raggiunge con `Tab`, si attiva con `Enter` o con la barra spaziatrice e, in assenza di `aria-label`, riceve il nome «Chiudi» nella lingua della pagina. Se sono presenti più pulsanti di chiusura, specifica cosa chiude ciascuno, ad esempio «Chiudi notifica». `disabled` attenua la croce in tutte le varianti.

Dentro un pulsante nativo, l’elemento è solo un simbolo decorativo: è nascosto ai lettori di schermo e non riceve il focus. Il pulsante esterno gestisce il nome e l’attivazione.

## Riferimento

### Attributi

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `size` | stringa | `1/3` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Dimensione sulla scala dei controlli. Il pulsante usa la stessa area di un pulsante con icona: 1/3 misura 28 px, 1/2 misura 32, 1 misura 40, 2 misura 48 e 3 misura 56. Su telefono le misure sono 24, 28, 36, 44 e 52 px. La croce segue il livello selezionato. I valori 1/4 e da 4 a 7 riguardano solo il simbolo. Per questi valori il pulsante usa il livello più vicino della scala. Il tratto della croce è sempre di 2 px. |
| `height` | stringa | `default` | `low`, `default`, `high`, `highest` | Altezza secondo la scala dei controlli sf-button e sf-button-icon. Il pulsante rimane quadrato e la croce mantiene la sua dimensione. Al livello 1 le altezze sono 32, 40, 48 e 56 px su desktop, 28, 36, 44 e 52 px su telefono. Senza size, l’altezza segue il contesto: si parte dal livello 1, che diminuisce nell’area compatta. Di conseguenza `<sf-button-close height="low">` misura 32 px, oppure 28 in modalità compatta e su telefono, come la chiusura degli avvisi. Anche un size esplicito scende di un livello nell’area compatta. data-sf-density="normal" ripristina il livello ordinario. Senza size e height rimane 1/3. Dentro un pulsante esterno l’elemento è solo una croce e height non ha effetto. Un valore sconosciuto equivale a default. |
| `appearance` | stringa | `ghost` | `ghost`, `plain`, `media` | Aspetto della croce (C14). `ghost`, il valore predefinito, usa il colore del contesto. Al passaggio del puntatore e alla pressione appare uno sfondo della forma indicata da `radius`. `plain` scurisce solo la croce e mostra un anello di focus. È adatto ai tag, allo svuotamento dei campi e alla rimozione di una voce da una riga. `media` mostra un cerchio scuro semitrasparente con croce bianca su foto e video in entrambi i temi. |
| `radius` | stringa | `default` | `default`, `rounded` | Forma dello sfondo nella variante `ghost`, da abbinare ai pulsanti con icona adiacenti. `default` dà un quadrato arrotondato, `rounded` un cerchio. `plain` non mostra lo sfondo, `media` mostra sempre un cerchio. |
| `scheme` | stringa | `on-surface` | `on-surface`, `on-surface-variant` | Colore della croce, uguale a quello del testo o attenuato di un livello. Al passaggio del puntatore raggiunge `on-surface`. Con `media` la croce è sempre bianca. |
| `backdrop` | stringa | `surface` | `surface`, `color` | Superficie su cui si trova la croce. `surface`, l’opzione predefinita, è adatta a pagine, schede e finestre. Per barre o banner colorati, `color` usa il colore del testo e lo stesso colore ai livelli di stato 8 e 12 per lo sfondo. |
| `disabled` | sì/no | no | — | Disabilita il pulsante. La croce usa il colore disabilitato, non ha sfondo e non viene raggiunta con Tab. |
| `aria-label` | stringa | vuoto | — | — |

#### Comuni a tutti i componenti

| Attributo | Tipo | Valore predefinito | Valori | Effetto |
| :--- | :--- | :--- | :--- | :--- |
| `template` | stringa | `default` | — | Nome del template di rendering. `default` è quello integrato. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento generato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento generato, ad esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento con lo stesso nome in camelCase. Ad esempio `icon-start` diventa `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi specifici. Per gli eventi dell’elemento di base, vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
| :--- | :--- |
| Tag | `<sf-button-close>`, contratto `smart.button-close`, versione `1.4.7` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Non è previsto un segnaposto. Vedi [Ingombro prima del caricamento](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Il lettore di schermo riconosce un pulsante. Assegna un’etichetta o `aria-label`. Comandi da tastiera: `Tab`, `Enter`, `Spazio`. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/button-close` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-button-close` |

## Vedi anche

- [Pulsanti con icona](/it/smart/actions/icon-buttons/) per altre azioni rappresentate da un simbolo.
- [Finestra modale](/it/smart/overlays/modal/) con un proprio pulsante di chiusura.
- [Pulsante di chiusura basato su classi](/it/components/actions/close/) per lo stesso simbolo nel markup statico.
- Esempi pratici: [Sezione iniziale del sito e promozioni](/it/recipes/decorate/hero-and-promo/)
