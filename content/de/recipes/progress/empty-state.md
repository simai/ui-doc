---
title: "Leerzustand und erste Aktion"
description: "Was ein leerer Bereich bei fehlenden Einträgen, erfolgloser Suche oder einem Ladefehler erklärt und welche einzelne Aktion weiterhilft."
---

# Leerzustand und erste Aktion

Ein leerer Bereich erklärt, warum noch keine Einträge sichtbar sind. Bei der Ersteinrichtung bietet er einen nächsten Schritt an, etwa „Produkt hinzufügen“, „Website erstellen“ oder „Mitglied einladen“. Laufende Verarbeitung, keine Treffer, fehlende Verbindung, Ladefehler und fehlende Rechte brauchen jeweils eine passende Erklärung und Aktion.

## Beispiel

Wählen Sie „Produkt hinzufügen“. Das erste Produkt erscheint und die Seitenüberschrift erhält eine Anzahl und eine eigene Schaltfläche „Produkt hinzufügen“. „Neu starten“ zeigt wieder den leeren Bereich.

:::example {id="recipes/empty-state/overview" label="Erstes Produkt" preview=sandbox log_console=true log_open=false}
:::

## Wann einsetzen?

| Grund | `kind` | Aktion |
|:---|:---|:---|
| Noch keine Einträge | `no-data` | Einen ersten Eintrag erstellen |
| Erster Aufruf des Bereichs | `first-use` | Eine Erklärung und eine Aktion wie „Erste Website erstellen“ |
| Daten sind in Vorbereitung | `processing` | Beschreiben, was geschieht und wie lange es dauert |
| Filter oder Suche ohne Treffer | `nothing-found` | „Filter zurücksetzen“ oder „Alle anzeigen“ anbieten |
| Keine Verbindung | `offline` | Einen Prüfhinweis und „Erneut versuchen“ anbieten |
| Ladefehler | `error` | Die Komponente zeigt „Erneut versuchen“ selbst an |
| Fehlende Rechte | `no-access` | Bei Bedarf „Zugriff anfordern“ anbieten |

Im leeren Bereich ersetzt ein Rahmen mit Größe `2` die Liste. In Panel und Tabelle genügt `1/2`. In Auswahlliste und Suche steht der Hinweis in einer Zeile mit `layout="inline"`.

## Zustände

Beim ersten Aufruf genügen eine Erklärung und eine Aktion. Während der Verarbeitung nennt der Hinweis den Vorgang und die Wartezeit. Bei fehlenden Treffern hilft ein Vorschlag zur Suche. Bei fehlender Verbindung zeigt der Hinweis, was geprüft werden kann. Bei einem Ladefehler bietet die Meldung „Erneut versuchen“ an.

:::example {id="recipes/empty-state/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone steht der Leerzustand unter der Überschrift. Die Schaltfläche füllt die Breite aus. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/empty-state/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verkleinert `data-sf-density="compact"` Illustration, Text und Schaltfläche um eine Stufe.

:::example {id="recipes/empty-state/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Bereichsüberschrift | [Seitenüberschrift](/de/smart/composite/page-header/) | Solange Einträge fehlen, entfallen `count` und die Schaltfläche in `actions`. Die Aktion steht im Leerzustand |
| Leerer Bereich | [Leerzustand](/de/smart/feedback/empty-state/) | `kind="no-data"`, `size="2"`, `heading-level="2"` mit eigenem `heading` und `text` |
| Erste Aktion | [Schaltfläche](/de/smart/actions/buttons/) | Standarddarstellung im Slot `actions` |
| Position | Rahmen | `radius-surface border border-outline-variant` an der Stelle der späteren Liste |
| Erster Eintrag | [Liste](/de/smart/content/list/) | Ersetzt den Leerzustand. „Hinzufügen“ steht jetzt in der Seitenüberschrift |

## Barrierefreiheit

- Die Überschrift des Leerzustands ist eine Bereichsüberschrift. Setzen Sie `heading-level`, damit der Screenreader sie bei der Überschriftennavigation findet.
- Die Illustration dient der Gestaltung und bleibt vor dem Screenreader verborgen. Die Information steht in Überschrift und Text.
- Die Schaltfläche benennt das Ergebnis, etwa „Produkt hinzufügen“.
- Nach dem Erstellen des ersten Eintrags wechselt der Fokus dorthin.

## Umsetzung

:::example {id="recipes/empty-state/do-dont" label="Umsetzung"}
:::

- **Eine Hauptaktion anbieten.** Import und Hilfe können als Textlinks erscheinen oder ab dem ersten Eintrag verfügbar sein.
- **Den konkreten Grund nennen.** Wenn der Filter alle Produkte ausblendet, erklären Sie das und bieten Sie an, den Filter zurückzusetzen.
- **Die Hauptaktion einmal anzeigen.** Solange Einträge fehlen, gehört „Hinzufügen“ in den Leerzustand. Mit dem ersten Eintrag wandert die Aktion in die Seitenüberschrift.
- **Ladefehler als solchen anzeigen.** Setzen Sie `kind="error"` mit „Erneut versuchen“, wenn die Daten nicht geladen wurden.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Leerzustand und erste Aktion“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. kind nach Grund wählen: no-data für fehlende Einträge, first-use beim ersten Aufruf (eine Aktion „Erstellen …“), processing während der Datenverarbeitung (Vorgang und Wartezeit nennen), nothing-found nach Suche oder Filter, offline ohne Verbindung („Erneut versuchen“ und automatischer Wiederholungsversuch), error bei Ladefehler („Erneut versuchen“ kommt von der Komponente), no-access bei fehlendem Zugriff.
2. sf-empty-state size="2" heading-level="2" im Rahmen radius-surface border border-outline-variant an der Stelle der späteren Liste anzeigen, im Panel size="1/2" und im Dropdown layout="inline" setzen.
3. Eine Aktion in slot="actions": sf-button in Standarddarstellung für no-data oder „Filter zurücksetzen“ mit appearance="outline" scheme="on-surface" für nothing-found.
4. Solange keine Einträge vorhanden sind, count und sichtbare actions von sf-header-page weglassen. Nach dem ersten Eintrag „Hinzufügen“ in der Seitenüberschrift zeigen. sf-header-page liest seine Slots bei der Initialisierung. Wenn die Seite ohne Neuladen wechselt, die Schaltfläche von Anfang an in <div slot="actions" hidden> aufnehmen und bei Bedarf hidden entfernen. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Produkte">
      <sf-breadcrumbs slot="path" aria-label="Seitenpfad" items='[{"label":"Shop","href":"/shop/"},{"label":"Produkte"}]'></sf-breadcrumbs>
    </sf-header-page>
    <div class="flex flex-col items-cross-center p-y-4 radius-surface border border-outline-variant">
      <sf-empty-state kind="no-data" size="2" heading-level="2" heading="Noch keine Produkte" text="Fügen Sie das erste Produkt hinzu. Danach kann der Shop Bestellungen annehmen.">
        <sf-button slot="actions" icon-start="add" text="Produkt hinzufügen" href="/shop/products/new/"></sf-button>
      </sf-empty-state>
    </div>
  </div>
</div>
```

## Siehe auch

- [Datensatzliste](/de/recipes/find/resource-list/) bei erfolgloser Suche
- [Filter in einem Seitenpanel](/de/recipes/find/filter-drawer/) für leere Filterergebnisse
