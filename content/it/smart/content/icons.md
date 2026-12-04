---
title: "Icone"
description: "Mostra un simbolo Material Symbols per nome. Il loader del Framework carica solo i glifi necessari."
---

# Icone

:badge[sf-icon]{variant=outline scheme=on-surface size=1/2} :badge[1.4.5]{variant=outline scheme=on-surface size=1/2}

Un’icona mostra un singolo simbolo Material Symbols. Il loader carica solo la parte del font necessaria. Imposta dimensione, famiglia, riempimento e spessore con gli attributi della scala SIMAI Framework. Per un’icona che esegue un’azione usa un [pulsante con icona](/it/smart/actions/icon-buttons/).

Per markup statico puoi usare le [classi CSS delle icone](/it/components/content/icons/), le stesse usate dal componente.

## Esempio

:::example {id="smart-components/icons/overview" label="Varianti delle icone"}
:::

## Markup

Indica il nome del simbolo:

```html
<sf-icon icon="home"></sf-icon>
```

Con `icon` scegli un simbolo Material Symbols, per esempio `home` o `settings`. Per un’icona autonoma con un significato, fornisci un nome in `label` (vedi [Accessibilità](#accessibilità)).

## Varianti

### Spessore

`weight` • predefinito: `400` • [attributi](#attributi)

Con `weight` imposti lo spessore del tratto da `100` a `700` con incrementi di 100. Il valore predefinito di riferimento è `400`.

:::example {id="smart-components/icons/weights" label="Spessore del tratto da 100 a 700"}
:::

### Riempimento

`filled` • [attributi](#attributi)

Usa `filled` per riempire il simbolo, per esempio per contrassegnare un’opzione selezionata.

```html
<sf-icon icon="star" filled weight="600" size="2"></sf-icon>
```

:::example {id="smart-components/icons/fill" label="Icona con contorno e icona piena"}
:::

### Colore

`class="color-*"` • [Tre ruoli di colore per le icone](/it/guide/colour/colour-roles/#tre-ruoli-di-colore-per-le-icone)

L’icona eredita il colore del testo. Per cambiarlo applica un’utilità `color-*` all’icona o a un antenato. Scegli il ruolo in base all’importanza dell’icona rispetto al testo vicino:

- `color-on-surface` per un’icona importante quanto il testo, per esempio in un titolo o in una voce di menu.
- `color-on-surface-variant` per icone di servizio, come maniglia di trascinamento, chiusura o aiuto.
- `color-on-surface-disabled` per un controllo disabilitato.

All’interno di un pulsante o di un campo colorato, l’icona eredita il colore del relativo testo.

:::example {id="smart-components/icons/colour" label="Tre ruoli di colore"}
:::

### Dimensioni

`size` • [attributi](#attributi)

Con `size` scegli un livello: `1/4`, `1/3`, `1/2` o da `1` a `7`. In assenza di un livello esplicito vale la dimensione fornita dal componente circostante. Accanto a un’etichetta scegli un livello compatibile con l’altezza di riga.

:::example {id="smart-components/icons/sizes" label="Dimensioni da 1/4 a 7"}
:::

### Assi del font

`grade`, `optical-size` • [attributi](#attributi)

Usa `grade` (da `-50` a `200`) e `optical-size` (da `20` a `48`) per regolare gli assi del font. I valori esterni vengono limitati all’estremo più vicino.

:::example {id="smart-components/icons/axes" label="Assi del font"}
:::

### Contatore e punto

`badge-count`, `badge-dot`, `badge-cap` • [attributi](#attributi)

- `badge-count` aggiunge un contatore per interi maggiori di zero. Zero o un valore vuoto nascondono il badge.
- `badge-dot` mostra un punto senza numero per segnalare una novità.
- `badge-cap` imposta la soglia visibile, predefinita a `99`. I valori superiori vengono mostrati come `99+`.
- `badge-label` personalizza «non letti» e «nuovo». Per un contatore separa le forme plurali con `|` e inserisci `{count}` al posto del numero.

Con un badge l’icona è contenuta in `sf-badge-anchor` della stessa dimensione. Da `1/4` a `2` compare un punto, con `3` o senza `size` un contatore piccolo, con `4` o `5` un contatore medio e con `6` o `7` uno grande. Con `label` il contenitore ha il ruolo di immagine e un nome come «Posta, 3 non letti»; senza `label` l’informazione viene letta tramite testo nascosto. Vedi [Badge ancorato a un elemento](/it/components/feedback/badges/#badge-ancorato-a-un-elemento).

:::example {id="smart-components/icons/badge" label="Contatore e punto"}
:::

## Comportamento

### Caricamento dei glifi

Il loader rileva ogni `<sf-icon>` e carica i glifi necessari, anche dopo un cambio di `icon`. Prima che il glifo sia disponibile, l’icona è ridotta a zero per evitare che appaia il nome del simbolo. Il componente imposta `loaded` automaticamente quando il glifo è pronto.

## Accessibilità

- Un’icona priva di `label` è decorativa e nascosta al lettore di schermo con `aria-hidden="true"`. Lascia il nome all’etichetta adiacente o al pulsante che contiene l’icona.
- Per un’icona autonoma che comunica informazioni, indica un nome in `label`. Il componente riceve `role="img"` e il nome fornito.
- L’icona non riceve il focus né input da tastiera. Per un’azione usa un pulsante.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `icon` | stringa | vuoto | — | Nome di un simbolo Material Symbols, per esempio `home`, `mail` o `star`. Il caricamento richiede solo il simbolo necessario. |
| `filled` | booleano | falso | — | Usa la forma piena portando a 1 l’asse FILL del font. In assenza dell’attributo il simbolo ha solo il contorno. |
| `weight` | intero | `400` | da 100 a 700 | Asse wght da 100 a 700 con incrementi di 100. Senza impostazioni l’icona segue lo spessore del testo vicino (normale o medio, per esempio in un pulsante o una scheda). I due pesi sono caricati con una sola richiesta. Valori non validi producono 400. |
| `size` | stringa | vuoto | vuoto, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7` | Livello della scala. In un’area o su un’icona con `data-sf-icon-scale="ladder"`, i livelli `1/3`, `1/2`, `1`, `2`, `3` corrispondono a 16, 20, 24, 28, 36 px su computer. Su telefono e in area compatta scendono di un livello, come campi, pulsanti e righe. I livelli `4`–`7` per gli stati vuoti corrispondono a 28, 32, 36, 40 px e scendono di un livello su telefono. Altrove resta disponibile fino al 2027-01-01 la scala precedente: `1/4`, `1/3`, `1/2`, `1`, `2`, `3` corrispondono a 12, 12, 14, 16, 20, 24 px. L’utilizzo viene segnalato in `SF.deprecations` con la voce `value-icon-size-ladder`. Senza valore usa `--sf-icon--font-size` dal componente circostante o, in sua assenza, 24 px (20 su telefono, livello `1`). |
| `mirror` | stringa | `auto` | `auto`, `on`, `off` | Specchiatura in una regione con `dir="rtl"`. Con `auto` inverte i simboli direzionali, come frecce, invio, risposta, annulla, ripristina, rientri, accesso o uscita. Orologi, segni di spunta, controlli multimediali e loghi mantengono l’orientamento originale. Con `on` inverte tutti i simboli, con `off` nessuno. |
| `type` | stringa | vuoto | vuoto, `outlined` | Il Framework distribuisce solo la famiglia `outlined`. I precedenti valori `rounded` e `sharp` sono accettati fino al 2027-01-01 e usano `outlined`. |
| `grade` | intero | `0` | da -50 a 200 | Asse GRAD da -50 a 200. Regola il peso senza cambiare la larghezza del simbolo. Senza impostazioni usa 0 nel tema chiaro e -25 nel tema scuro per compensare l’effetto del tratto chiaro su sfondo scuro. |
| `optical-size` | numero | `24` | da 20 a 48 | Asse opsz da 20 a 48 per il disegno ottico alla dimensione indicata in pixel. Senza impostazioni segue la dimensione dell’icona, con minimo 20 e massimo 48. |
| `label` | stringa | vuoto | — | Nome accessibile. Con un nome il simbolo ha ruolo di immagine; se vuoto è decorativo e nascosto alle tecnologie assistive. |
| `badge-count` | stringa | vuoto | — | Contatore positivo. Con zero o un valore vuoto il badge non compare. Oltre la soglia viene visualizzato il limite con «+», per esempio «99+». Il nome accessibile e il suggerimento conservano il numero esatto. Alle dimensioni più piccole il conteggio appare come un punto. |
| `badge-dot` | booleano | falso | — | Punto senza numero per segnalare novità. Mostrato in assenza di `badge-count`; se è impostato un contatore, consente di rappresentarlo come punto. Il nome accessibile include «nuovo» oppure il testo di `badge-label`. |
| `badge-cap` | intero | `99` | da 1 | Massimo numero visualizzabile per intero. I valori superiori mostrano la soglia seguita da «+». |
| `badge-label` | stringa | vuoto | — | Testo per il lettore di schermo e per il suggerimento. Per un punto indica una frase completa. Per il contatore usa le forme separate da `\|` con il segnaposto `{count}`, per esempio `{count} non letto\|{count} non letti`. |
| `loaded` | booleano | falso | — | Indica che il sottoinsieme del font necessario a questo simbolo è pronto. Il loader aggiorna l’attributo automaticamente. |

#### Comuni a tutti i componenti

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `template` | stringa | `default` | — | Nome del modello di rendering. Il modello integrato è `default`. |
| `root-class` | stringa | vuoto | — | Classi CSS personalizzate per l’elemento visualizzato. |
| `root-style` | stringa | vuoto | — | Stili personalizzati per l’elemento visualizzato, per esempio `max-width: 20rem`. |

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `icon-start` corrisponde `iconStart`. La proprietà di `template` si chiama `templateName`.

### Metodi

Il componente non espone metodi pubblici.

### Eventi

Il componente non emette eventi propri. Per gli eventi comuni vedi [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base).

### Informazioni sul componente

| | |
|:---|:---|
| Tag | `<sf-icon>`, contratto `smart.icon`, versione `1.4.5` |
| Distribuzione | Versione del Framework `ui-da57c86bfa12` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Con un nome accessibile viene annunciato come immagine. Senza nome l’icona è decorativa. |
| Sorgente | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/smart/icon` |
| Regola delle classi | `simai/ui@da57c86bfa12fe4449c50b5a412028220d5beb3b:distr/rule/rule.json#name=cl-icon` |

## Vedi anche

- [Icone con classi CSS](/it/components/content/icons/) — markup statico.
- [Pulsanti con icona](/it/smart/actions/icon-buttons/) — azioni rappresentate da una singola icona.
