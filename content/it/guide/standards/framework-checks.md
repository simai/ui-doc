---
title: "Come viene verificato il framework"
description: "Verifiche richieste a ogni versione pubblicata del framework e garanzie per il progetto."
---

# Come viene verificato il framework

Ogni versione pubblicata del framework supera più livelli di verifica. Ogni livello individua problemi che gli altri non possono rilevare.

| Livello | Cosa verifica | Esecuzione |
|:---|:---|:---|
| Test di contratto | Meccanismi: schemi, regole CSS, manifest, standard e registro | `npm run test:unit` (incluso in `npm test`) |
| Verifica dei contratti smart | Manifest e registro | `npm run contract:verify` |
| Verifiche nel browser | Comportamento dei file compilati: geometria, focus, eventi e ciclo di vita | `node scripts/run-browser-probes.mjs <output-della-build>` |
| Riproducibilità | Due build producono la stessa versione | Controllo di riproducibilità dello strumento di build |
| Verifica della documentazione | Corrispondenza tra contratto pubblico e documentazione | `npm run test:public-docs` (incluso in `npm test`) e controlli del sito |
| Verifica del sito pubblicato | Il browser riceve la versione prevista | [Verifiche del progetto](/it/guide/standards/project-checks/) |

## Verifiche del responsabile

Il **responsabile del framework** deve verificare la modifica a tutti i livelli della tabella. Servono più comandi per coprirli interamente.

La verifica principale è `npm test`, eseguito dai sorgenti del framework. Comprende:

- Tutti i test di contratto (`npm run test:unit`, file `tests/*.test.mjs`).
- La verifica della documentazione pubblica (`npm run test:public-docs`) rispetto alla revisione esatta fissata per i sorgenti del sito.

GitHub Actions esegue questa parte a ogni modifica. La verifica dei manifest (`npm run contract:verify`), le prove nel browser e la riproducibilità si eseguono separatamente.

Un **test di contratto** legge il sorgente o il contratto e verifica, per esempio, lo schema del manifest, l’ereditarietà degli standard, le voci del registro, i token dichiarati, il contrasto calcolato dalle primitive o le chiavi della porta. Sono test rapidi e deterministici che controllano i meccanismi.

## Verifiche nel browser

Una **verifica nel browser** apre i file compilati in un browser reale e controlla il risultato: dimensioni, allineamento, focus, eventi e comportamento del componente quando viene creato, rimosso e reinserito.

Regole di esecuzione:

- Esegui le verifiche sulla **build candidata**, per controllare i file che verranno distribuiti. Una verifica sulla versione già pubblicata non copre la candidata.
- Le verifiche che leggono la distribuzione usano normalmente la versione pubblicata. Prima della pubblicazione, passa esplicitamente i percorsi della candidata.
- L’esecutore condiviso `scripts/run-browser-probes.mjs` individua gli argomenti richiesti da ogni verifica. Un argomento non riconosciuto fa fallire l’esecuzione come un test non superato. Le verifiche che richiedono un ambiente separato sono elencate con nome e motivazione.

Esistono anche verifiche su pagine campione che presentano insieme tutte le varianti, dimensioni e configurazioni visive del componente e degli elementi vicini, per esempio un campo con un elenco, con pulsanti o con una casella di controllo.

## Riproducibilità della versione

La distribuzione `ui` viene generata dai sorgenti con lo strumento di build del framework. Le modifiche si apportano ai sorgenti.

- Prima della pubblicazione, compila **due volte** da una copia pulita dei sorgenti.
- Le due build devono produrre file identici byte per byte per Core, componenti, utility e componenti smart.
- Anche il pacchetto di prodotto viene compilato due volte, sulla revisione dei sorgenti del framework corrispondente alla versione indicata nella ricevuta.

Da quegli stessi sorgenti chiunque può quindi riprodurre gli stessi byte.

La versione riceve un identificatore `ui-<revisione>` e il pacchetto di prodotto una ricevuta. Il progetto fissa l’intera versione e vincola il pacchetto tramite la relativa ricevuta ([Versione distribuita e relativo registro](/it/guide/connection/delivery/#release-e-relativa-scheda) e [Come fissare una versione](/it/guide/connection/versions/)).

## Verifica della documentazione

La **verifica della documentazione** richiede che una modifica a un token pubblico, al comportamento di un componente, a un contratto, a un nome precedente o a uno stato supportato aggiorni la documentazione **nella stessa distribuzione**.

Sequenza di aggiornamento:

1. Aggiorna il contratto leggibile dalle macchine nei sorgenti del framework.
2. Genera dal contratto la rappresentazione per la documentazione con l’hash del contenuto.
3. Copiala senza modifiche nei sorgenti del sito e aggiorna spiegazioni, esempi e note di compatibilità.
4. La verifica di aggiornamento nei sorgenti del framework confronta la rappresentazione con la revisione esatta del sito.
5. Il sito esegue i propri controlli.

Regole:

- La documentazione usa i valori derivati dal contratto e non mantiene una seconda tabella manuale.
- Un valore trovato altrove nel testo o in un’altra riga non convalida la riga richiesta.
- **L’aggiornamento della documentazione è un requisito per la pubblicazione.**

Il sito verifica anche l’esistenza delle classi utility citate, degli attributi dei componenti smart, degli esempi e dei token, i collegamenti tra pagine e la coerenza dei dati per l’IA ([Fonti leggibili dalle macchine](/it/guide/standards/ai/#fonti-leggibili-dalle-macchine)).

## Garanzie di una versione pubblicata

Una versione pubblicata ha superato tutti i livelli di verifica e dispone di un identificatore e di un registro della versione. I soli test superati non bastano a pubblicarla.

La pubblicazione garantisce:

- Le verifiche del responsabile, compreso il confronto tra manifest e registro.
- Le verifiche nel browser sui byte compilati di quella versione.
- Due build identiche byte per byte.
- La documentazione aggiornata nella stessa distribuzione.

Ne conseguono queste regole:

- Valuta i risultati effettivi delle verifiche prima di accettarle.
- Il successo dei test di un singolo progetto non dimostra la compatibilità generale.
- La disponibilità per l’uso in produzione richiede l’accettazione congiunta da parte di tutti i consumatori obbligatori.
- `main` e `latest` non identificano una versione pubblicata. Usa l’identificatore della versione.

## Vedi anche

- [Principi di qualità del framework](/it/guide/standards/quality-principles/) — principi verificati.
- [Come verificare l’uso del framework nel progetto](/it/guide/standards/project-checks/) — verifiche a carico del progetto.
- [Che cos’è una distribuzione](/it/guide/connection/delivery/) e [Come fissare una versione](/it/guide/connection/versions/) — versioni e vincoli del progetto.
- [Verifiche](/it/guide/smart-components/quality/) — controlli dei componenti smart.
