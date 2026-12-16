---
title: "Avatar"
description: "Rappresenta una persona o un’organizzazione con un’immagine, le iniziali o un’icona, con o senza etichetta."
---

# Avatar

:badge[sf-avatar]{value=1.8.8 variant=outline scheme=on-surface size=1/2}

L’avatar identifica una persona o un’organizzazione tramite foto, iniziali o icona. Può indicare la presenza o un profilo verificato. Per collegamenti e gruppi di avatar già composti vedi [Gruppi di avatar](/it/smart/content/avatars/).

Le [classi degli avatar](/it/components/content/avatars/) forniscono lo stesso aspetto in markup statico senza JavaScript.

## Esempio

:::example {id="smart-components/avatar/overview" label="Iniziali, presenza ed etichetta"}
:::

## Markup

Fornisci il nome della persona con `aria-label` o `heading` e scegli un’immagine, un testo o le iniziali ricavate dal nome:

```html
<sf-avatar text="AB" aria-label="Anna Bianchi"></sf-avatar>
```

Con `template` scegli il formato: `default` per il solo avatar, `label` per aggiungere un’[etichetta](#etichetta) o `card` per una [scheda](#scheda). Gli slot `online-indicator`, `company-badge` e `verified-badge` consentono di personalizzare gli indicatori.

## Varianti

### Contenuto

`image-url`, `text`, `heading` • [attributi](#attributi)

Se disponibile, il componente mostra l’immagine indicata da `image-url`. In sua assenza usa `text`; senza testo può ricavare le iniziali da `heading` o dal nome accessibile esplicito. Un’icona personalizzata può sostituire le iniziali ricavate dal nome. In assenza di contenuto compare l’icona della persona. Assegna all’avatar il nome della persona: la foto al suo interno è decorativa quando il nome è già disponibile.

:::example {id="smart-components/avatar/content" label="Contenuto"}
:::

### Dimensioni

`size` • predefinito: `1` • [attributi](#attributi)

Scegli una misura da `1/4` a `3` tramite `size`. La predefinita è `1`.

:::example {id="smart-components/avatar/sizes" label="Misure da 1/4 a 3"}
:::

### Altezza di una riga di testo

`line` • [attributi](#attributi)

Accanto a un’etichetta o in una cella usa `line="1/2"`, `line="1"` o `line="2"`. L’avatar occupa l’altezza di una riga del testo corrispondente senza allargare la riga della tabella.

:::example {id="smart-components/avatar/line" label="Altezza della riga"}
:::

### Forma

`shape` • predefinito: `circle` • [attributi](#attributi)

La forma predefinita è rotonda (`circle`). Usa `shape="square"` per organizzazioni e progetti.

:::example {id="smart-components/avatar/shapes" label="Rotondo e quadrato"}
:::

### Stato

`status`, `aria-label` • [attributi](#attributi)

Con `status="online"` compare un punto, con `away` un anello. `offline` lascia l’angolo libero, ma lo stato viene annunciato nel nome accessibile. Con `company` o `verified` compaiono i simboli dell’organizzazione o del profilo verificato. Per sostituirli usa gli slot `online-indicator`, `company-badge` o `verified-badge`.

:::example {id="smart-components/avatar/status" label="Stati dell’avatar"}
:::

### Contatore e punto

`badge-count`, `size`, `badge-dot` • [attributi](#attributi)

- `badge-count` colloca un contatore nell’angolo superiore finale. Un intero positivo mostra il badge; con 0 o valore vuoto il badge è nascosto. Negli avatar più piccoli il contatore diventa un punto.
- `badge-dot` segnala una novità con un punto senza numero.
- `badge-cap` indica il valore massimo da mostrare. Con il limite predefinito di 99, i valori superiori diventano «99+».
- `badge-label` personalizza il testo per gli elementi non letti o per le novità. Separa le forme plurali con `|` e inserisci `{count}` dove va il numero.

Il nome accessibile include sempre la quantità precisa, per esempio «Anna Bianchi, 3 messaggi non letti». L’indicatore di presenza rimane nell’angolo inferiore finale. Vedi [Badge ancorato a un elemento](/it/components/feedback/badges/#badge-ancorato-a-un-elemento).

:::example {id="smart-components/avatar/badge" label="Contatore e punto"}
:::

### Etichetta

`heading`, `description`, `no-wrap` • [attributi](#attributi)

Con `template="label"` l’avatar è affiancato dal nome in `heading` e da una seconda riga in `description`. Con `no-wrap` ciascuna riga termina con i puntini di sospensione quando manca spazio.

:::example {id="smart-components/avatar/label" label="Etichetta"}
:::

### Scheda

`heading`, `meta`, `description` • [attributi](#attributi)

Con `template="card"` ottieni una scheda con immagine, `heading` e una riga `meta` (o `description`), preceduta da `meta-icon`. Imposta `card-variant` su `square` o `portrait` per le proporzioni dell’immagine. Usa `image-alt` per il testo alternativo. Senza foto la scheda mantiene lo spazio dell’immagine con le stesse proporzioni: con un nome in `heading` mostra le iniziali su una tonalità (`hue="auto"` se `hue` è vuoto), senza nome un’icona di persona su un riempimento neutro.

:::example {id="smart-components/avatar/card" label="Schede con e senza foto" preview=sandbox}
:::

### Colore delle iniziali

`hue`, `heading`, `aria-label` • [attributi](#attributi)

Le iniziali sono neutre per impostazione predefinita. Scegli un colore dalla [palette statica](/it/guide/colour/palettes/#palette-statica) con `hue`: lo sfondo usa il tono del contenitore e le lettere il relativo colore di primo piano in entrambi i temi. Questo aiuta a distinguere i partecipanti di un elenco di conversazioni.

Con `hue="auto"` il componente seleziona un colore tra `pink`, `amber`, `lime`, `green`, `teal`, `sky`, `indigo` e `purple` in base a `heading`, poi ad `aria-label` o infine a `text`. Lo stesso nome produce sempre lo stesso colore, nel browser e sul server. Il server può quindi aggiungere la classe nel markup iniziale. In assenza di nome il colore rimane neutro.

Il colore si applica alle iniziali. Foto e icone segnaposto mantengono il proprio aspetto. La variabile `--sf-avatar-background-color` ha la precedenza sulla tonalità. In markup statico usa per esempio `sf-avatar sf-avatar--text sf-hue-teal`.

:::example {id="smart-components/avatar/tones" label="Colore delle iniziali"}
:::

## Stati

### Disabilitato

`disabled` • [attributi](#attributi)

L’attributo `disabled` disabilita l’attivazione di un avatar interattivo nei template `default` e `label`.

:::example {id="smart-components/avatar/state-disabled" label="Avatar normale e disabilitato"}
:::

## Comportamento

### Interazione e creazione da codice

Un avatar senza azione è un’immagine. Con `href` diventa un link al profilo; con `slot="trigger"` o `aria-haspopup` diventa il pulsante di un menu o di un pannello. Il componente non emette eventi propri. Puoi usare il normale `click` sul controllo interattivo.

```js
const avatar = await SF.createAsync('avatar', {
  text: 'AB',
  ariaLabel: 'Anna Bianchi',
  status: 'online',
  href: '/profili/anna/',
});
document.querySelector('.team').append(avatar);
```

## Utilizzo

### Menu utente

L’avatar nell’intestazione può aprire il [menu personale](/it/smart/navigation/context-menu/). Nella prima riga mostra nome e indirizzo email dell’account corrente. Seguono profilo, notifiche, tema e impostazioni; «Esci» va alla fine, separato. Con `badge-count` comunichi le novità prima dell’apertura. Dai al pulsante un nome che ne esprima lo scopo, per esempio «Anna Bianchi, menu utente», e indica `aria-haspopup="menu"`.

:::example {id="smart-components/avatar/user-menu" label="Avatar"}
:::

### Utente ospite e accesso

Per un ospite mostra «Accedi» al posto dell’avatar. Assegna a entrambi la stessa misura (`size="1/2"`) perché l’intestazione mantenga l’altezza dopo l’accesso.

:::example {id="smart-components/avatar/sign-in" label="Utente ospite e accesso"}
:::

## Accessibilità

- L’avatar senza azioni è un’immagine con nome accessibile e rimane fuori dalla sequenza di Tab. Usa href per un link al profilo, oppure slot="trigger" o aria-haspopup per un pulsante.
- Il nome deve identificare la persona. Il componente aggiunge al nome gli stati di presenza online, assente e offline nella lingua della pagina.
- Nel template label il nome visibile proviene da heading. Se assegni anche aria-label, mantienilo coerente con il testo visibile.
- Nel template card usa image-alt se l’immagine comunica informazioni ulteriori rispetto al testo della scheda.

## Riferimento

### Attributi

| Attributo | Tipo | Predefinito | Valori | Funzione |
|:---|:---|:---|:---|:---|
| `size` | stringa | `1` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3` | Misura dell’avatar. Su desktop le sei misure occupano 16, 24, 32, 40, 48 e 56 px. In densità compatta sono 16, 20, 24, 32, 40 e 48 px. Su telefono sono 16, 20, 28, 36, 44 e 52 px. La misura 1/4 rimane sempre di 16 px e mostra una sola iniziale; da 1/3 ne mostra due. Usa le misure maggiori per i profili (C132 (5), C152 (3)). |
| `line` | stringa | vuoto | vuoto, `1/2`, `1`, `2` | Allinea l’altezza dell’avatar alla riga del testo della misura indicata, per esempio in una cella. |
| `shape` | stringa | `circle` | `circle`, `square` | circle per una persona; square per un’organizzazione, progetto, gruppo, canale, bot o applicazione. Il raggio del quadrato è 4 px per 1/4 e 1/3, 8 px per 1/2 e 1, 12 px per 2 e 3 (C152 (4)). |
| `href` | stringa | vuoto | — | Rende l’avatar un link con una sola posizione nella sequenza di Tab e il nome della persona. Senza href, un avatar privo di azione è un’immagine con nome e senza focus; un avatar con slot="trigger" o aria-haspopup è un pulsante (C152 (1)). |
| `image-url` | stringa | vuoto | — | URL della foto. Durante il caricamento restano visibili le iniziali o il segnaposto; la foto compare quando è pronta e scompare in caso di errore (C152 (2)). |
| `image-alt` | stringa | vuoto | — | Testo alternativo se la foto comunica informazioni aggiuntive rispetto al nome visibile. |
| `no-wrap` | booleano | falso | — | Mantiene titolo e descrizione su una riga ciascuno in label e card, con puntini di sospensione. Nel template label il titolo di ciascuna riga conserva il testo completo. Senza attributo il testo va a capo, anche per parole lunghe. |
| `text` | stringa | vuoto | — | Iniziali da mostrare al posto della foto o durante il caricamento. Se mancano vengono ricavate dal nome, omettendo forme societarie, titoli e particelle. Per un indirizzo email viene usata la prima lettera prima di @. La misura 1/4 mostra una sola lettera. |
| `icon` | stringa | vuoto | — | Nome Material Symbols del segnaposto per un bot, un sistema o un servizio. In assenza di foto e testo sostituisce le iniziali ricavate dal nome. Lo sfondo resta neutro. Senza valore si usano le iniziali o l’icona person. |
| `hue` | stringa | vuoto | vuoto, `auto`, `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `pink`, `brown`, `gray` | Colore statico delle iniziali con sfondo container e testo on-container. auto seleziona in modo deterministico una delle otto tinte dal nome. Senza nome l’aspetto resta neutro. Il template card senza foto usa auto quando hue è vuoto. Le variabili --sf-avatar-background-color e --sf-avatar-color hanno la precedenza. |
| `expressive` | booleano | falso | — | Per un avatar di almeno 64 px con iniziali colorate aggiunge una sfumatura verso un secondo tono del contenitore. Le misure normali fino a 3 (56 px), foto, segnaposto e colori neutri mantengono lo sfondo uniforme. data-sf-style="expressive" lo abilita su un contenitore, strict lo disabilita. |
| `status` | stringa | `none` | `none`, `online`, `away`, `offline`, `company`, `verified` | online mostra un punto; away mostra un anello; offline non mostra alcun indicatore visivo. company e verified mostrano i rispettivi simboli; none lascia libero l’angolo. Gli stati di presenza sono aggiunti al nome accessibile nella lingua della pagina (C152 (5)). |
| `heading` | stringa | vuoto | — | Nome della persona visibile in label e card. Fornisce le iniziali e, in assenza di aria-label, il nome accessibile. |
| `description` | stringa | vuoto | — | Seconda riga del template label o card, per esempio ruolo o squadra. |
| `meta` | stringa | vuoto | — | Informazione breve nella scheda, per esempio la città. |
| `meta-icon` | stringa | vuoto | — | Icona Material Symbols che precede meta nella scheda. |
| `card-variant` | stringa | `square` | `square`, `portrait` | Proporzioni della foto: square o portrait (foto verticale sopra il testo). |
| `disabled` | booleano | falso | — | Mostra lo stato disabilitato e disattiva il pulsante se presente. |
| `badge-count` | stringa | vuoto | — | Numero intero positivo mostrato nel badge. Vuoto o zero lo nascondono. Oltre badge-cap mostra la soglia con +, per esempio 99+. Nome accessibile e suggerimento mantengono il numero esatto. Sulle misure piccole il contatore si riduce a un punto. |
| `badge-dot` | booleano | falso | — | Indicatore di novità senza numero visibile. Se è associato a un contatore lo rappresenta con un punto; il testo corrispondente rimane nel nome accessibile. |
| `badge-cap` | intero | `99` | da 1 | Numero massimo visibile. I numeri superiori appaiono con +, per esempio 99+. |
| `badge-label` | stringa | vuoto | — | Testo del badge per il lettore di schermo e per il suggerimento. Per il punto fornisci una frase intera. Per un numero separa le forme con `\|` e inserisci `{count}`, per esempio `{count} nuovo messaggio\|{count} nuovi messaggi`. |
| `aria-label` | stringa | vuoto | — | Nome accessibile. In sua assenza il componente usa il nome, il testo o la dicitura generica nella lingua della pagina. |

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
| Tag | `<sf-avatar>`, contratto `smart.avatar`, versione `1.8.8` |
| Distribuzione | Versione del Framework `ui-87018fb0417e` |
| [Maturità](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. È documentato e verificato con uno scenario dedicato. Può cambiare nelle prossime versioni e deve ancora essere verificato nei prodotti. |
| Prima del caricamento del codice | Nessun segnaposto. Vedi [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice). |
| Accessibilità | Un avatar statico è un’immagine con nome accessibile. La versione link o pulsante riceve il focus con Tab. |
| Sorgente | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/avatar` |
| Regola delle classi | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-avatar` |

## Vedi anche

- [Avatar con classi](/it/components/content/avatars/) — versione statica.
- [Gruppi di avatar](/it/smart/content/avatars/) — composizioni pronte all’uso.
- Ricetta: [Elenco di messaggi e conversazioni](/it/recipes/find/mail-chat-list/).
