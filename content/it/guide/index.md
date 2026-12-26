---
title: "Guida"
description: "Come iniziare con SIMAI Framework: una pagina di esempio che combina i livelli del framework, i percorsi per attività e l’indice della guida."
---

# Guida

Scopri come è organizzato SIMAI Framework, perché è suddiviso in livelli e come caricarli e usarli insieme. I riferimenti elencano tutte le classi, i token e le impostazioni.

## Esempio

Questa scheda di un ordine riunisce i livelli che incontrerai nella guida.

:::example {id="guide/order-card" label="Scheda di un ordine"}
:::

Come funziona la scheda:

1. **Token e tema.** Il colore di sfondo, il bordo, il colore del testo e il raggio degli angoli usano rispettivamente i ruoli `--sf-surface-card`, `--sf-outline-variant`, `--sf-on-surface-variant` e `--sf-radius--surface`. Nel tema scuro cambiano i valori dei ruoli, mentre il markup resta identico ([Token, colori e temi](/it/guide/colour/)).
2. **Utilità.** Le classi `flex`, `flex-wrap`, `gap-1` e `gap-2` definiscono la disposizione e gli spazi tra gli elementi. Ogni classe imposta una proprietà ([Utilità e layout](/it/guide/utilities/)).
3. **Componenti basati su classi.** La scheda applica `sf-card` a un normale elemento `<article>`. Il pulsante «Invia» applica `sf-button` a un normale `<button>`. Entrambi mantengono il comportamento nativo ([Componenti](/it/guide/components/)).
4. **Componenti smart.** L’etichetta «Pagato», il campo delle note e il pulsante «Modifica ordine» usano gli elementi personalizzati `<sf-tag>`, `<sf-input>` e `<sf-button>`, che gestiscono il proprio stato ed emettono eventi ([Componenti smart](/it/guide/smart-components/)).

La pagina carica soltanto Core. Il Loader individua le classi e i tag nel markup e carica i moduli necessari. Per creare una pagina da zero, segui la [guida rapida](/it/guide/introduction/quick-start/).

## Da dove iniziare

| Cosa vuoi fare | Da dove iniziare |
|:---|:---|
| Creare la prima pagina caricando il framework da CDN | [Guida rapida](/it/guide/introduction/quick-start/) |
| Impostare layout, spaziatura, colori e testo usando le classi, senza scrivere CSS | [Utilità e layout](/it/guide/utilities/) |
| Comporre un’interfaccia con pulsanti, campi, elenchi e finestre di dialogo | [Componenti](/it/guide/components/) |
| Creare un componente smart con proprietà, modelli, eventi e manifest | [Componenti smart](/it/guide/smart-components/) |
| Descrivere una pagina sotto forma di dati per un CMS o un editor | [Layout e composizione](/it/guide/layouts/) |
| Aggiornare un progetto e passare ai nomi canonici | [Aggiornare un progetto](/it/guide/connection/updating/) |

## Indice della guida

Ogni sezione riprende i concetti introdotti nelle precedenti.

| Sezione | Contenuto |
|:---|:---|
| [Introduzione](/it/guide/introduction/) | Livelli del framework, responsabilità del progetto e guida rapida |
| [Installazione e aggiornamenti](/it/guide/connection/) | Loader, pacchetti, file da CDN o dal proprio server, scelta della versione e ciclo di vita delle modifiche |
| [Token, colori e temi](/it/guide/colour/) | Primitive e ruoli, tavolozze, opacità, contrasto, temi e livelli della cascata CSS |
| [Dimensioni, spaziatura, tipografia e forme](/it/guide/size-and-type/) | Scala dimensionale, spazi, caratteri, bordi, raggi degli angoli, focus e direzione di scrittura |
| [Utilità e layout](/it/guide/utilities/) | Sintassi delle classi di utilità, valori, condizioni e layout |
| [Componenti](/it/guide/components/) | Struttura, impostazioni, dimensioni, stati e campi dei moduli |
| [Componenti smart](/it/guide/smart-components/) | Elementi personalizzati, proprietà, modelli, eventi, stati e manifest |
| [Set di componenti](/it/sets/) | Componenti smart per attività specifiche, integrazione in una riga, versioni e licenze |
| [Layout e composizione](/it/guide/layouts/) | Pagine descritte come dati, documento, blocchi, origini dei dati ed editor |
| [Accessibilità](/it/guide/accessibility/) | Supporto integrato, WCAG e normativa applicabile, lista di controllo per gli autori, impostazioni di visualizzazione e modello di dichiarazione |
| [Standard, qualità e IA](/it/guide/standards/) | Requisiti, verifiche del framework e del progetto, uso dell’IA |
| [Glossario](/it/guide/glossary/) | Termini usati nella guida |

## Come leggere le pagine

- La guida spiega il funzionamento del framework. I riferimenti di [Utilità](/it/utilities/), [Componenti](/it/components/) e [Componenti smart](/it/smart/) elencano le classi, i token, le impostazioni e gli eventi. La guida omette i conteggi che cambiano da una versione all’altra.
- Prima di ogni esempio trovi una spiegazione di cosa mostra, dopo trovi i dettagli da osservare. Gli esempi di codice sono completi ed eseguibili.
- I termini vengono definiti al primo utilizzo e raccolti nel [glossario](/it/guide/glossary/). Le regole indicano cosa è obbligatorio, vietato o consigliato. La guida usa i nomi canonici. Per quelli deprecati, consulta il [ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/).

## Passi successivi

- [Guida rapida](/it/guide/introduction/quick-start/) per creare la prima pagina senza bundler.
- [Livelli del framework](/it/guide/introduction/levels/) per scegliere il livello adatto al compito.
- [Riferimento dei componenti](/it/components/) per esplorare i componenti pronti all’uso.
- [Glossario](/it/guide/glossary/) per consultare i termini della guida.
