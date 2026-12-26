---
title: "Profilo personale"
description: "Imposta dati personali e preferenze di visualizzazione nel pannello amministrativo. Le operazioni su password e sessioni restano separate."
---

# Profilo personale

Nel profilo l’utente modifica i dati personali e l’aspetto del pannello. Organizza la pagina in tre sezioni con comportamenti distinti. I dati personali richiedono «Salva», le preferenze di visualizzazione si applicano subito e le operazioni su password e sessioni hanno pulsanti dedicati.

## Esempio

Cambiare l’indirizzo e-mail e selezionare Salva. Il pulsante indica il salvataggio in corso, quindi appare «Salvato alle 14:35». La modifica del tema ha effetto immediato. L’uscita da altre sessioni richiede conferma nella stessa riga.

:::example {id="recipes/profile/overview" label="Profilo" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## Quando usarla

- Dati personali come nome, email di accesso e numero di telefono.
- Preferenze personali dell’aspetto come il tema o la densità della tabella.

Gli utenti possono anche modificare il tema, la lingua e le dimensioni del testo nel menu utente (l’avatar in fondo alla barra dei menu). Le modifiche si applicano immediatamente. Il profilo contiene l’elenco completo e il menu fornisce un accesso rapido.

## Tre sezioni

- **Dati personali.** Usa `sf-form` con `guard`. Il pulsante «Salva» invia le modifiche, `busy` segnala la richiesta in corso e `saved()` registra il successo. Con `propertyType: "email"` ottieni la validazione dell’indirizzo, la tastiera email e il completamento automatico del browser tramite `autocomplete="email"`.
- **Aspetto.** Con `sf-form apply="instant"`, ogni modifica ha effetto immediato. Non sono necessari pulsanti. Una riga di stato sotto il modulo dice «Applicato».
- **Accesso e sicurezza.** Posiziona un pulsante alla fine di ogni riga. Cambia la password apre il proprio passaggio. L'uscita dalle altre sessioni utilizza la conferma in linea (`sf-confirm appearance="inline" status="danger"`).

## Componenti

| Parte | Componente | Configurazione |
|:---|:---|:---|
| Dati personali | [Modulo](/it/smart/forms/form/) | Campi `labels="start"`, `guard` e `string`, `email` e `phone` |
| Aspetto | [Modulo](/it/smart/forms/form/) | `apply="instant"`. Usa `choice` con `template: "buttons"` per il tema e `boolean` per la densità. |
| Accesso e sessioni | [Pulsante](/it/smart/actions/buttons/), [Conferma](/it/smart/actions/confirm/) | `appearance="outline"`. Utilizzare `status="danger"` e una domanda in linea per la disconnessione. |

## Indicazioni pratiche

- **Separa le modifiche immediate.** Con due moduli distinti l’utente vede quali preferenze sono già attive e quali richiedono «Salva».
- **Dedica un passaggio al cambio della password.** Chiedere la password corrente lì. Un campo password nel modulo dettagli personali potrebbe essere salvato accidentalmente insieme a una modifica del nome.
- **Utilizza il tipo di campo e-mail.** Fornisce la convalida dell’indirizzo, una tastiera e-mail e il completamento automatico del browser senza un validatore personalizzato su un campo stringa.

## Blocco per l’IA

```html
<!-- Ricetta «Profilo personale» di SIMAI Framework.
Regole:
1. Per i dati personali usa sf-form labels="start" guard. Su sf-form-submit chiama preventDefault() e imposta form.busy = true. In caso di successo chiama form.saved().
2. Imposta propertyType su "email" per l’indirizzo email e su "phone" per il numero di telefono.
3. Per le preferenze di visualizzazione usa un secondo sf-form apply="instant". Applica ogni modifica subito, senza pulsanti di azione.
4. Mostra password e sessioni su righe con comandi dedicati. Per disconnettere le altre sessioni usa sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Dettagli">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Nome", "propertyType": "string", "required": true},
       {"key": "mail", "label": "Email", "propertyType": "email", "required": true}],
     "value": {"name": "Anna Conti", "mail": "anna@example.it"}}
  </script>
</sf-form>
```
