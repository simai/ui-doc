---
title: "Link"
description: "Porta a una pagina, a una sezione o a un file con un aspetto uniforme in tutta l’interfaccia."
profile: reference
---

# Link

:badge[sf-link]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Un link porta a un’altra pagina, a una sezione della pagina corrente o a un file. Per eseguire un’azione sulla pagina, come salvare, inviare o aprire una finestra di dialogo, usa un [pulsante](/it/components/actions/buttons/).

## Esempio

:::example {id="components/link/overview" label="Link nel testo"}
:::

## Markup

Il markup minimo dell’esempio usa un `<a>` nativo con classe `sf-link`, un indirizzo valido in `href` e l’etichetta in `sf-link-content`.

- Il blocco `sf-link` è un contenitore flex in linea. Può comparire all’interno di un paragrafo e la sua etichetta, se lunga, può andare a capo.
- Inserisci l’etichetta in `sf-link-content`.
- Inserisci l’icona `<i class="sf-icon sf-link-icon" aria-hidden="true">` prima o dopo l’etichetta. La sua dimensione corrisponde all’interlinea del link.
- La navigazione è gestita dal browser e il link non richiede uno script.

## Varianti

### Icona

L’icona precisa la direzione o il tipo di destinazione. Metti la freccia indietro prima dell’etichetta e la freccia avanti dopo. L’icona dista 4 px dal testo ed è alta quanto l’interlinea: 24 px per testo 16/24, 20 px per 14/20. L’etichetta rimane obbligatoria anche quando compare un’icona.

:::example {id="components/link/icon" label="Icona prima e dopo l’etichetta"}
:::

### Nel testo e nella navigazione

In un paragrafo il link è sempre sottolineato: a riposo la linea usa il 48% del colore del link, mentre al passaggio del puntatore e alla pressione usa il colore pieno. Nella navigazione, nei menu e nelle tabelle (`<nav>`, `<menu>`, `role="navigation"`, `role="menu"`, `<table>` e ruoli analoghi), il link coincide con il testo della voce e la sottolineatura compare al passaggio del puntatore o al focus da tastiera.

:::example {id="components/link/places" label="Link nel testo e nella navigazione"}
:::

### Nuova scheda

Per i link con `target="_blank"` il framework aggiunge automaticamente l’icona `arrow_outward` dopo l’ultima parola. L’icona ha la dimensione del testo (16 px per un testo da 16 px), dista 4 px dalla parola e resta accanto a essa anche quando il testo va a capo. Il lettore di schermo annuncia l’apertura in una nuova scheda nella lingua della pagina. Non occorre ripeterlo nell’etichetta o aggiungere un’icona. Se il link smette di aprire una nuova scheda, il simbolo scompare.

Il framework osserva anche i link aggiunti o modificati successivamente. `SF.newTabLink.refresh(root)` applica immediatamente i simboli sotto il nodo `root`; `SF.newTabLink.opensNewTab(link)` indica se il framework considera il link destinato a una nuova scheda. I link interni ai componenti vengono gestiti dai componenti stessi.

:::example {id="components/link/new-tab" label="Link che apre una nuova scheda"}
:::

### Su uno sfondo colorato

Su uno sfondo colorato (`bg-primary` e altre classi di riempimento) il link eredita il colore del testo sulla superficie e rimane sottolineato: la linea lo distingue dal testo circostante.

:::example {id="components/link/on-color" label="Link su uno sfondo colorato"}
:::

## Stati

Al passaggio del puntatore il link usa `--sf-link-hover`; alla pressione usa `--sf-link-active`. La sottolineatura resta visibile e passa al colore pieno. I link visitati hanno normalmente lo stesso aspetto degli altri. Per attivare il colore distinto `--sf-link-visited`, assegna `data-sf-visited="on"` a un’area della pagina o a `<html>`. Il componente gestisce questi stati.

### Stato disabilitato

Se la destinazione è temporaneamente irraggiungibile, rimuovi `href` e aggiungi `aria-disabled="true"`. Il link perde la sottolineatura e usa il colore del testo disattivato. Senza `href` l’elemento `<a>` non riceve il focus e non avvia la navigazione; il lettore di schermo lo annuncia come non disponibile. La sola classe `disabled` modifica l’aspetto ma lascia attivo il link. Spiega accanto al link perché la destinazione è indisponibile.

:::example {id="components/link/disabled" label="Stato disabilitato"}
:::

### Focus

Al passaggio con i tasti Tab, il collegamento ottiene un anello di focus in `:focus-visible`: 2 px di colore del focus, a 2 px dai testi, con arrotondamento di 4 px. Nell'esempio il focus è mostrato attraverso la classe `focus-visible`, che il componente CSS legge insieme al pseudoclass.

:::example {id="components/link/state-focus" label="Link con focus"}
:::

## Accessibilità

- Il testo del link indica la destinazione, ad esempio «Descrizione dei piani». Evita etichette generiche come «Qui» o «Scopri di più»: i lettori di schermo possono elencare i link senza il testo circostante.
- Nascondi l’icona decorativa con `aria-hidden="true"`.
- Per l’apertura in una nuova scheda il framework aggiunge automaticamente un simbolo dopo il testo e una frase per il lettore di schermo. Per un file da scaricare usa il componente [Download di un file](/it/components/actions/download-file/), che annuncia l’azione in modo specifico.
- Il link si attiva con Invio. Il componente disegna l’indicatore di focus.
- La sottolineatura permette di riconoscere il link anche senza distinguere i colori. Mantienila nei link all’interno dei paragrafi.

## Classi

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-link` |
| Parti | `sf-link-content`, `sf-link-icon`, `sf-link__content`, `sf-link__icon` |
| Modificatori | `sf-link--navigation` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

La tabella mostra le variabili usate dal componente e i valori assegnati dai modificatori. Queste variabili sono interne e possono cambiare nome o struttura. Per personalizzare il progetto usa i token condivisi. Per modificare più a fondo un componente smart, intervieni sul suo template. Vedi [Variabili del componente](/it/guide/components/what-is/#variabili-del-componente). Il valore predefinito proviene dalla regola di base del blocco (`.sf-link`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-link--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-link--color` | `var(--sf-place--ink, var(--sf-link))` | `color` |
| `--sf-link--gap` | `var(--sf-gap--icon-inline, var(--sf-space-1/4))` | `gap`, `margin-inline-start` |
| `--sf-link--text-decoration` | `underline` | `text-decoration-line` |
| `--sf-link-icon--size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-link :where(.sf-link__icon, .sf-link-icon)`: `1em` | `height`, `block-size`, `width`, `inline-size` |

## Vedi anche

- [Pulsanti](/it/components/actions/buttons/)
