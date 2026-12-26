---
title: "Scheda di dettaglio"
description: "Mostra un record con un percorso di ritorno alla lista, un titolo con azioni, etichetta–dettagli di valore, e una storia di cambiamenti."
---

# Scheda di dettaglio

Una riga dell’elenco apre i dettagli di un singolo sito, ordine o utente. In alto mostra il percorso per tornare all’elenco e le azioni sul record. Sotto, raccogli le coppie etichetta–valore in una scheda con il pulsante «Modifica», seguita dalla cronologia dei cambiamenti.

## Esempio

Mettere le azioni secondarie nella voce ⋯ menu. Posizionare l’azione distruttiva per ultimo, sotto un divisore. Su schermi stretti, la cronologia si sposta al di sotto dei dettagli.

:::example {id="recipes/record-card/overview" label="Sito" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## Quando usarla

- L’utente desidera ispezionare un singolo record e potrebbe aver bisogno di modificarlo.
- I suoi dettagli sono valori brevi come un indirizzo, tipo, scadenza, proprietario o importo.

Se gli utenti cambiano frequentemente un campo alla volta, utilizzare [Registra proprietà](/it/sets/view/properties/) per la modifica in linea. Utilizzare [piastrelle cruscotto](/it/recipes/notify/dashboard/) per un riepilogo di due o quattro cifre senza una colonna di etichette.

## Stati

Durante il caricamento, mostrare un segnaposto all’altezza della sezione. Visualizzare i valori mancanti come «Non specificato». Contrassegnare un problema con uno stato di riga e una breve spiegazione. Se il record manca o l’accesso viene negato, mostrare uno stato vuoto che spiega cosa fare.

:::example {id="recipes/record-card/states" label="Stati record" preview=sandbox}
:::

## Sul telefono

Sui telefoni, le sezioni si impilano in una colonna con la cronologia sotto i dettagli. ⋯ nell’intestazione e mostra Modifica come icona accanto alla sezione. Apri l’esempio a schermo intero e seleziona la larghezza del telefono.

:::example {id="recipes/record-card/phone" label="Telefono" preview=sandbox}
:::

## Densità

Per una densità compatta nell'interfaccia di amministrazione, imposta `data-sf-density="compact"` sulla radice dello schermo. Dettagli Le righe e i pulsanti diventano un passo di dimensioni più piccole.

:::example {id="recipes/record-card/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Percorso e titolo | [Intestazione della pagina](/it/smart/composite/page-header/) | `heading` con il nome del record; percorso con le [briciole di pane](/it/smart/navigation/breadcrumbs/) nello slot `path`, l’ultima voce senza collegamento |
| Apri sito | [Pulsante](/it/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"` e `href` |
| Azioni aggiuntive | [Pulsante icona](/it/smart/actions/icon-buttons/) e [menu contestuale](/it/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label`, `aria-haspopup="menu"`. Mettere l'elemento distruttivo ultimo con `danger: true`. |
| Sezione | [Scheda](/it/components/content/card/) | `section.sf-card` con `h2` e un pulsante Modifica con `appearance="ghost"` e `scheme="on-surface"` |
| Dettagli | [Elenco delle descrizioni](/it/smart/content/list-description/) | Utilizzare `empty-text="Non specificato"` per i valori mancanti, `status` su una riga e `mono` e `copy` per un percorso. |
| Storia | [Timeline](/it/smart/content/list-timeline/) | `size="1/2"` con gli eventi più recenti |

## Accessibilità

- Contrassegnare ogni sezione come `section` con una `h2` in modo che i lettori possano navigare la scheda andando.
- Presentare i dettagli come etichetta–coppie di valori che un lettore di schermo può annunciare insieme.
- Dare ⋯ un nome accessibile come «Più azioni del sito», indica che apre un menu e posiziona l’azione distruttiva per ultimo.
- Il pulsante copia del percorso annuncia «Copiato».
- Ordine della tastiera: breadcrumbs, Apri sito, ⋯, Modifica, quindi dettaglia le righe con le azioni.

## Indicazioni pratiche

:::example {id="recipes/record-card/do-dont" label="Indicazioni pratiche"}
:::

- **Sprigi i valori mancanti.** Usa «Non specificato». Un trattino può apparire come dati che non sono stati caricati.
- **Mostra i dettagli come testo.** Modifica i valori attraverso l’azione Modifica della sezione. Gli input di sola lettura rendono il record simile a un modulo che gli utenti non possono compilare.
- **Usare un elenco di descrizioni.** I bordi tra le celle della tabella dividono un’etichetta e un valore che dovrebbe essere letto come una singola riga.
- ** Tenere un pulsante di collegamento e un ⋯ menu nell’intestazione.** Metti Elimina nel menu, lontano da Modifica.

## Blocco per l’IA

```html
<!-- Ricetta «Scheda di dettaglio» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Applica data-sf-density="compact" alla radice della schermata amministrativa.
2. Imposta heading di sf-header-page sul nome del record. Metti sf-breadcrumbs in slot="path" e ometti href sull’ultimo elemento.
3. In slot="actions" usa sf-button appearance="outline" scheme="on-surface" con href per la navigazione. Raccogli gli altri comandi in sf-menu-context, aperto da sf-button-icon con icon="more_horiz", aria-label e aria-haspopup="menu". Posiziona il comando distruttivo per ultimo, dopo un separatore, con danger: true.
4. Usa section.sf-card per ogni sezione, con un h2 class="m-0 text-1 weight-medium" e un sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Modifica".
5. Mostra i dettagli in sf-list-description con empty-text="Non specificato". Imposta status sulla riga dello stato e mono e copy sul percorso e sulla chiave. Evita campi readonly e tabelle con bordi.
6. Accanto ai dettagli inserisci la cronologia sf-list-timeline size="1/2". Usa md:grid-col-3 e md:col-span-2 sui dettagli. Su schermi stretti la cronologia scende sotto. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Negozio di Vento del Nord">
      <sf-breadcrumbs slot="path" aria-label="Percorso pagina" items='[{"label":"Siti","href":"/sites/"},{"label":"Negozio di Vento del Nord"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Apri sito" href="https://vento-del-nord.example.it/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="Altre azioni del sito" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Azioni del sito"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Dettagli</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Modifica"></sf-button>
        </div>
        <sf-list-description empty-text="Non specificato">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Indirizzo", "value": "vento-del-nord.example.it", "href": "https://vento-del-nord.example.it/"},
            {"label": "Certificato", "value": "Valido fino al 14 dicembre", "status": "success"},
            {"label": "Radice del sito", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Proprietario", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">Storia</h2>
        <sf-list-timeline size="1/2" label="Cronologia del sito">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Backup creato"}
          ]}</script>
        </sf-list-timeline>
      </section>
    </div>
  </div>
</div>
<script type="module">
  const anchor = document.querySelector('#record-more');
  const menu = document.querySelector('#record-menu');
  await customElements.whenDefined('sf-menu-context');
  menu.entries = [
    {id: 'stop', text: 'Stop', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Elimina sito', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Ogni sezione ha la propria lista di descrizione e colonna di etichette.

## Vedi anche

- [Lista di registrazione](/it/recipes/find/resource-list/) — dove l’utente apre un record
- [Modulo impostazioni](/it/recipes/edit/settings-form/) — dove Edit conduce
- [Cancellazione](/it/recipes/remove/delete/) — l’elemento Elimina nel ⋯ menu
