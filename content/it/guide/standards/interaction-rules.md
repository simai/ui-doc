---
title: "Regole di interazione tra componenti"
description: "Lo standard simai.interaction-rules definisce caricamento, comunicazione e rendering dei componenti smart."
---

# Regole di interazione tra componenti

Lo standard **delle regole di interazione** (`simai.interaction-rules`) stabilisce come i componenti smart semplici e compositi si caricano, comunicano ed eseguono il rendering. Le regole valgono in verticale, tra un componente composito e le sue parti, e in orizzontale, fra componenti affiancati. Un nuovo componente può così integrarsi nella pagina con convenzioni comuni: un’azione dell’utente produce un solo rendering, il caricamento ha un aspetto coerente e il malfunzionamento di un componente resta circoscritto.

Lo standard non eredita altri standard e riguarda i componenti e i componenti compositi del framework e dei pacchetti. Le pagine di prodotto, come quelle di amministrazione, applicano anche lo standard del prodotto.

## Azione e rendering

| Requisito | Livello | Regola |
|:---|:---|:---|
| `one-action-one-render` | Obbligatorio | Un’azione invia al massimo un intento all’host e produce un solo rendering di ciò che cambia. Seguono soltanto le transizioni della richiesta, come caricamento e risposta. Le misurazioni successive aggiornano gli stili direttamente senza richiedere un nuovo rendering. |
| `updates-coalesce` | Obbligatorio | Il componente raggruppa gli aggiornamenti in un fotogramma: le proprietà modificate nello stesso task producono un unico rendering. |
| `stale-answers-dropped` | Obbligatorio | Il componente identifica tramite numero o epoca le risposte a richieste superate e le scarta senza visualizzarle. Prevale la richiesta più recente. |

Per la pianificazione del rendering vedi [Modello del componente](/it/guide/smart-components/model/); per la gestione delle risposte superate vedi [Scheletro di caricamento](/it/guide/smart-components/first-paint/#segnaposto-di-caricamento).

## Stati

| Requisito | Livello | Regola |
|:---|:---|:---|
| `five-states` | Obbligatorio | Ogni richiesta del componente ha cinque stati: caricamento, dati disponibili, nessun dato, accesso negato ed errore. Tutti i componenti e le porte usano lo stesso vocabolario. |
| `loading-is-a-skeleton` | Obbligatorio | Il caricamento riproduce la forma finale con uno scheletro. Il componente nasce in questo stato e lo mostra fin dal primo fotogramma. |
| `empty-states-by-one-component` | Obbligatorio | `sf-empty-state` mostra assenza di dati, accesso negato ed errore: in linea negli elenchi e nei menu, come blocco nella pagina. L’errore offre un nuovo tentativo. |
| `pending-not-unavailable` | Obbligatorio | Un host ancora in preparazione mantiene la richiesta in attesa. La risposta `unavailable` indica un fallimento e mostra un errore all’utente. |
| `no-flash-of-wrong-state` | Obbligatorio | Il componente mostra solo lo stato effettivo. Evita messaggi di assenza dati prima della risposta, indisponibilità prima di conoscere il record o contenuto privo di stili. |

Gli stati, i segnaposto iniziali e la visualizzazione dei risultati vuoti sono descritti in [Dati dal server](/it/guide/smart-components/data/). La stessa pagina descrive [l’attesa dell’host](/it/guide/smart-components/data/).

## Collegamenti tra componenti

| Requisito | Livello | Regola |
|:---|:---|:---|
| `vertical-props-events-port` | Obbligatorio | Il componente composito passa dati alle parti tramite proprietà e attributi e ne ascolta gli eventi. Le parti non accedono direttamente al genitore o alle parti vicine. Solo il componente composito esterno comunica con l’host tramite la porta dichiarata. |
| `horizontal-through-routes` | Obbligatorio | I componenti adiacenti comunicano attraverso porte e percorsi di composizione dichiarati (`simai.interface-fragment`), senza cercarsi nel DOM. |
| `page-state-through-preferences` | Obbligatorio | Le preferenze visive personali che interessano più componenti passano per `SF.Preferences`. Gli altri dati non si condividono tramite oggetti globali. |

Per i collegamenti verticali consulta [Composizioni](/it/guide/smart-components/assemblies/) e [Dati dal server](/it/guide/smart-components/data/). Per quelli orizzontali consulta [Ruoli e collegamenti](/it/guide/smart-components/assemblies/#ruoli-e-collegamenti) e [Frammenti di interfaccia](/it/guide/layouts/building/interface-fragments/). Per le preferenze consulta [Vista personale](/it/guide/smart-components/view-preferences/).

## Markup, risorse e geometria

| Requisito | Livello | Regola |
|:---|:---|:---|
| `repeats-are-light-markup` | Obbligatorio | Celle, righe e tag ripetuti si rendono con markup e classi del framework. Usa i componenti smart per gli elementi interattivi o con stato proprio. |
| `assets-asked-together` | Obbligatorio | Richiedi insieme e una sola volta gli stili e gli script necessari alla pagina. Il componente conosce le risorse prima del rendering ed evita di richiedere quelle già caricate. |
| `stable-geometry` | Obbligatorio | Gli elementi restano fermi sotto il puntatore. I pannelli mantengono la larghezza indipendentemente dal contenuto, gli elenchi conservano l’altezza delle righe durante il caricamento e le dimensioni dello scheletro differiscono da quelle finali al massimo di un livello della scala. |
| `motion-respects-the-person` | Obbligatorio | Con `prefers-reduced-motion` animazione e pulsazione si fermano: lo scheletro è statico e la transizione viene saltata. |

Vedi [Il componente e la sua versione smart](/it/guide/components/smart-twin/), [Come funziona il Loader](/it/guide/connection/loader/), [Geometria: standard e verifica](/it/guide/size-and-type/geometry/) e [Movimento](/it/guide/size-and-type/motion/).

## Errori e verifiche

| Requisito | Livello | Regola |
|:---|:---|:---|
| `failure-is-contained` | Obbligatorio | Un errore di rendering genera `sf-component-error`. Il contenitore del componente mostra uno stato di errore con possibilità di riprovare, mentre la pagina continua a funzionare. |
| `work-runs-without-a-frame` | Obbligatorio | Un breve timer di riserva esegue il lavoro pianificato dal componente o dal Loader anche senza fotogrammi di animazione, per esempio in un frame fuori schermo o una scheda nascosta. |
| `enforced-by-checks` | Obbligatorio | La build verifica ogni regola: rendering per azione, cinque stati, assenza di accessi DOM fra componenti, geometria dello scheletro, elementi per cella e movimento ridotto. Il componente deve superare questi controlli. |

Per la gestione degli errori vedi [Comportamento in caso di errore](/it/guide/smart-components/quality/#gestione-degli-errori) e [Confine del frammento](/it/guide/layouts/building/interface-fragments/#confini-del-frammento). Per le misurazioni vedi [Verifiche nel browser](/it/guide/standards/framework-checks/#verifiche-nel-browser).

L’autore documenta manualmente come soddisfa ciascun requisito. Le verifiche nel browser misurano gli aspetti osservabili, tra cui rendering per azione, primi fotogrammi senza stili, peso di una riga della tabella e stabilità della larghezza del pannello.

## Vedi anche

- [Mappa degli standard](/it/guide/standards/map/) — posizione di questo standard.
- [Dati dal server](/it/guide/smart-components/data/) — stati, scheletri e assenza di dati.
- [Composizioni](/it/guide/smart-components/assemblies/) — collegamenti verticali e orizzontali.
- [Qualità](/it/guide/smart-components/quality/) — gestione degli errori e verifiche dei componenti smart.
