---
title: "Esempi e componenti di progetto"
description: "Gli esempi delle pagine dei componenti mostrano il risultato e il codice pubblico per uno specifico caso d’uso."
---

# Esempi e componenti di progetto

Questa pagina spiega come trasferire un esempio dal catalogo al progetto e quando conviene creare un componente di progetto a partire da un insieme di utility.

## Usare gli esempi

Ogni esempio nella pagina di un componente mostra un caso d’uso reale e il codice per riprodurlo. L’anteprima e le schede HTML e JavaScript si riferiscono allo stesso esempio.

Per trasferire un esempio nel progetto:

1. Apri la pagina del componente nel catalogo (`/en/components/…`, in inglese).
2. Osserva il risultato nella scheda Esempio.
3. Copia il codice dalla scheda HTML o JavaScript.
4. Sostituisci i testi e i dati di esempio con quelli del progetto.
5. Verifica la navigazione da tastiera, il focus, la visualizzazione su uno schermo stretto ed entrambi i temi usando la versione del framework fissata per il progetto.

Regole:

- **Usa le classi e gli attributi pubblici** elencati nella pagina del componente. I contenitori che circondano la demo appartengono al sito della documentazione e possono cambiare.
- **Conserva le utility sulle parti del componente.** Fanno parte della struttura ([Anatomia: radice, parti, modificatori e stati](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati)).
- **Mantieni la struttura completa.** Togliere una parte compromette l’aspetto o l’accessibilità. Senza `sf-input-field`, un campo perde bordo e anello di focus. Senza `sf-input-text`, l’intero testo del contenitore, compresi suggerimento e asterisco, diventa il nome accessibile del campo.
- **Verifica la compatibilità nel progetto.** L’esempio funziona con la versione indicata sul sito. Provalo anche con quella fissata dal progetto.

**Vedi anche:** [Anatomia: radice, parti, modificatori e stati](/it/guide/components/what-is/#anatomia-radice-parti-modificatori-e-stati) per la struttura e [Accessibilità del componente e responsabilità dell’autore](/it/guide/components/surfaces-and-accessibility/#accessibilità-del-componente-e-responsabilità-dell-autore) per l’accessibilità.

## Componente di progetto o utility

Una parte di markup che ricorre più volte può rimanere una composizione di utility. I criteri seguenti aiutano a capire quando conviene darle un componente proprio.

**Bastano le utility** per un layout o un adattamento circoscritto, come una scheda composta da parti standard, la distanza tra due campi o l’allineamento di una riga. Su un componente è possibile usare un’utility per regolare una proprietà esterna, come margine, larghezza o posizione nella griglia.

**Crea un componente di progetto** quando:

- La stessa struttura ricorre in più punti del progetto.
- Varianti o stati devono mantenere un aspetto coerente.
- L’elenco di utility applicate all’elemento è lungo e viene copiato per intero.

**Controlla prima il catalogo del framework.** Se esiste un componente simile, usa i suoi modificatori. Se manca una variante che sarebbe utile anche ad altri progetti, proponila per il framework.

Regole per un componente di progetto:

- **Nome proprio.** Il prefisso `sf-` è riservato ai componenti del framework e dei relativi pacchetti. Usa il prefisso del progetto anche per i tag smart personalizzati.
- **Stessa grammatica.** Definisci una radice, separa le parti con un trattino e i modificatori con due, e usa parole brevi per gli stati.
- **Usa i token.** Per i colori usa i ruoli (`--sf-primary`, `--sf-outline`, `--sf-surface-page`), per le dimensioni i livelli della scala e per i lati le proprietà logiche.
- **Usa i componenti interni nella loro interezza.** Il pulsante in una scheda di progetto rimane `.sf-button` con i suoi modificatori e i suoi stili.
- **Segui le regole degli [stati](/it/guide/components/states/).** Usa attributi nativi, anello di focus, assenza di reazioni per i controlli disabilitati e messaggi per gli errori.
- **Per l’elevazione abbina superficie e ombra.** Per il bordo di un controllo usa `--sf-outline`.
- **Misura il risultato.** Confronta l’altezza con un campo e un pulsante dello stesso livello. Verifica entrambe le larghezze e i due temi.

Puoi personalizzare un componente del framework con i modificatori, le classi comuni (`spacing-*`, `radius-*`) e i token condivisi. Per cambiare la struttura di un componente smart usa un template esterno ([Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design)).

**Vedi anche:** [Utility e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti) per distinguere i due ambiti, [Stati](/it/guide/components/states/) per il comportamento e [Superfici, elevazione e bordi](/it/guide/components/surfaces-and-accessibility/#superfici-elevazione-e-bordi) per l’aspetto.

## Vedi anche

- Per le personalizzazioni grafiche, [Personalizzare il design](/it/guide/colour/themes/#personalizzare-il-design).
- Per token, ruoli dei colori e temi, [Token di design](/it/guide/colour/design-tokens/), [Ruoli dei colori](/it/guide/colour/colour-roles/) e [Temi](/it/guide/colour/themes/#temi). Per dimensioni, spaziatura e focus, [Una scala dimensionale comune](/it/guide/size-and-type/size-ladder/), [Spaziatura](/it/guide/size-and-type/spacing/) e [Focus](/it/guide/size-and-type/focus/).
- Per le utility che dispongono le parti di un componente o si applicano al suo contenitore, [Layout](/it/guide/utilities/layout/) e [Utility e componenti](/it/guide/utilities/utilities-and-components/#ruoli-di-utilità-e-componenti).
- Per il caricamento e la distribuzione, [Come funziona il Loader](/it/guide/connection/loader/). Per compatibilità e aggiornamenti, [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/).
- Per aggiungere comportamento, eventi e stato alle stesse classi, [Componenti smart](/it/guide/smart-components/).
- Per comporre pagine e blocchi a partire dai componenti, [Layout e composizione](/it/guide/layouts/) e [Costruire un layout](/it/guide/layouts/building/).
- Per i controlli che verificano bordi, elevazione, geometria e focus, [Principi di qualità del framework](/it/guide/standards/quality-principles/) e [Come viene verificato il framework](/it/guide/standards/framework-checks/).
