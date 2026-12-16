---
title: "Impostazioni del pannello di amministrazione"
description: "Creare una sezione delle impostazioni di amministratore con sf-form, valori ereditati, una barra di salvataggio e cancellazione appiccicosa, conferma di modifiche rischiose, pubblicazione e una guardia di modifiche non salvate."
---

# Impostazioni del pannello di amministrazione

Nel pannello Larena o Pro, ogni sezione delle impostazioni del sito ha una pagina e una voce nella colonna «Sito» del menu. Ogni pagina usa un solo `sf-form` con la barra «Salva» e «Annulla» in basso. Il modulo indica l’origine del valore, disabilita il comando durante il salvataggio e mostra «Salvato alle 14:35». Se l’utente cambia pagina con modifiche in sospeso, chiede «Uscire senza salvare?».

## Esempio

Cambiare il fuso orario. Il campo mostra l’override del sito e il suo valore ereditato, ad esempio «Personalizzato per negozio.example.it · Tutti i siti: Roma, UTC+1», con un’azione di valore ereditato Ripristina. Il campo lingua spiega perché è bloccato a un livello superiore. Attivare la modalità di manutenzione e selezionare Salva per visualizzare una conferma che spieghi il cambiamento. L’anteprima nella barra in alto mostra ciò che i visitatori vedranno. Pubblicarlo lo rende pubblico.

:::example {id="recipes/admin-settings/overview" label="Sezione Impostazioni generali" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## Quando usarla

- Impostazioni con ereditarietà. Un sito utilizza il valore Tutti i siti fino a quando non fornisce un override.
- Un gruppo di modifiche salvate con un pulsante, compresi i valori le cui conseguenze richiedono conferma.

Per le preferenze dello schermo come densità e colonne, utilizzare [menu impostazioni](/it/smart/navigation/settings/). Per le impostazioni personali di un utente, vedere [Profilo](/it/recipes/edit/profile/).

## Origine del valore

Mostra una riga sotto un campo in due casi:

- **Valore personalizzato per il sito.** Mostra testo come «Personalizzato per negozio.example.it · Tutti i siti: Roma, UTC+1» e un’azione di valore ereditato a bassa enfasi. Imposta il valore condiviso ed emette `sf-form-reset-field`, che la pagina può annullare.
- ** Bloccato a un livello superiore.** Rendere il campo di sola lettura e spiegare perché, ad esempio «Bloccato per tutti i siti. Solo un amministratore di installazione può modificare questa impostazione».

I valori ereditati ordinari non hanno bisogno di etichette individuali. Una singola riga sopra il modulo indica l'ambito, ad esempio "Le modifiche si applicano a negozio.example.it". L'impostazione `origin` del modulo fornisce la formulazione. `origin` del campo specifica il valore ereditato (`{value}`) o un blocco (`{locked, reason}`).

## Salvataggio

- Mettere una singola azione Salva in un piè di pagina appiccicoso nella parte inferiore del modulo (`footer="sticky"`).
- La pagina chiama `preventDefault()` su `sf-form-submit` per gestire il salvataggio, quindi imposta `busy`. Salva mostra un indicatore di caricamento, Annulla non è disponibile e i campi diventano di sola lettura. L'evento contiene `value` e `inherited`, le chiavi dei campi che utilizzano un valore di livello superiore.
- In caso di successo, chiamare `saved()` per visualizzare «Salvato alle 14:35» nella riga di stato fino alla modifica successiva. Passare gli errori del campo a `setErrors({errors})`. In caso di errore della connessione, impostare `busy = false` e mostrare una notifica con Retry. Mantenere le modifiche nel modulo.
- Confermare un'impostazione consequenziale, ad esempio abilitare la modalità di manutenzione o disabilitare un codice di accesso, prima di salvare. Utilizzare una finestra di dialogo delle domande (`sf-modal size="question"`) con `sf-confirm status="danger"`. Spiegare le conseguenze e offrire Salva e Annulla.

## Pubblicazione

Le modifiche che interessano i visitatori sono inizialmente visibili solo agli amministratori. Fino alla pubblicazione, mostrare un elemento [barra di avviso](/it/smart/feedback/alert-bar/) con una spiegazione, Anteprima (una finestra di dialogo con [Conferma di modifica](/it/smart/actions/confirm-change/) che mostra prima e dopo) e Pubblica.

## Uscire senza salvare

Con `guard`, facendo clic su un collegamento di menu o breadcrumb mentre le modifiche sono non salvate chiede "Lascia senza salvare?" L'azione rossa Scarta lascia e ripristina i valori salvati. L'enfasi bassa, inizialmente focalizzata Continua l'azione di modifica rimane sulla pagina. Il browser gestisce la chiusura di una scheda. Un router personalizzato può chiamare `confirmLeave()`.

## Accesso in sola lettura

Mostra "Leggi solo:..." nella barra di avviso e imposta `readonly` con uno `readonly-reason` sul modulo. Visualizza i valori come testo e ometti Modifica e Salva.

:::example {id="recipes/admin-settings/read-only" label="Impostazioni di sola lettura" preview=sandbox}
:::

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| layout di amministrazione | `sf-admin-shell` (pacchetto amministratore SIMAI) | `width="read"`. Le sezioni delle impostazioni sono righe nella colonna Sito di `sf-admin-menu`. |
| Denominazione e briciole | [Intestazione pagina](/it/smart/composite/page-header/) | Impostare `heading` sul nome della sezione. Il percorso va dal sito alle impostazioni del sito. |
| Modulo | [Modulo](/it/smart/forms/form/) | `labels="start"`, `footer="sticky"`, e `guard`. Il modulo `origin` fornisce la formulazione. Utilizzare `origin: {value}` o `{locked, reason}` su un campo. Utilizzare `propertyType: "email"` per un indirizzo email. |
| Impostazione rischiosa | [Dialogo modale](/it/smart/overlays/modal/), [Conferma](/it/smart/actions/confirm/) | `size="question"` e `sf-confirm appearance="window" status="danger"` |
| Pubblicazione | [Barra di avviso](/it/smart/feedback/alert-bar/), [Modifica conferma](/it/smart/actions/confirm-change/) | Articolo con `level: "info"`, Anteprima come `action` e Pubblicazione come `acknowledge` |
| Errore di connessione | [Notifica temporanea](/it/smart/feedback/toast/) | `status="error"` e un'azione Riprova |

## Accessibilità

- Dare la linea di valore-sorgente `role="status"` in modo che venga annunciato quando una modifica lo fa apparire.
- Durante il salvataggio, il modulo ha `aria-busy="true"` e Save annuncia che è in fase di caricamento.
- Continuare a modificare nella finestra di dialogo «Lascia senza salvare?» in modo che un Invio accidentale conservi le modifiche.
- Spiegare l’accesso in sola lettura nel testo in modo che gli utenti possano capire perché la modifica non è disponibile.

## Blocco per l’IA

```html
<!-- Ricetta «Impostazioni del pannello di amministrazione» di SIMAI Framework.
Regole:
1. Dedica a ciascuna sezione una pagina con sf-admin-shell width="read". Elenca le sezioni come righe nella colonna «Sito» di sf-admin-menu.
2. Usa un solo sf-form per pagina con labels="start", footer="sticky" e guard. In origin {own, above} indica i nomi dei livelli di configurazione.
3. Per un valore ereditato imposta origin {value: <valore ereditato>}. Per un campo bloccato a un livello superiore usa origin {locked: true, reason}.
4. Su sf-form-submit chiama preventDefault(). Prima di applicare un valore distruttivo chiedi conferma con sf-modal size="question" e sf-confirm status="danger". Poi imposta form.busy = true. In caso di successo chiama form.saved(); per gli errori di validazione usa form.setErrors({errors}). Se la richiesta fallisce imposta form.busy = false e mostra una notifica con «Riprova».
5. Per le modifiche non pubblicate usa una voce di sf-alert-bar. L’azione «Visualizza» apre sf-confirm-change in una finestra. Usa «Pubblica» per acknowledge.
6. Se mancano i permessi, aggiungi una voce alla barra e imposta readonly e readonly-reason="…" su sf-form. -->
<sf-form labels="start" footer="sticky" guard label="Generale">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Override per negozio.example.it", "above": "in tutti i siti"},
     "fields": [
       {"key": "name", "label": "Nome del sito", "propertyType": "string", "required": true},
       {"key": "from", "label": "Indirizzo mittente", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Fuso orario", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "rome", "label": "Roma, UTC+1"}, {"value": "london", "label": "Londra, UTC+0"}],
        "origin": {"value": "rome"}},
       {"key": "lang", "label": "Lingua del sito", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "it", "label": "Italiano"}, {"value": "en", "label": "Inglese"}],
        "origin": {"locked": true, "reason": "Bloccato a livello di tutti i siti."}}],
     "value": {"name": "SIMAI", "from": "noreply@example.it", "tz": "london", "lang": "it"}}
  </script>
</sf-form>
```
