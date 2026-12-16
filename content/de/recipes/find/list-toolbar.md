---
title: "Werkzeugleiste über einer Liste"
description: "Suche, Filter, Spalten, gespeicherte Ansichten, Wechsel zwischen Tabelle und Liste und „Hinzufügen“ mit Menü stehen in einer gemeinsamen Werkzeugleiste."
---

# Werkzeugleiste über einer Liste

Über einer langen Datensatzliste steht eine Werkzeugleiste. Nutzer suchen nach Namen, filtern nach Kriterien, wählen Spalten, öffnen gespeicherte Ansichten, wechseln zwischen Tabelle und Liste oder erstellen einen Datensatz. Die häufige Aktion „Produkt hinzufügen“ ist direkt verfügbar. „Abschnitt hinzufügen“ und „Aus Datei laden“ stehen im Menü derselben Schaltfläche.

## Beispiel

Suchen Sie nach „Pu-Erh“, öffnen Sie den Filter oder die Spaltenauswahl oder wählen Sie unter „Alle Produkte“ eine gespeicherte Ansicht. Der Umschalter über dem Beispiel zeigt alternative Zustände von Werkzeugleiste und Tabelle.

:::example {id="recipes/list-toolbar/overview" label="Produkte" preview=sandbox log="sf-button-select sf-settings-change sf-settings-reset sf-view-table-apply" log_console=true log_open=false}
:::

Die Tabelle ist die [Datenansicht](/de/sets/view/table/) aus dem Pro-Paket. Ihre eigene Werkzeugleiste ist mit `toolbar="false"` deaktiviert. Die Seite setzt die Werkzeugleiste über der Tabelle zusammen.

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Die Datensätze passen nicht auf eine Seite und Nutzer suchen einzelne Einträge. | Suche und Filter verwenden. |
| Nutzer rufen dieselbe Auswahl wiederholt auf. | Gespeicherte Ansichten über ein Menü hinter Filter und Spaltenauswahl anbieten. |
| Nutzer erstellen zwei oder drei Datensatztypen, von denen einer häufig ist. | „Hinzufügen …“ mit zusätzlichem Menü verwenden. |
| Höchstens zwanzig Datensätze | Eine Suche genügt. |
| Produktweite Suche | Die Suche steht in der Kopfzeile. |
| Zeilen ausgewählt | Die Auswahlleiste ersetzt die Werkzeugleiste: [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/). |

## Zustände

:::example {id="recipes/list-toolbar/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone verwenden Sie eine Liste. Die Suche füllt eine Zeile. Filter, Spalten und „Hinzufügen“ erscheinen als Symbole und öffnen Panels vom unteren Rand. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/list-toolbar/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwenden Listen kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Feld, Schaltflächen und Abstände um eine Stufe.

:::example {id="recipes/list-toolbar/density" label="Dichte" preview=sandbox}
:::

## Texte

- **Suchhinweis**: Den Suchbereich nennen, etwa „Nach Name oder Artikelnummer suchen“.
- **Hauptaktion**: Den Datensatztyp nennen, etwa „Produkt hinzufügen“. Das Menü bietet „Abschnitt hinzufügen“ und „Aus Datei laden“ an.
- **Gespeicherte Ansicht**: Den vom Nutzer vergebenen Namen anzeigen, etwa „Meine Entwürfe“ oder „Nicht vorrätig“.
- **Keine Treffer**: Ergebnis und nächsten Schritt nennen, etwa „Keine Treffer. Entfernen Sie ein Filterkriterium.“

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Gefülltes Suchfeld | [Textfeld](/de/smart/forms/inputs/) | `appearance="filled"` `icon-start="search"` `input-type="search"`, `aria-label` |
| Filter mit Trefferzahl und „Zurücksetzen“ | [Einstellungen](/de/smart/navigation/settings/) | `look="panel"` und `apply="button"`. Die innere Schaltfläche öffnet den Filter. |
| Spalten auswählen, sortieren, anheften und suchen. Die Änderungen gelten sofort. | [Einstellungen](/de/smart/navigation/settings/) | `look="panel"` und `search` mit dem Menüpunkt `type: 'fields'` |
| Gespeicherte Ansichten nach Filter und Spalten | [Schaltfläche](/de/smart/actions/buttons/) | `menu`. Die aktive Ansicht steht in `text`. „Als Ansicht speichern …“ ist der letzte Menüpunkt. |
| Tabelle oder Liste | [Segmentierte Auswahl](/de/smart/actions/segmented/) | Ändert `layout` der Tabelle. Die Ansicht speichert die gewählte Darstellung. |
| „Produkt hinzufügen“ mit Menü | [Schaltfläche](/de/smart/actions/buttons/) | `split` und `menu` für seltene Aktionen |
| Tabelle | [Datenansicht](/de/sets/view/table/) | `toolbar="false"`, `quick-actions`, `row-actions-visible="hover"` |
| Abstände | Seite | Abstand 8 innerhalb einer Gruppe (`gap-1/3`), Abstand 16 zwischen Gruppen (`gap-1`) |

## Barrierefreiheit

- Das Suchfeld heißt „Produkte durchsuchen“. Der Screenreader meldet etwa „12 Produkte gefunden“.
- „Produkt hinzufügen“ mit Menü hat zwei Tab-Stopps, einen für die Aktion und einen für den Pfeil. Der Pfeil kündigt das Menü an.
- Die Darstellungsauswahl reagiert auf ← und →.
- Eine Schaltfläche öffnet das Panel. Esc schließt es und setzt den Fokus zurück auf die Schaltfläche.
- Die Tastaturreihenfolge führt über Suche, Filter, Spalten, gespeicherte Ansichten, Darstellung, „Hinzufügen“ und Menüpfeil zur Tabelle.

## Umsetzung

- **Eine Hauptaktion pro Werkzeugleiste.** Die übrigen Schaltflächen haben eine Umrandung. Seltene Erstellungsaktionen stehen im Menü der Hauptaktion.
- **Ansichten beim Namen nennen.** Die Schaltfläche zeigt den Namen der aktiven Ansicht.
- **Abstand 8 innerhalb einer Gruppe, 16 zwischen Gruppen.** Suche, Listeneinstellungen und Erstellen bilden drei Gruppen.

## Vorlage für KI-Agenten

```html
<!-- Rezept „Werkzeugleiste über einer Liste“ für SIMAI Framework, Release ui-1ed6b6c9a040.
Regeln:
1. Reihenfolge: Suche (sf-input appearance="filled" icon-start="search") → Filter (sf-settings look="panel" apply="button") → Spalten (sf-settings look="panel" search, type fields) → gespeicherte Ansichten (sf-button mit menu und dem Namen der aktiven Ansicht in text) → Darstellung (sf-segmented) → „Hinzufügen …“ (sf-button split + menu).
2. Schaltflächen einer Gruppe mit gap-1/3 (8) anordnen, Gruppen mit gap-1 (16). Die Aktion zum Erstellen steht am Ende der Zeile.
3. Bei aktiven Filtern „Filter · N“ und „Zurücksetzen“ anzeigen.
4. Die eigene Werkzeugleiste von Pro sf-view-table mit toolbar="false" deaktivieren. Die Seite setzt die Werkzeugleiste über der Tabelle zusammen.
5. Auf dem Smartphone die Listendarstellung verwenden. Filter, Spalten und „Hinzufügen“ sind Symbole. Panels öffnen sich vom unteren Rand. -->
<div class="flex flex-wrap items-cross-center gap-1">
  <div class="grow min-w-0 max-w-g6"><sf-input appearance="filled" icon-start="search" input-type="search" placeholder="Nach Name oder Artikelnummer suchen" aria-label="Produkte durchsuchen"></sf-input></div>
  <div class="flex flex-wrap gap-1/3">
    <sf-settings look="panel" apply="button" label="Filter"><sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filter"></sf-button></sf-settings>
    <sf-settings look="panel" search label="Spalten und Darstellung"><sf-button-icon icon="view_column" appearance="outline" scheme="on-surface" aria-label="Spalten und Darstellung"></sf-button-icon></sf-settings>
    <sf-button appearance="outline" scheme="on-surface" icon-end="arrow_drop_down" text="Alle Produkte"
      menu='[{"id":"all","text":"Alle Produkte"},{"id":"drafts","text":"Meine Entwürfe"},{"kind":"separator"},{"id":"save","text":"Als Ansicht speichern…"}]'></sf-button>
  </div>
  <div class="flex flex-wrap gap-1/3 m-inline-start-auto">
    <sf-segmented aria-label="Darstellung" value="table" items='[{"value":"table","label":"Tabelle"},{"value":"list","label":"Liste"}]'></sf-segmented>
    <sf-button text="Produkt hinzufügen" icon-start="add" split
      menu='[{"id":"section","text":"Abschnitt hinzufügen"},{"id":"import","text":"Aus Datei laden"}]'></sf-button>
  </div>
</div>
<sf-view-table toolbar="false" layout="table" quick-actions="edit,view,delete"></sf-view-table>
```

## Einsatzorte

- Datensatzlisten im Larena-Adminbereich, etwa Produkte, Meldungen und Seiten.
- Tabellen in SIMAI Pro.

## Hinweise

Das Zeilenmenü nutzt auch bei normaler Tabellendichte die kompakte Dichte. Die eigene Werkzeugleiste der Datenansicht hat ein anderes Layout für Suche und Einstellungen und bleibt in diesem Rezept deaktiviert.

## Siehe auch

- [Zeilenauswahl und Sammelaktionen](/de/recipes/remove/bulk-actions/)
- [Datensatzliste](/de/recipes/find/resource-list/), [Filter in einem Seitenpanel](/de/recipes/find/filter-drawer/)
- [Einstellungen](/de/smart/navigation/settings/), [Datenansicht](/de/sets/view/table/)
