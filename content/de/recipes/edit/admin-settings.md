---
title: "Einstellungen im Adminbereich"
description: "Website-Einstellungen mit sf-form, fixierter Aktionsleiste, Herkunft der Werte, Bestätigung kritischer Änderungen und Veröffentlichung."
---

# Einstellungen im Adminbereich

Im Adminbereich von Larena oder Pro hat jeder Abschnitt der Website-Einstellungen eine eigene Seite. Das Menü listet die Abschnitte in der Spalte „Website“. Jede Seite enthält ein `sf-form` und eine Leiste mit „Speichern“ und „Abbrechen“ am unteren Rand. Das Formular zeigt die Herkunft der Werte und den laufenden Speichervorgang an. Nach dem Speichern meldet es etwa „Um 14:35 Uhr gespeichert“. Wenn Nutzer die Seite mit ungespeicherten Änderungen verlassen, fragt es nach.

## Beispiel

Ändern Sie die Zeitzone. Unter dem Feld erscheint „Einstellung für simai.ru · Für alle Websites: Moskau, UTC+3“ mit „Allgemeinen Wert wiederherstellen“. Die Sprache ist auf der übergeordneten Ebene gesperrt. Unter dem Feld steht der Grund. Aktivieren Sie den Wartungsmodus und klicken Sie auf „Speichern“. Die Rückfrage erklärt die Folgen. „Ansehen“ in der Leiste oben öffnet die Vorschau für Besucher. „Veröffentlichen“ schaltet die Änderung frei.

:::example {id="recipes/admin-settings/overview" label="Abschnitt „Allgemein“" preview=sandbox log="saved reset-field leave published" log_open=false}
:::

## Wann einsetzen?

- Die Einstellungen haben Ebenen. Eine Website übernimmt den Wert von „Alle Websites“, bis sie einen eigenen Wert erhält.
- Mehrere Änderungen werden gemeinsam gespeichert. Bei kritischen Änderungen braucht es davor eine Rückfrage.

Darstellungsoptionen wie Dichte und Spalten liegen im [Einstellungsmenü](/de/smart/navigation/settings/). Persönliche Einstellungen behandelt das Rezept [Profil](/de/recipes/edit/profile/).

## Herkunft der Werte

Ein Hinweis unter dem Feld erscheint in zwei Fällen:

- **Eigener Website-Wert**: „Einstellung für simai.ru · Für alle Websites: Moskau, UTC+3“. „Allgemeinen Wert wiederherstellen“ setzt den allgemeinen Wert und sendet `sf-form-reset-field`. Die Seite kann das Ereignis abbrechen.
- **Auf einer höheren Ebene gesperrt**: Das Feld ist schreibgeschützt. Darunter steht der Grund, etwa „Auf der Ebene ‚Alle Websites‘ gesperrt. Die Installation kann nur von einem Administrator geändert werden.“

Geerbte Werte ohne lokale Änderung brauchen keine Markierung. Über dem Formular steht einmal „Änderungen gelten für simai.ru“. Die Texte kommen aus `origin` am Formular. Am Feld beschreibt `origin` den Zustand: `{value}` bezeichnet den allgemeinen Wert und `{locked, reason}` eine Sperre mit Begründung.

## Speichern

- „Speichern“ steht in der am Formularende fixierten Leiste (`footer="sticky"`). Pro Seite gibt es eine Leiste.
- Die Seite behandelt `sf-form-submit` mit `preventDefault()` und setzt `busy`. „Speichern“ zeigt die laufende Verarbeitung, „Abbrechen“ wartet und die Felder bleiben schreibgeschützt. Das Ereignis enthält `value` und unter `inherited` die Schlüssel der geerbten Felder.
- Bei Erfolg meldet `saved()` bis zur nächsten Änderung „Um 14:35 Uhr gespeichert“ in der Statuszeile. Bei Feldfehlern verwenden Sie `setErrors({errors})`. Fehlt die Verbindung, setzen Sie `busy = false` und zeigen eine Benachrichtigung mit „Erneut versuchen“. Die Eingaben bleiben im Formular.
- Bei kritischen Änderungen, etwa dem Wartungsmodus oder dem Abschalten des Anmeldecodes, öffnen Sie vor dem Speichern `sf-modal size="question"` mit `sf-confirm status="danger"`. Nennen Sie die Folgen und bieten Sie „Speichern“ und „Abbrechen“ an.

## Veröffentlichung

Änderungen an der öffentlichen Website sehen zunächst nur Administratoren. Solange sie unveröffentlicht sind, zeigt die [Hinweisleiste](/de/smart/feedback/alert-bar/) oben eine Meldung mit „Ansehen“ und „Veröffentlichen“. „Ansehen“ öffnet einen Dialog mit [Änderungsbestätigung](/de/smart/actions/confirm-change/), der den bisherigen und den neuen Zustand zeigt.

## Seite ohne Speichern verlassen

Mit `guard` fragt das Formular „Ohne Speichern verlassen?“, wenn Nutzer bei ungespeicherten Änderungen einen Menü- oder Breadcrumb-Link wählen. „Nicht speichern“ ist die rote Aktion. Sie stellt den gespeicherten Stand wieder her und lässt die Navigation zu. Der Fokus liegt zunächst auf „Weiter bearbeiten“. Beim Schließen des Browser-Tabs fragt der Browser nach. Ein eigener Router verwendet dafür `confirmLeave()`.

## Schreibgeschützte Ansicht

Die Hinweisleiste zeigt „Schreibgeschützt: …“. Das Formular verwendet `readonly` und erklärt den Grund in `readonly-reason`. Die Werte erscheinen als Text, ohne „Bearbeiten“ und „Speichern“.

:::example {id="recipes/admin-settings/read-only" label="Schreibgeschützte Ansicht" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Rahmen für den Adminbereich | `sf-admin-shell` (SIMAI Admin-Paket) | `width="read"`. Die Einstellungsabschnitte stehen in der Spalte „Website“ von `sf-admin-menu`. |
| Titel und Pfad | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading` enthält den Abschnittsnamen. Der Pfad führt von der Website zu „Website-Einstellungen“. |
| Formular | [Formular](/de/smart/forms/form/) | `labels="start"`, `footer="sticky"`, `guard`. `origin` liefert die Texte, am Feld `origin: {value}` oder `{locked, reason}`. Für E-Mail-Adressen `propertyType: "email"` verwenden. |
| Kritische Änderung | [Modaldialog](/de/smart/overlays/modal/), [Bestätigung](/de/smart/actions/confirm/) | `size="question"`, `sf-confirm appearance="window" status="danger"` |
| Veröffentlichung | [Hinweisleiste](/de/smart/feedback/alert-bar/), [Änderungsbestätigung](/de/smart/actions/confirm-change/) | Eintrag mit `level: "info"`, `action` „Ansehen“ und `acknowledge` „Veröffentlichen“ |
| Verbindungsfehler | [Benachrichtigung](/de/smart/feedback/toast/) | `status="error"`, Aktion „Erneut versuchen“ |

## Barrierefreiheit

- Der Hinweis zur Herkunft trägt `role="status"`. So meldet der Screenreader den Text, wenn er nach einer Änderung erscheint.
- Beim Speichern trägt das Formular `aria-busy="true"` und „Speichern“ kündigt die laufende Verarbeitung an.
- Die Rückfrage „Ohne Speichern verlassen?“ fokussiert „Weiter bearbeiten“. Ein versehentliches Drücken der Eingabetaste verwirft keine Änderungen.
- Im schreibgeschützten Formular erklärt ein sichtbarer Text den Grund.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Einstellungen im Adminbereich“.
Regeln:
1. Pro Einstellungsabschnitt eine Seite: sf-admin-shell width="read", Abschnitte in der Spalte „Website“ von sf-admin-menu.
2. Ein sf-form pro Seite: labels="start" footer="sticky" guard. Texte für die Ebenen in origin {own, above}.
3. Für einen allgemeinen Feldwert origin {value: <allgemeiner Wert>} verwenden. Für eine Sperre origin {locked: true, reason}.
4. sf-form-submit mit preventDefault() behandeln. Bei kritischen Änderungen sf-modal size="question" mit sf-confirm status="danger" öffnen. Dann form.busy = true. Je nach Antwort form.saved(), form.setErrors({errors}) oder form.busy = false mit Benachrichtigung „Erneut versuchen“.
5. Unveröffentlichte Änderungen als Eintrag in sf-alert-bar anzeigen. action „Ansehen“ öffnet sf-confirm-change im Dialog, acknowledge „Veröffentlichen“ veröffentlicht.
6. Ohne Schreibrecht einen Hinweis und sf-form readonly readonly-reason="…" verwenden. -->
<sf-form labels="start" footer="sticky" guard label="Allgemein">
  <script type="application/json" data-sf-settings>
    {"origin": {"own": "Einstellung für simai.ru", "above": "Für alle Websites"},
     "fields": [
       {"key": "name", "label": "Name der Website", "propertyType": "string", "required": true},
       {"key": "from", "label": "Absenderadresse", "propertyType": "email", "required": true},
       {"key": "tz", "label": "Zeitzone", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "msk", "label": "Moskau, UTC+3"}, {"value": "ekb", "label": "Jekaterinburg, UTC+5"}],
        "origin": {"value": "msk"}},
       {"key": "lang", "label": "Website-Sprache", "propertyType": "choice", "template": "dropdown",
        "options": [{"value": "ru", "label": "Russisch"}, {"value": "en", "label": "Englisch"}],
        "origin": {"locked": true, "reason": "Auf der Ebene ‚Alle Websites‘ gesperrt."}}],
     "value": {"name": "SIMAI", "from": "noreply@simai.ru", "tz": "ekb", "lang": "ru"}}
  </script>
</sf-form>
```
