---
title: "Modulo delle impostazioni"
description: "Raggruppare le impostazioni di registrazione o applicazione in schede con campi e caselle di controllo etichettati, fornire un’azione Salva e notificare all’utente il risultato."
---

# Modulo delle impostazioni

Questa pagina raccoglie le impostazioni di un sito, di un progetto o di un profilo. Dedica una scheda con titolo a ogni sezione e posiziona «Salva» e «Annulla» sotto l’ultima. Mostra gli errori accanto ai campi e conferma il salvataggio con una notifica in un angolo.

## Esempio

Deselezionare il nome e selezionare Salva. Il campo spiega cosa correggere e riceve messa a fuoco. Inserire un nome e salvare per visualizzare la conferma nell’angolo. Annulla ripristina i valori originali.

:::example {id="recipes/settings-form/overview" label="Impostazioni del sito" preview=sandbox log="change" log_console=true log_open=false}
:::

## Quando usarla

- Più di cinque o sei impostazioni rientrano in sezioni significative.
- L’utente applica le modifiche insieme a un pulsante.

Per una o due impostazioni che si applicano immediatamente, posizionare gli interruttori sulla pagina senza un pulsante Salva. Utilizzare [menu impostazioni](/it/smart/navigation/settings/) per visualizzare le preferenze come densità, colonne e ordine di ordinamento. Inserire un breve modulo con due o tre campi in una finestra di dialogo. Per le impostazioni ereditate da Tutti i siti, vedere [Pagina delle impostazioni di amministratore](/it/recipes/edit/admin-settings/).

## Stati

Dopo Salva, visualizza un errore in ogni campo non valido con le istruzioni per il suo fissaggio. Durante il salvataggio, contrassegnare il pulsante come occupato e ignorare le pressioni di ripetizione. Confermare brevemente il successo. Se il salvataggio non riesce, mantenere le modifiche nel modulo e offrire Riprova nella notifica.

:::example {id="recipes/settings-form/states" label="Impostazioni stati modulo" preview=sandbox}
:::

## Sul telefono

Sui telefoni, impilare le sezioni verticalmente. I campi si estendono per tutta la larghezza con le etichette sopra di loro. Mantenere Salva e Annulla in una riga sotto il modulo. Aprire l’esempio a schermo intero e selezionare la larghezza del telefono.

:::example {id="recipes/settings-form/phone" label="Telefono" preview=sandbox}
:::

## Densità

Impostare `data-sf-density="compact"` sulla radice dello schermo per ridurre campi, caselle di controllo e pulsanti con un unico passaggio.

:::example {id="recipes/settings-form/density" label="Densità" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Titolo e percorso | [Intestazione della pagina](/it/smart/composite/page-header/) | `heading` e un percorso attraverso il record a cui appartengono le impostazioni |
| Sezione | [Scheda](/it/components/content/card/) | `section.sf-card` con una `h2`. Utilizzare `gap-3` tra le carte e la propria imbottitura all'interno. Limitare la colonna del modulo a `max-w-h0`. |
| Campi di testo | [Campo testo](/it/smart/forms/inputs/), [Area testo](/it/smart/forms/textarea/) | Posizionare `label` sopra il campo. Fornire la guida con `hint` e utilizzare `required` e `error-message` sui campi obbligatori. |
| Una scelta | [Pulsanti di opzione](/it/smart/forms/radio/) | Raggruppare in una `fieldset` con una `legend`. Dare opzioni a `description`. |
| Accensione o spegnimento | [Casella di controllo](/it/smart/forms/checkbox/) | Utilizzare `label` e `description`. Usare una casella di controllo per un valore inviato con Save. Un interruttore ha effetto immediato. |
| Parti di una risposta | [Campo testo](/it/smart/forms/inputs/) | Inserisci la città e il codice postale in una riga `flex flex-wrap gap-1`. Taglia gli involucri di campo alla risposta: `w-e6` per il codice postale e `flex-auto w-f6` per la città. |
| Azioni | [Pulsante](/it/smart/actions/buttons/) | Salvare utilizza `native-type="submit"` con l'aspetto predefinito. Annullare utilizza `native-type="reset"`, `appearance="ghost"` e `scheme="on-surface"`. |
| Risultato | [Notifica temporanea](/it/smart/feedback/toast/) | `status="success"` e `duration="5000"` in un contenitore angolare con `role="status"` |

## Accessibilità

- Assegnare ad ogni campo un’etichetta visibile. Associare il suggerimento e l’errore con il campo in modo che un lettore di schermo li annunci insieme.
- Dopo Salva con errori, spostare lo stato attivo nel primo campo non valido.
- Utilizzare un `fieldset` e `legend` per il gruppo radio "Chi può vedere il sito?"
- Annuncia il risultato di salvataggio, ad esempio «Impostazioni salvate».
- L’ordine della tastiera segue i campi di ogni sezione, quindi Salva e Annulla.

## Indicazioni pratiche

:::example {id="recipes/settings-form/do-dont" label="Indicazioni pratiche"}
:::

- **Usare una bassa enfasi per Annulla.** Rosso implica la cancellazione o un’azione irreversibile. Dare Annulla un aspetto non riempito.
- **Esplicare la correzione sul campo.** Un banner di errore generico sopra il modulo costringe l’utente a cercare il problema.
- **Mettere le etichette sopra i campi.** Rimangono visibili mentre l’utente digita. Riservare il segnaposto per un esempio di formato.
- **Usare un pulsante Salva per modulo.** I pulsanti separati su ogni scheda lasciano gli utenti incerti su quali impostazioni sono state salvate.
- **Usa i campi delineati.** Riserva i campi riempiti per la ricerca e i filtri sopra una tabella. Inserisci i campi in una scheda di sezione prima di posizionarli su un'area grigia. Vedi [Forme: sfondi e raggruppamento](/it/guide/colour/forms/).

Quando le stesse impostazioni appaiono in un pannello laterale, gruppi separati con intestazioni e divisori, come in [Filtri in un pannello laterale](/it/recipes/find/filter-drawer/). Omettere carte annidate. Sui telefoni, impilare i campi città e codice postale e mantenere i pulsanti alla fine del modulo.

## Blocco per l’IA

```html
<!-- Ricetta «Modulo delle impostazioni» di SIMAI Framework, versione ui-1ed6b6c9a040.
Regole:
1. Imposta data-sf-density="compact" sulla radice della schermata amministrativa. Usa sf-header-page con il percorso di navigazione che arriva al record.
2. Usa un modulo su una colonna con max-w-h0. Per ogni sezione usa section.sf-card, con un h2 class="m-0 text-1 weight-medium".
3. Metti un’etichetta sopra ogni campo. Usa placeholder solo come esempio del formato e hint per le indicazioni. Mantieni il bordo standard e ometti appearance="filled". Raggruppa città e CAP in un’unica riga flex flex-wrap gap-1. Dimensiona ogni contenitore sul valore atteso: div class="w-e6" per il CAP e div class="flex-auto w-f6" per la città.
4. Sui campi obbligatori imposta required e error-message. In caso di errore la pagina imposta invalid e focalizza il campo. Ometti la barra di errore globale.
5. Per una scelta singola raggruppa i controlli sf-radio in un fieldset con legend. Per un’opzione sì/no usa sf-checkbox con label e description. In un modulo con «Salva» evita sf-switch, che applica le modifiche immediatamente.
6. Metti un unico gruppo di azioni sotto l’ultima sezione. Usa sf-button native-type="submit" text="Salva" con l’aspetto predefinito e sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Annulla". Ometti status="danger".
7. Dopo il salvataggio mostra sf-toast status="success" icon="check_circle" duration="5000" in un contenitore role="status" in un angolo. -->
<div data-sf-density="compact">
  <sf-header-page heading="Impostazioni del sito">
    <sf-breadcrumbs slot="path" aria-label="Percorso pagina" items='[{"label":"Siti","href":"/sites/"},{"label":"Negozio di Vento del Nord","href":"/sites/s1/"},{"label":"Impostazioni"}]'></sf-breadcrumbs>
  </sf-header-page>
  <form id="settings-form" class="flex flex-col gap-3 max-w-h0" novalidate>
    <section class="sf-card" aria-labelledby="settings-main">
      <h2 id="settings-main" class="m-0 text-1 weight-medium">Generale</h2>
      <sf-input id="settings-name" name="name" label="Nome del sito" required error-message="Inserisci un nome"></sf-input>
      <sf-input name="domain" label="Indirizzo" input-type="url" placeholder="https://example.it" hint="I visitatori utilizzano questo indirizzo per aprire il sito"></sf-input>
    </section>
    <section class="sf-card" aria-labelledby="settings-access">
      <h2 id="settings-access" class="m-0 text-1 weight-medium">Accesso</h2>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-2">
        <legend class="p-0 m-bottom-1 text-1/2 color-on-surface-variant">Chi può vedere il sito</legend>
        <sf-radio name="access" value="all" label="Tutti i visitatori" checked></sf-radio>
        <sf-radio name="access" value="link" label="Chiunque abbia il link" description="Il sito è escluso dalla ricerca"></sf-radio>
      </fieldset>
      <sf-checkbox name="index" label="Mostra nei motori di ricerca" checked></sf-checkbox>
    </section>
    <section class="sf-card" aria-labelledby="settings-address">
      <h2 id="settings-address" class="m-0 text-1 weight-medium">Indirizzo postale</h2>
      <sf-input name="street" label="Indirizzo stradale"></sf-input>
      <div class="flex flex-wrap gap-1">
        <div class="flex-auto w-f6"><sf-input name="city" label="Città"></sf-input></div>
        <div class="w-e6"><sf-input name="postcode" label="Codice postale" inputmode="numeric"></sf-input></div>
      </div>
    </section>
    <div class="flex flex-wrap gap-2">
      <sf-button native-type="submit" text="Salva"></sf-button>
      <sf-button native-type="reset" appearance="ghost" scheme="on-surface" text="Annulla"></sf-button>
    </div>
  </form>
  <div id="settings-toasts" class="fixed block-end-b6 inline-end-b6 z-9 flex flex-col gap-2" role="status"></div>
</div>
<script type="module">
  const form = document.querySelector('#settings-form');
  const name = document.querySelector('#settings-name');
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!String(name.value ?? '').trim()) { name.setAttribute('invalid', ''); name.focus(); return; }
    await fetch(form.action || location.href, {method: 'POST', body: new FormData(form)});
    const toast = document.createElement('sf-toast');
    toast.setAttribute('status', 'success');
    toast.setAttribute('icon', 'check_circle');
    toast.setAttribute('title', 'Impostazioni salvate');
    toast.setAttribute('duration', '5000');
    document.querySelector('#settings-toasts').append(toast);
  });
</script>
```

## Vedi anche

- [Dettagli della registrazione](/it/recipes/edit/record-card/) — dove gli utenti aprono le impostazioni
- [Cancellazione](/it/recipes/remove/delete/) — impostazioni distruttive come l’eliminazione di un sito o il ripristino dei suoi dati
