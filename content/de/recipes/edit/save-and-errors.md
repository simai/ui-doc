---
title: "Speichern und Fehler im Formular"
description: "Speicherstatus, Fehlerübersicht mit Sprung zum ersten Fehler, Fehlerzahl je Registerkarte und Umgang mit gleichzeitigen Änderungen."
---

# Speichern und Fehler im Formular

Bei der Bearbeitung eines Datensatzes über mehrere Registerkarten hinweg muss nach „Speichern“ schnell klar sein, ob die Änderungen übernommen wurden, wo der erste Fehler liegt und ob jemand anderes den Datensatz geändert hat. Während des Speicherns zeigt die Schaltfläche die laufende Verarbeitung. Bei Erfolg erscheint kurz „Gespeichert“. Fehler erscheinen in der Übersicht über dem Formular, am jeweiligen Feld und als Anzahl auf der Registerkarte. Bei einer gleichzeitigen Änderung bietet ein Hinweis zwei Möglichkeiten an.

## Beispiel

Wählen Sie die Antwort, die der Server simulieren soll, und klicken Sie auf „Speichern“. Bei drei Fehlern erhält die Übersicht den Fokus. „Zum ersten Fehler“ öffnet die betroffene Registerkarte und setzt den Fokus auf das Feld.

:::example {id="recipes/save-and-errors/overview" label="Meldung bearbeiten" preview=sandbox log="sf-alert-action sf-tabs-change sf-notification" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Nutzer speichern einen Datensatz ausdrücklich über „Speichern“. | Dieses Rezept verwenden. |
| Viele Felder sind auf Registerkarten verteilt. | Die Fehlerzahl pro Registerkarte anzeigen. |
| Zwei Personen können denselben Datensatz gleichzeitig bearbeiten. | Gleichzeitige Änderungen mit einer Rückfrage behandeln. |

Andere Abläufe brauchen eine einfachere Lösung:

- Bei sofort angewandten Einstellungen, etwa einem Schalter oder einer Tabellenansicht, ist „Gespeichert“ überflüssig.
- Bei einem Formular mit einem Feld, etwa Suche oder Abonnement, genügt der Fehler am Feld.
- Wenn die Reihenfolge mehrerer Schritte verbindlich ist, verwenden Sie einen Assistenten mit [Schrittanzeige](/de/smart/navigation/steps/).

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| „Nicht gespeichert: N Fehler“ mit Sprung zum ersten Fehler, ab zwei Fehlern | [Hinweis](/de/smart/feedback/alert/) | `status="error"`, `action-text="Zum ersten Fehler"`. Die Übersicht erhält den Fokus. |
| Fehlerzahl pro Registerkarte | [Registerkarten](/de/smart/navigation/tabs/) | `items[].errors`, Sprung mit `goToError()` |
| Roter Rahmen und Fehlertext unter dem betroffenen Feld | [Textfeld](/de/smart/forms/inputs/) | `invalid`, `error-message` |
| „Speichern“ bleibt verfügbar und zeigt während der Anfrage die laufende Verarbeitung. | [Schaltfläche](/de/smart/actions/buttons/) | `loading` |
| „Abbrechen“ mit zurückhaltender Darstellung und Abstand 8 | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="ghost"` und `scheme="on-surface"` |
| „Ungespeicherte Änderungen“ unter den Schaltflächen | Textzeile der Seite | `text-1/2 color-on-surface-variant` |
| Erfolgsmeldung blendet sich automatisch aus, „Nicht gespeichert“ bleibt bis zum Schließen. | [`SF.notify`](/de/guide/functions/actions/notify/) | `status`, `title`, `action`. Bei einem Fehler `duration: 0`. |
| Gleichzeitige Änderung mit zwei Aktionen über dem Formular | [Hinweis](/de/smart/feedback/alert/) | `status="warning"`, „Andere Version ansehen“ in `action-text`, „Meine Version speichern“ in `secondary-action-text` |

## Zustände

:::example {id="recipes/save-and-errors/states" label="Zustände" preview=sandbox}
:::

Ein neuer Datensatz öffnet sich mit leeren Feldern. Fehler erscheinen erst nach dem ersten Klick auf „Speichern“.

## Auf dem Smartphone

Die Felder stehen in einer Spalte. Die Registerkarten teilen sich die Zeile gleichmäßig. Unter dem Formular stehen die Schaltflächen in einer Zeile. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/save-and-errors/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Formulare im Adminbereich verwenden kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Felder, Registerkarten und Schaltflächen zusammen um eine Stufe.

:::example {id="recipes/save-and-errors/density" label="Dichte" preview=sandbox}
:::

## Texte

| Fall | Geeignet | Ungünstig |
|:---|:---|:---|
| Erfolg | „Gespeichert“ | „Die Daten wurden erfolgreich gespeichert!“ |
| Übersicht | „Nicht gespeichert: 3 Fehler“ · „Zum ersten Fehler“ | „Das Formular wurde falsch ausgefüllt“ |
| Feld | „Verwenden Sie nur lateinische Buchstaben, Ziffern und Bindestriche.“ | „Ungültiges Format“ |
| Gleichzeitige Änderung | „Anna Kotowa hat den Datensatz um 14:32 Uhr geändert“ · „Andere Version ansehen“ · „Meine Version speichern“ | „Versionskonflikt (409)“ |
| Keine Verbindung | „Nicht gespeichert: keine Verbindung. Ihre Änderungen bleiben im Formular.“ · „Erneut versuchen“ | „Network error“ |

## Barrierefreiheit

- Nach einem fehlgeschlagenen Speicherversuch erhält bei mehreren Fehlern die Übersicht den Fokus. Bei einem Fehler geht der Fokus direkt zum betroffenen Feld.
- Ein Feld mit Fehler ist als ungültig markiert. Sein Fehlertext ist mit dem Feld verknüpft und wird zusammen mit ihm vorgelesen.
- Die Registerkarte meldet die Anzahl, etwa „Suche, 2 Fehler“.
- Die Schaltfläche meldet den laufenden Vorgang. Erneutes Drücken sendet keine weitere Anfrage.
- Mit Tab erreichen Sie die Felder der Registerkarte, „Speichern“ und „Abbrechen“. Mit ← und → wechseln Sie die Registerkarte.

## Umsetzung

- **„Speichern“ verfügbar lassen.** Bei einem Klick mit ungültigen Eingaben informiert die Übersicht und führt zum ersten Fehler.
- **Fehler am jeweiligen Feld zeigen.** Eine separate Benachrichtigung eignet sich für fehlgeschlagene Anfragen, die den Server nicht erreichen.
- **Gleichzeitige Änderungen sichtbar machen.** Nutzer können die andere Version ansehen oder ausdrücklich ihre eigene speichern.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Speichern und Fehler im Formular“, Release ui-1ed6b6c9a040.
Regeln:
1. „Speichern“ ist eine sf-button. Kein disabled für ungültige Eingaben. Während der Anfrage loading setzen.
2. Bei Erfolg SF.notify({status: 'success', title: 'Gespeichert'}); die Meldung verschwindet automatisch.
3. Serverfehler: invalid und error-message am Feld, tabs.items[].errors auf den Registerkarten. Ab zwei Fehlern sf-alert status="error" über dem Formular mit „Nicht gespeichert: N Fehler“ und action-text="Zum ersten Fehler" anzeigen. Die Aktion ruft tabs.goToError() auf. Die Übersicht erhält den Fokus. Ein Fehler fokussiert direkt das Feld.
4. Wenn Verbindung oder Berechtigung fehlen, SF.notify({status: 'error', duration: 0, action: {label: 'Erneut versuchen'}}). Eingaben stehen lassen. „Ungespeicherte Änderungen“ unter den Schaltflächen anzeigen.
5. Bei gleichzeitiger Änderung sf-alert status="warning" über dem Formular. Name und Zeit nennen. action-text="Andere Version ansehen", secondary-action-text="Meine Version speichern".
6. „Abbrechen“ mit appearance="ghost" scheme="on-surface" und Abstand 8 nach „Speichern“. -->
<div id="summary"></div>
<sf-tabs id="tabs" aria-label="Datensatzabschnitte" items='[{"id":"main","label":"Allgemein"},{"id":"seo","label":"Suche"}]'>
  <div slot="panel-0"><sf-input id="slug" name="slug" label="Seitenadresse" required></sf-input></div>
  <div slot="panel-1"><sf-input id="seo-desc" name="seo-desc" label="Beschreibung für die Suche" required></sf-input></div>
</sf-tabs>
<div class="flex flex-wrap gap-1/3 m-top-2">
  <sf-button id="save" text="Speichern"></sf-button>
  <sf-button appearance="ghost" scheme="on-surface" text="Abbrechen"></sf-button>
</div>
<script type="module">
  const save = document.querySelector('#save');
  const tabs = document.querySelector('#tabs');
  save.addEventListener('click', async () => {
    save.setAttribute('loading', '');
    try {
      const answer = await fetch('/api/news/1', {method: 'PUT', body: new FormData()});
      if (answer.ok) return SF.notify({status: 'success', title: 'Gespeichert'});
      const {errors} = await answer.json(); // [{field, tab, message}]
      errors.forEach(({field, message}) => {
        const input = document.querySelector('#' + field);
        input.setAttribute('invalid', '');
        input.setAttribute('error-message', message);
      });
      tabs.items = tabs.items.map((tab) => ({...tab, errors: errors.filter((e) => e.tab === tab.id).length || undefined}));
      if (errors.length > 1) {
        const alert = document.createElement('sf-alert');
        alert.setAttribute('status', 'error');
        alert.setAttribute('heading', `Nicht gespeichert: ${errors.length} Fehler`);
        alert.setAttribute('action-text', 'Zum ersten Fehler');
        alert.addEventListener('sf-alert-action', () => tabs.goToError());
        document.querySelector('#summary').replaceChildren(alert);
        const focusBox = () => {
          const box = alert.querySelector('.sf-alert'); // Der Komponentenrahmen wird erst beim Rendern verfügbar.
          if (!box) return requestAnimationFrame(focusBox);
          box.tabIndex = -1;
          box.focus();
        };
        focusBox();
      }
    } catch {
      SF.notify({status: 'error', title: 'Nicht gespeichert: keine Verbindung', text: 'Ihre Änderungen bleiben im Formular.', duration: 0});
    } finally {
      save.removeAttribute('loading');
    }
  });
</script>
```

## Einsatzorte

- Larena-Formulare für Meldungen, Produkte und Seiten.
- Datensatzkarte in SIMAI Pro.
- E-Mail-Entwürfe bearbeiten und versenden.

## Hinweise

Das Beispiel setzt das Formular aus Feldern, Registerkarten und einem Hinweis zusammen. Die Seite steuert die Fehlerübersicht, den Fokus und den Text „Ungespeicherte Änderungen“.

## Siehe auch

- [Die passende Meldung wählen](/de/recipes/notify/which-message/)
- [Datensatzkarte](/de/recipes/edit/record-card/)
- [Registerkarten](/de/smart/navigation/tabs/), [Textfeld](/de/smart/forms/inputs/), [Hinweis](/de/smart/feedback/alert/)
