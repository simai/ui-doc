---
title: "Impostazioni e dimensioni"
description: "Le impostazioni comuni dei componenti e la scala dimensionale condivisa."
---

# Impostazioni e dimensioni

Questa pagina descrive le impostazioni che regolano aspetto, stato, contenuto e schema cromatico dei componenti, oltre alla scala dimensionale condivisa.

## Impostazioni comuni ai componenti

Ogni impostazione modifica un aspetto preciso del componente: aspetto grafico, stato, contenuto, dimensione o schema cromatico. I nomi e i valori canonici sono elencati di seguito.

### Una domanda per ogni impostazione

Ogni componente può avere più impostazioni indipendenti, ciascuna con un nome. I nomi valgono sia per i componenti di base, che li esprimono con i modificatori, sia per i componenti smart, che li esprimono con attributi del tag.

| Nome | Domanda | Esempi di classi |
|:---|:---|:---|
| `appearance` | Come appare l’elemento? | `sf-button--outline`, `sf-input--filled` |
| `status` | Che cosa comunica? | `sf-alert--error`, `sf-badge--success` |
| `kind` | Che tipo di elemento o contenuto è? | Valori come `icon`, `avatar`, `checkbox`, `file` |
| `size` | Quale livello della scala dimensionale usa? | `sf-button--size-1`, `sf-input--size-2` |
| `scheme` | Quale famiglia semantica di colori usa? | `sf-button--primary`, `sf-button--on-surface` |

Valori:

- `appearance`: per esempio `default`, `tonal`, `outline` e `ghost` per il pulsante; `bordered` e `filled` per il campo.
- `status`: per i messaggi si usano `neutral`, `info`, `success`, `warning` ed `error`. Per pulsanti, pulsanti icona e voci di menu l’unico stato è `danger`, per un’azione distruttiva.
- `scheme` — `primary`, `secondary`, `on-surface`, `on-surface-variant`.
- `size`: i livelli della scala ([Una scala dimensionale comune a tutti i componenti](#una-scala-dimensionale-comune-a-tutti-i-componenti)).

Le impostazioni si combinano. Un tag può essere una casella di controllo (`kind`), indicare il successo (`status`) e avere l’aspetto `ghost` (`appearance`).

### Schema cromatico e stato

`scheme` sceglie la **famiglia di colori**. Ogni aspetto grafico è disponibile in ogni schema: `outline primary` e `outline on-surface` definiscono la stessa forma del pulsante in colori diversi.

`status` indica **ciò che l’elemento comunica**. Nel pulsante solo le azioni distruttive ricevono un colore di stato, con `status="danger"`. Il modificatore del pulsante prevede un solo valore per il colore, quindi lo stato ha la precedenza sullo schema:

```html
<!-- «Elimina»: pulsante con contorno per un’azione distruttiva -->
<button type="button" class="sf-button sf-button--outline sf-button--danger sf-button--size-1">
  <span class="sf-button-text-container">Elimina</span>
</button>
```

### Nomi canonici e compatibilità

Nel markup usa i nomi canonici di impostazioni e valori riportati in [Una domanda per ogni impostazione](#una-domanda-per-ogni-impostazione). Il [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) descrive come il framework gestisce e ritira i vecchi nomi.

Il nome precedente continua a funzionare durante il periodo di compatibilità. Se sullo stesso elemento compaiono sia il nome precedente sia quello canonico, prevale il nome canonico. I vecchi nomi sono elencati nel [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) e nelle tabelle del catalogo dei componenti.

**Come interpretare un’impostazione.** Pensa alla domanda a cui risponde. Per cambiare l’aspetto cerca `appearance`; per comunicare un errore, `status`; per cambiare tipo di contenuto, `kind`. Se il componente offre solo `type`, esamina i valori ammessi per capire quale proprietà modifica.

### Cosa non è un’impostazione comune

- `mode` riguarda il **comportamento**: per esempio se una finestra viene caricata subito o su richiesta, oppure se un elenco seleziona o aggiunge tag.
- Il `type` nativo di `<input>` e `<button>` è un attributo HTML.
- Altezza (`height`) e raggio (`radius`) sono impostazioni aggiuntive di alcuni componenti. L’altezza cambia la spaziatura verticale e quindi l’altezza del controllo senza cambiare il livello dimensionale ([Altezza: `height`](/it/guide/size-and-type/size-ladder/#altezza-height)). Il pulsante smart ha l’attributo `height`; quello di base usa le classi `sf-button--height-low`, `sf-button--height-high` e `sf-button--height-highest`. Per l’altezza normale non serve alcuna classe.

**Vedi anche:** [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) per gli aggiornamenti, [Altezza: `height`](/it/guide/size-and-type/size-ladder/#altezza-height) e [Una scala dimensionale comune a tutti i componenti](#una-scala-dimensionale-comune-a-tutti-i-componenti) per la geometria, [Il componente e la sua versione smart](/it/guide/components/smart-twin/) per la corrispondenza delle impostazioni.

## Una scala dimensionale comune a tutti i componenti

I componenti usano la stessa scala ([Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/)) e quelli della stessa dimensione si allineano senza aggiustamenti. Ogni componente supporta i livelli di cui ha bisogno, usando i nomi condivisi. Per tutti i componenti un livello fissa altezza di riga del testo, altezza del controllo, dimensione dell’icona e distanza tra immagine ed etichetta.

Di conseguenza **un campo e un pulsante con lo stesso `size` hanno la stessa altezza**. Se entrambi hanno dimensione `1`, si allineano sulla stessa riga.

**I campi dei moduli hanno tre dimensioni: `1/2`, `1` e `2`.** Pulsanti e altri componenti possono supportare più livelli, elencati nelle rispettive pagine.

La geometria segue lo [standard di geometria](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche). Le parti hanno la dimensione della riga del loro livello: se una parte non entra, correggi la spaziatura. Il bordo è compreso nell’altezza, così un pulsante con contorno è alto quanto uno senza contorno. Le parti correlate, come campo ed elenco aperto oppure etichetta e controllo, allineano i contenuti sullo stesso asse ([Dimensioni delle parti del componente](/it/guide/size-and-type/size-ladder/#dimensioni-delle-parti-del-componente) e [Spaziatura interna del controllo e assi comuni](/it/guide/size-and-type/spacing/#spaziatura-interna-e-assi-comuni-dei-controlli)). Verifiche nel browser misurano ciascuna regola su desktop e mobile con tolleranza zero.

**Vedi anche:** [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Geometria: standard e verifica](/it/guide/size-and-type/geometry/#geometria-regole-e-verifiche) e [Aspetto e dimensioni dei campi](/it/guide/components/form-fields/#aspetto-e-dimensioni-dei-campi).
