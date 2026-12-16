---
title: "Dialog mit Formular"
description: "Ein kurzes Formular mit zwei oder drei Feldern. Eingaben werden im Dialog gespeichert, Fehler erscheinen am Feld und beim Schließen mit Änderungen fragt der Dialog nach."
---

# Dialog mit Formular

Füllen Sie zwei oder drei Felder direkt über der Liste aus und speichern Sie im Dialog. Fehler stehen an den betroffenen Feldern. Beim Speichern wartet der Dialog auf den Server. Wenn Sie versehentlich Esc drücken, fragt der Dialog nach, bevor er Ihre Eingaben verwirft.

## Beispiel

Klicken Sie auf „Neue Seite“ und sofort auf „Seite erstellen“. Am Feld „Name“ erscheint ein Fehler und der Fokus springt dorthin. Geben Sie in „Adresse“ ein Leerzeichen ein. Bei zwei Fehlern erscheint oberhalb der Felder eine Fehlerübersicht mit Links. Geben Sie Text ein und drücken Sie Esc. Der Dialog fragt, ob Sie ohne Speichern schließen möchten. Schalten Sie „Serverfehler simulieren“ ein, um das Verhalten bei einem Speicherfehler zu testen.

:::example {id="recipes/dialog-form/overview" label="Neue Seite" preview=sandbox log="sf-modal-open sf-modal-close sf-modal-closed" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Einen Datensatz mit einem bis fünf Feldern direkt über der Liste anlegen oder umbenennen | Dieses Rezept verwenden. |
| Das Formular hat mehr als fünf Felder, Registerkarten oder Abschnitte. | Eine eigene Formularseite wie in [Einstellungsformular](/de/recipes/edit/settings-form/) oder ein [Seitenpanel](/de/smart/overlays/drawer/) |
| Eine Ja-Nein-Frage ohne Eingabefelder | Fragedialog oder [Bestätigung](/de/smart/actions/confirm/) |
| Einen einzelnen Wert in einer Listenzeile ändern | Innerhalb der [Liste](/de/smart/content/list/) bearbeiten. Dafür ist kein Dialog nötig. |

## Zustände

Die Beispiele stehen untereinander, damit Sie alle Zustände gleichzeitig sehen. In der Anwendung erscheinen sie im selben Dialog über der Seite.

:::example {id="recipes/dialog-form/states" label="Dialogzustände" preview=sandbox}
:::

Verwenden Sie im Dialog höchstens fünf Felder. Bei mehr Feldern eignet sich eine eigene Seite.

## Auf dem Smartphone

Öffnen Sie das Beispiel in Smartphone-Breite. Die Aktionen im Fußbereich teilen sich die Breite, die Hauptaktion steht zuerst. Ein Dialog mit einem Feld erscheint über der Seite. Ein Dialog mit vier Feldern nutzt den ganzen Bildschirm.

:::example {id="recipes/dialog-form/phone" label="Dialoge auf dem Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwendet der Dialog die kompakte Dichte. Er ist eine Stufe schmaler, Felder und Schaltflächen sind niedriger und die Fußaktionen rücken näher zusammen. Die Dichte wird einmal für die gesamte Anwendung festgelegt.

:::example {id="recipes/dialog-form/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Texte

- Die Dialogüberschrift nennt die Aktion und den Eintrag, etwa „Neue Seite“ oder „Abschnitt umbenennen“.
- Die Hauptaktion wiederholt das Vorhaben, etwa „Seite erstellen“ oder „Speichern“.
- Ein Fehlertext empfiehlt den nächsten Schritt, etwa „Geben Sie einen Seitennamen ein“ oder „Verwenden Sie nur lateinische Buchstaben, Ziffern und Bindestriche“.
- Die Fehlerübersicht nennt die Anzahl, etwa „Korrigieren Sie 2 Felder“. Die Links führen zu den Feldern.
- Wenn der Server nicht antwortet, erklärt die Meldung, dass die Eingaben erhalten bleiben: „Der Server antwortet nicht. Ihre Eingaben bleiben erhalten. Klicken Sie erneut auf ‚Seite erstellen‘.“
- Beim Schließen fragt der Dialog „Ohne Speichern schließen?“ und bietet „Nicht speichern“ und „Weiter bearbeiten“ an.
- Die Rückfrage beim Schließen schützt die Eingaben. Ein zusätzlicher Hinweis auf ungespeicherte Änderungen im Formular ist überflüssig.

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Dialog | [Dialog](/de/smart/overlays/modal/) | `heading` nennt die Aktion. `initial-focus="first"` legt den Fokus fest. `close-on-overlay="false"` verhindert das Schließen durch einen Klick auf den abgedunkelten Hintergrund. |
| Fehlerübersicht | [Hinweis](/de/smart/feedback/alert/) | `status="error"` mit Links zu den Feldern. Ab zwei Fehlern erhält das umgebende Element mit `tabindex="-1"` den Fokus. |
| Felder | [Textfeld](/de/smart/forms/inputs/), [Auswahlliste](/de/smart/navigation/dropdown/), [Kontrollkästchen](/de/smart/forms/checkbox/) | Beschriftung über dem Feld, einspaltige Anordnung, bei Pflichtfeldern `required` und `error-message` |
| Dialogaktionen | [Schaltfläche](/de/smart/actions/buttons/) | Hauptaktion zuerst mit `native-type="submit"` und `form`. „Abbrechen“ zuletzt mit `appearance="ghost"` und `scheme="on-surface"`. Abstand `gap-1/3`. |
| Speichern | [Schaltfläche](/de/smart/actions/buttons/) | Hauptaktion mit `loading`, Felder mit `readonly`. „Abbrechen“ bleibt vorübergehend deaktiviert, der Dialog bleibt offen. |
| Ohne Speichern schließen? | [Dialog](/de/smart/overlays/modal/) | Zweiter Dialog mit `size="question"`. Bei `sf-modal-close` und ungespeicherten Änderungen `preventDefault()` ausführen und nachfragen. „Nicht speichern“ steht mit `status="danger"` zuerst. Der Fokus liegt auf der zurückhaltenden Aktion „Weiter bearbeiten“. |

## Barrierefreiheit

Bedienung per Tastatur:

1. Wechseln Sie mit Tab zu „Neue Seite“ und drücken Sie Eingabe. Der Dialog öffnet sich und der Fokus liegt auf „Name“. Er bleibt im Dialog.
2. Mit Tab erreichen Sie nacheinander die Felder, „Seite erstellen“, „Abbrechen“ und das Schließsymbol.
3. Eingabe in einem einzeiligen Feld sendet das Formular ab. Bei einem Fehler erhält das betroffene Feld den Fokus, ab zwei Fehlern die Übersicht. Ihre Links führen zu den Feldern.
4. Esc schließt den Dialog, solange sich nichts geändert hat. Bei Änderungen öffnet sich die Rückfrage mit Fokus auf „Weiter bearbeiten“. Nach dem Schließen kehrt der Fokus zur Schaltfläche zurück, die den Dialog geöffnet hat.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Dialog | Dialog „Neue Seite“ | `heading` |
| Schließsymbol | „Schließen“ | Dialog, in der Sprache der Seite |
| Feld mit Fehler | „Name, erforderlich, ungültiger Wert. Geben Sie einen Seitennamen ein.“ | `required`, `invalid`, `error-message` |
| Speichern | „Seite erstellen, wird verarbeitet“ | `loading` |
| Ergebnis | „Seite ‚Pumpen für den Garten‘ erstellt“ | Zeile mit `role="status"` auf der Seite |

## Umsetzung

:::example {id="recipes/dialog-form/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Die Hauptaktion bleibt aktiv.** Bei Fehlern zeigt sie den nächsten Schritt und setzt den Fokus in das betroffene Feld. Eine deaktivierte Schaltfläche gibt keinen Hinweis darauf, was fehlt.
- **Formulardialoge bleiben bei einem Klick auf den Hintergrund offen.** Ein versehentlicher Klick außerhalb des Dialogs lässt die Eingaben stehen.
- **Der Fehler steht direkt am Feld.** Ab zwei Fehlern ergänzt eine verlinkte Übersicht oberhalb der Felder die Hinweise.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Dialog mit Formular“, Release ui-1ed6b6c9a040.
Regeln:
1. Dialog — sf-modal mit heading für die Aktion, initial-focus="first", close-on-overlay="false". Höchstens fünf Felder in einer Spalte, mit Beschriftung über jedem Feld.
2. Formular — <form slot="content" novalidate>; Hauptaktion im Fußbereich — sf-button native-type="submit" form="<Formular-ID>"; Enter sendet auch aus einem einzeiligen Feld ab.
3. Im Fußbereich die Hauptaktion zuerst, „Abbrechen“ zuletzt (appearance="ghost" scheme="on-surface"), Abstand gap-1/3. Eine separate Aktion für den Datensatz („Produkt löschen“) an den gegenüberliegenden Rand setzen.
4. Fehler: invalid und error-message am Feld. Bei einem Fehler Fokus auf das Feld, ab zwei Fehlern — sf-alert status="error" mit Links oberhalb der Felder anzeigen und den Fokus auf den Container setzen tabindex="-1". Die Hauptaktion bleibt aktiv.
5. Speichern: loading an der Hauptaktion, an den Feldern readonly, „Abbrechen“ disabled, sf-modal-close während der Serveranfrage abbrechen. Bei einem Serverfehler — sf-alert status="error" im Dialog anzeigen. Eingaben beibehalten.
6. Ungespeicherte Änderungen beim Schließen: unsaved am Dialog. Bei sf-modal-close mit ungespeicherten Änderungen — preventDefault() aufrufen und einen zweiten Dialog öffnen size="question": „Nicht speichern“ status="danger" zuerst, „Weiter bearbeiten“ als zurückhaltende Aktion mit Fokus (data-sf-safe, initial-focus="safe").
7. Einen zusätzlichen Hinweis auf ungespeicherte Änderungen im Formular weglassen. -->
<sf-modal id="new-page" heading="Neue Seite" initial-focus="first" close-on-overlay="false">
  <form slot="content" id="new-page-form" class="flex flex-col gap-1" novalidate>
    <sf-input name="title" label="Name" required error-message="Geben Sie einen Seitennamen ein"></sf-input>
    <sf-input name="slug" label="Adresse" hint="Beispiel: shop.example/catalog/seitenname"></sf-input>
    <sf-dropdown name="parent" label="Abschnitt" options='[{"text":"Katalog","value":"catalog","selected":true}]'></sf-dropdown>
    <sf-checkbox name="menu" value="1" label="Im Website-Menü anzeigen"></sf-checkbox>
  </form>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Seite erstellen" native-type="submit" form="new-page-form"></sf-button>
    <sf-button text="Abbrechen" appearance="ghost" scheme="on-surface"></sf-button>
  </div>
</sf-modal>
<sf-modal id="new-page-question" heading="Ohne Speichern schließen?" size="question" initial-focus="safe">
  <p slot="content" class="m-0">Name und Adresse der neuen Seite gehen verloren.</p>
  <div slot="footer" class="flex flex-wrap items-cross-center gap-1/3 w-full">
    <sf-button text="Nicht speichern" status="danger"></sf-button>
    <sf-button text="Weiter bearbeiten" appearance="ghost" scheme="on-surface" data-sf-safe></sf-button>
  </div>
</sf-modal>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Neue Seite, neuer Katalogabschnitt, Umbenennen |
| SIMAI Pro | Neuer Ordner, Datensatzeigenschaften |
| simai.io-Portal | Neue Website, Einladung zu einem Projekt |

## Hinweise

Die Seite setzt das Formular aus den Feldern zusammen und steuert sowohl die Rückfrage beim Schließen als auch das Layout auf dem Smartphone.

## Siehe auch

- [Dialog](/de/smart/overlays/modal/) mit allen Dialogeinstellungen
- [Einstellungsformular](/de/recipes/edit/settings-form/) für Formulare mit mehr als fünf Feldern
- [Löschen](/de/recipes/remove/delete/) mit Bestätigung einer kritischen Aktion
