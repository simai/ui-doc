---
title: "Sezione vuota e prima azione"
description: "Spiegare una sezione vuota, una ricerca non riuscita o un carico non riuscito. Mostrare il motivo e l’azione successiva."
---

# Sezione vuota e prima azione

In una sezione nuova, spiega perché non ci sono contenuti e proponi una prima azione, come «Aggiungi prodotto», «Crea sito» o «Invita membro». Una ricerca senza risultati, il caricamento in corso, una connessione assente, un errore e permessi insufficienti hanno cause diverse: per ciascuna servono un testo e un’azione adatti.

## Esempio

Fai clic su Aggiungi prodotto. Il primo prodotto viene visualizzato e l’intestazione guadagna un conteggio e il proprio pulsante Aggiungi prodotto. Iniziare ripristina lo stato vuoto.

:::example {id="recipes/empty-state/overview" label="Primo prodotto" preview=sandbox log_console=true log_open=false}
:::

## Quando usarla

| Motivo | `kind` | Azione |
|:---|:---|:---|
| Ancora nessun record | `no-data` | Offrire un’azione primaria per creare il primo record. |
| Prima visita ad una sezione | `first-use` | Spiega la sezione e offri un’azione, ad esempio Crea primo sito. |
| I dati sono in preparazione | `processing` | Spiegare cosa sta succedendo e quanto tempo ci vorrà. Non è necessaria alcuna azione. |
| Nessun filtro o ricerca corrisponde | `nothing-found` | Resettare i filtri o Mostra tutti. |
| Nessuna connessione | `offline` | Spiega cosa controllare e offri Retry. |
| Dati non caricati | `error` | Il componente fornisce Retry. |
| Accesso negato | `no-access` | Richiedi l’accesso se applicabile, o ometti l’azione. |

Uno stato vuoto a sezione completa utilizza la dimensione `2` all'interno di un bordo in cui apparirà l'elenco. Utilizzare `1/2` nei pannelli e nelle tabelle o una singola riga (`layout="inline"`) nei menu a discesa e nella ricerca.

## Stati

Corrispondere il messaggio alla causa. Per una prima visita, spiegare la sezione e offrire un’azione. Durante la preparazione dei dati, spiegare cosa sta succedendo e quanto tempo aspettare. Per nessuna corrispondenza, suggerire come regolare la ricerca. Per una connessione persa, dire cosa controllare. Un errore di caricamento visualizza un avviso con Retry.

:::example {id="recipes/empty-state/states" label="Stati" preview=sandbox}
:::

## Sul telefono

Sui telefoni, posizionare lo stato vuoto sotto l’intestazione e rendere il suo pulsante di azione a piena larghezza. Apri l’esempio a schermo intero e seleziona una finestra del telefono.

:::example {id="recipes/empty-state/phone" label="Telefono" preview=sandbox}
:::

## Densità

L'impostazione di `data-sf-density="compact"` riduce l'illustrazione, il testo e il pulsante di un passo di dimensioni.

:::example {id="recipes/empty-state/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Titolo della sezione | [Intestazione della pagina](/it/smart/composite/page-header/) | finché non ci sono record, senza `count` e senza pulsante in `actions`: l’unica azione si trova nello stato vuoto |
| Stato vuoto | [Stato vuoto](/it/smart/feedback/empty-state/) | `kind="no-data"`, `size="2"`, `heading-level="2"`, e personalizzato `heading` e `text` |
| Prima azione | [Pulsante](/it/smart/actions/buttons/) | Posizionare nello slot `actions` utilizzando lo stile predefinito. |
| Slot | Confine | `radius-surface border border-outline-variant` intorno allo spazio riservato alla lista |
| Primo record | [Elenco](/it/smart/content/list/) | Sostituisce lo stato vuoto. Spostare Aggiungi nell’intestazione. |

## Accessibilità

- Utilizzare un titolo di sezione per lo stato vuoto (`heading-level`) in modo che gli utenti dello screen reader possano trovarlo attraverso la navigazione dell'intestazione.
- Nascondere l’illustrazione decorativa da lettori di schermo. Trasportare il suo significato nella voce e nel testo.
- Nomina l’oggetto nel pulsante di azione, ad esempio «Aggiungi prodotto».
- Spostare la messa a fuoco sul primo record quando appare.

## Linee guida

:::example {id="recipes/empty-state/do-dont" label="Linee guida"}
:::

- **Offri un’azione.** Conduci gli utenti a un singolo passo successivo. Inserisci collegamenti di importazione e aiuto nel testo o mostrali dopo la creazione del primo record. Evita di presentare tre pulsanti ugualmente prominenti.
- **Identifica la causa.** Se un filtro nasconde tutti i prodotti, spiegalo e offri di reimpostare il filtro. Dire «Non ancora prodotti» può far pensare agli utenti che i loro prodotti siano scomparsi.
- **Mostra il pulsante una volta.** Tieni premuto Aggiungi nello stato vuoto fino a quando non viene visualizzato il primo record, quindi spostalo nell’intestazione.
- ** Distinguere gli errori dai risultati vuoti.** Utilizzare `kind="error"` con Retry quando i dati non vengono caricati. Riserva "Nessun risultato" per una ricerca riuscita senza corrispondenze.

## Blocco per l’IA

```html
<!-- Ricetta «Sezione vuota e prima azione» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Scegli kind in base alla causa: no-data per l’assenza di record, first-use per il primo accesso con una sola azione di creazione, processing durante la preparazione (spiega cosa accade e quanto attendere, senza azioni), nothing-found senza risultati di ricerca o filtro, offline per la connessione persa («Riprova» e tentativo automatico), error per un caricamento fallito (il componente fornisce «Riprova») e no-access per permessi insufficienti.
2. Nella sezione vuota inserisci sf-empty-state size="2" heading-level="2" in radius-surface border border-outline-variant al posto dell’elenco. In un pannello usa la dimensione ridotta e in un elenco a discesa layout="inline".
3. In slot="actions" mostra un solo comando. Per no-data usa sf-button predefinito, per nothing-found «Reimposta filtri» con appearance="outline" scheme="on-surface".
4. In assenza di record ometti count e le azioni visibili di sf-header-page. Sposta «Aggiungi» nell’intestazione dopo la creazione del primo record. Per aggiornare senza ricaricare, inserisci il pulsante iniziale in <div slot="actions" hidden>: sf-header-page legge gli slot all’avvio. Rimuovi hidden quando serve. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Prodotti">
      <sf-breadcrumbs slot="path" aria-label="Percorso pagina" items='[{"label":"Negozio","href":"/shop/"},{"label":"Prodotti"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="Nessun prodotto ancora" text="Aggiungi il tuo primo prodotto per iniziare a prendere ordini.">
        <sf-button slot="actions" icon-start="add" text="Aggiungi prodotto" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## Vedi anche

- [Lista di registrazione](/it/recipes/find/resource-list/) per un risultato di ricerca vuoto
- [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/) per una lista filtrata vuota.
