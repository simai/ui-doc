---
title: "Codice di verifica"
description: "Riceve un codice monouso in un unico campo e mostra ogni carattere in una casella."
profile: reference
---

# Codice di verifica

:badge[sf-verification]{variant=outline scheme=on-surface size=1/2} :badge[1.9.0]{variant=outline scheme=on-surface size=1/2}

Il componente mostra in caselle separate i caratteri del codice ricevuto per messaggio o generato da un’app. Un unico campo nativo contiene il codice completo. In questo modo incolla, compilazione automatica da SMS, gestori di password e lettori di schermo operano sull’intero codice.

## Esempio

:::example {id="components/verification/overview" label="Codice a sei cifre" preview=sandbox log="verification:complete" log_console=true log_open=false}
:::

## Markup

L’esempio mostra la struttura minima. Il contenitore `div.sf-verification-form` comprende l’etichetta `label.sf-verification-form-label`, l’elemento `sf-verification` con `input.sf-verification-input` e il suggerimento `sf-verification-form-hint`.

- Sul contenitore `sf-verification-form` imposta la classe della dimensione, il numero di caratteri `data-length` (6 per impostazione predefinita, al massimo 12) e i caratteri ammessi `data-mode`. Lo script individua i componenti tramite `.sf-verification-form`.
- Il contenitore `sf-verification`, con la stessa classe di dimensione, racchiude le caselle. Lo script crea le caselle `sf-verification-cell` e le nasconde alle tecnologie assistive.
- Un unico `input.sf-verification-input` con `type="text"` conserva il codice completo. È trasparente e si sovrappone alle caselle. Se assenti, lo script imposta `maxlength` in base alla lunghezza del codice, `autocomplete="one-time-code"` e, per i codici numerici, `inputmode="numeric"`.
- Usa un’etichetta `label` il cui attributo `for` corrisponda all’`id` del campo. Inserisci il suggerimento accanto all’etichetta e collegalo tramite `aria-describedby`. Il lettore di schermo usa l’etichetta come nome e il suggerimento come descrizione.
- L’etichetta e il suggerimento sono facoltativi. Se ometti l’etichetta, assegna al campo un `aria-label`.
- `sf-verification-separator` mostra un trattino tra gruppi di caselle. `sf-verification-form-wrap` appartiene alla vecchia struttura, che usava un campo per ogni carattere. Il CSS la supporta ancora. La nuova struttura non richiede questi elementi.

## Varianti

### Aspetto

`sf-verification--filled` • [riferimento](#classi)

Le caselle hanno un bordo per impostazione predefinita. Applicando `sf-verification--filled` a `sf-verification`, le caselle si distinguono per il colore di sfondo. Quando il campo ha il focus, acquistano il colore della superficie e un bordo. In entrambe le varianti il colore principale indica la casella che riceverà il prossimo carattere.

:::example {id="components/verification/styles" label="Caselle con bordi e riempimento"}
:::

### Dimensione

`sf-verification--size-1/3`, `sf-verification--size-1/2`, `sf-verification--size-1`, `sf-verification--size-2`, `sf-verification--size-3` • [riferimento](#classi)

Il riquadro ha cinque dimensioni, da `sf-verification--size-1/3` a `sf-verification--size-3`. Sul contenitore imposta il corrispondente `sf-verification-form--size-*`. L’altezza delle caselle coincide con quella dei pulsanti e dei campi dello stesso livello (28, 32, 40, 48 e 56 px, oppure 24, 28, 36, 44 e 52 px su telefono). La dimensione si applica anche al testo. Usa il livello degli altri campi del modulo.

:::example {id="components/verification/sizes" label="Dimensioni del codice"}
:::

### Simboli

`data-mode="numeric"`, il valore predefinito, accetta solo cifre. `data-mode="alphanumeric"` accetta lettere latine e cifre. Ogni altro valore ammette tutti i caratteri tranne gli spazi. Lo script filtra sia il testo digitato sia quello incollato.

Il [campo smart per i codici](/it/smart/forms/code-input/) permette di definire un alfabeto senza caratteri simili (0, O, 1 e I), convertire le lettere in maiuscolo e dividere il codice in gruppi di tre. Usa rispettivamente gli attributi `charset`, `uppercase` e `groups`.

:::example {id="components/verification/modes" label="Simboli"}
:::

### Lunghezza

`data-length` determina il numero di caselle e il limite di caratteri. Se manca, il componente usa `maxlength` del campo. Se mancano entrambi, accetta sei caratteri.

:::example {id="components/verification/length" label="Codici di quattro e sei caratteri"}
:::

## Stati

Il campo nativo gestisce la disabilitazione e il focus. Per lo stato di errore serve una classe sul contenitore. Il componente gestisce il passaggio del puntatore.

### Errore

La classe `error` sul contenitore applica il colore di errore alle caselle e al suggerimento. Collega il messaggio al campo tramite `aria-describedby`. Il campo riceve `aria-invalid="true"`. Appena l’utente ricomincia a digitare, lo script rimuove la classe e `aria-invalid`.

:::example {id="components/verification/state-error" label="Codice errato"}
:::

### Non disponibile

L’attributo nativo `disabled` attenua le caselle. Il campo non riceve il focus e il suo valore non viene inviato con il modulo.

:::example {id="components/verification/state-disabled" label="Campo codice disabilitato"}
:::

### Focus

Il focus evidenzia la casella destinata al prossimo carattere. Sia con un clic sia con Tab, il bordo assume il colore di focus e uno spessore di 2 px verso l’interno. Le dimensioni della casella restano invariate e non compare un contorno esterno. Prova a fare clic nel campo o a raggiungerlo con Tab.

:::example {id="components/verification/state-focus" label="Codice con focus"}
:::

## Accessibilità

- Il lettore di schermo legge il codice completo in un unico campo. Le singole caselle sono nascoste alle tecnologie assistive.
- `autocomplete="one-time-code"` consente al telefono di inserire il codice ricevuto via messaggio. Anche incollando il codice, si inseriscono tutti i caratteri in un’unica operazione.
- Le cifre del codice seguono sempre l’ordine da sinistra a destra, anche nelle interfacce da destra a sinistra.
- Indica nel suggerimento quanti caratteri inserire e dove trovare il codice. Descrivi gli errori con un messaggio di testo.
- In modalità colori forzati le caselle e il bordo di focus usano i colori di sistema.

## JavaScript

Quando viene inserito l’ultimo carattere, il contenitore emette l’evento `verification:complete`, che si propaga agli elementi antenati. `detail.value` contiene il codice inserito. L’applicazione decide se inviare il modulo.

:::example {id="components/verification/complete" label="Verifica del codice" preview=sandbox log="verification:complete" log_open=true}
:::

`SF.Verification` espone tre funzioni. `target` può essere il contenitore o un suo discendente.

| Funzione | Cosa fa |
| :--- | :--- |
| `SF.Verification.getValue(target)` | restituisce il codice inserito, pulito secondo `data-mode` |
| `SF.Verification.setValue(target, value)` | Scrive il codice, aggiorna le caselle e restituisce `true`. Se il codice è completo, genera `verification:complete`. |
| `SF.Verification.initAll(root)` | Inizializza i campi codice dentro `root`. Lo script inizializza automaticamente quelli aggiunti successivamente alla pagina. |

## Classi

**`sf-verification`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-verification` |
| Parti | `sf-verification-cell`, `sf-verification-cells`, `sf-verification-input`, `sf-verification-separator` |
| Modificatori | `sf-verification--filled` |
| Dimensioni | `sf-verification--size-1`, `sf-verification--size-1/2`, `sf-verification--size-1/3`, `sf-verification--size-2`, `sf-verification--size-3` |

**`sf-verification-form`**

| Elemento | Classi |
| :--- | :--- |
| Blocco | `sf-verification-form` |
| Parti | `sf-verification-form-hint`, `sf-verification-form-label`, `sf-verification-form-wrap` |
| Modificatori | `sf-verification-form--filled` |
| Dimensioni | `sf-verification-form--size-1`, `sf-verification-form--size-1/2`, `sf-verification-form--size-1/3`, `sf-verification-form--size-2`, `sf-verification-form--size-3` |

Le classi e le variabili provengono dal CSS distribuito e vengono aggiornate a ogni versione.

## Variabili

### Personalizzazione

Queste variabili permettono di personalizzare il componente. I nomi sono stabili. Come per gli attributi, il Framework annuncia nel registro delle modifiche ogni rinomina o rimozione. Il Framework non assegna loro un valore, quindi puoi impostarle sul componente stesso (`.sf-verification`) o su un antenato. Le variabili riguardano l’aspetto di base. Gli stili per passaggio del puntatore, focus, pressione, stato disabilitato ed errore hanno la precedenza e rimangono visibili.

| Variabile | Cosa imposta | Valore predefinito |
| :--- | :--- | :--- |
| `--sf-verification-background-color` | Sfondo della casella a riposo. La variante bordered usa il colore della superficie e filled uno sfondo tonale. La variante filled con focus e gli stati di errore e disabilitato hanno colori propri. | `var(--sf-transparent)`; dipende da variante |
| `--sf-verification-border-color` | Bordo della casella a riposo. Il passaggio del puntatore, la casella corrente e gli stati di errore e disabilitato hanno bordi propri. La variante filled a riposo non ha bordo. | `var(--sf-outline)` |
| `--sf-verification-border-width` | Spessore del bordo della cella. | `var(--sf-px)` |
| `--sf-verification-radius` | Raggio degli angoli delle caselle e del contorno di focus che le circonda. | `var(--sf-radius--ui)` |
| `--sf-verification-color` | Colore dei caratteri nelle caselle. Gli stati di errore e disabilitato hanno colori propri. | `var(--sf-on-surface)` |
| `--sf-verification-cell-size` | Larghezza e altezza delle caselle. Se imposti questo valore, si applica a tutte le dimensioni. | `var(--sf-ui-1--control-height)`; dipende dalla dimensione |
| `--sf-verification-gap` | Distanza tra le celle. | `var(--sf-space-1/3)` |
| `--sf-verification-invalid-border-color` | Bordo della casella quando il codice non è valido. | `var(--sf-error)` |

```css
.sf-verification {
  --sf-verification-radius: 0;
}
```

### Struttura interna

Le altre variabili sono interne al componente. I modificatori ne definiscono i valori e le parti li leggono. Nomi e struttura possono cambiare a ogni versione, quindi evita di impostarle nel progetto. Il valore predefinito proviene dalla regola di base del blocco (`.sf-verification`, `.sf-verification-form`). Se manca, la variabile viene impostata solo dai modificatori.

| Variabile | Valore predefinito | Proprietà interessate |
| :--- | :--- | :--- |
| `--sf-verification--border-width` | `var(--sf-verification-border-width, var(--sf-px))` | `border-width` |
| `--sf-verification--cell-size` | `var(--sf-verification-cell-size, var(--sf-ui-1--control-height))` | `flex`, `min-width`, `min-inline-size`, `width`, `inline-size`, `height`, `block-size` |
| `--sf-verification--font-size` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-verification--size-1/2`: `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-verification--gap` | `var(--sf-verification-gap, var(--sf-space-1/3))` | `gap` |
| `--sf-verification--line-height` | nessun valore di base; viene impostata dai modificatori, ad esempio `.sf-verification--size-1/2`: `var(--sf-text-height-1/2)` | `line-height`, `height`, `block-size` |
| `--sf-verification--radius` | `var(--sf-verification-radius, var(--sf-radius--ui))` | `border-radius` |

## Vedi anche

- [Campi del testo](/it/components/forms/inputs/) 
