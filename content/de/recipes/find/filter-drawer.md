---
title: "Filter in einem Seitenpanel"
description: "Einen langen Bestand nach mehreren Kriterien filtern: „Filter“ öffnet ein Seitenpanel. Die Hauptaktion nennt die erwartete Trefferzahl. Aktive Filter stehen als Tags über der Liste."
---

# Filter in einem Seitenpanel

Wenn Nutzer mehrere Kriterien kombinieren, etwa Status, Versandart und Zuständigkeit, gehören die Filter in ein Seitenpanel. Die Liste bleibt daneben sichtbar. Die Hauptaktion zeigt vor dem Anwenden die Trefferzahl. Aktive Filter stehen als Tags über der Liste und lassen sich einzeln entfernen.

## Beispiel

Öffnen Sie „Filter“. Markieren Sie „Bezahlt“ und „Kurier“ oder geben Sie einen Höchstpreis ein. Die Hauptaktion berechnet die Anzahl der Bestellungen neu. „Anzeigen“ übernimmt die Filter und schließt das Panel. Mit den Tags über der Liste entfernen Sie Filter einzeln.

:::example {id="recipes/filter-drawer/overview" label="Bestellungen" preview=sandbox log="sf-tag-close sf-drawer-opened sf-drawer-closed" log_console=true log_open=false}
:::

## Wann einsetzen?

- Nutzer kombinieren mindestens drei Filterkriterien.
- Die Liste ist lang und die Filter ändern sich nicht ständig.

Ein Kriterium mit zwei bis fünf Werten passt als [Segmentierte Auswahl](/de/smart/actions/segmented/) über die Liste, wie in der [Datensatzliste](/de/recipes/find/resource-list/). Wenn Nutzer dieselbe Auswahl speichern und erneut öffnen wollen, eignet sich eine gespeicherte Ansicht in [Datenansicht](/de/sets/view/table/).

## Zustände

Aktive Filter sind auch bei geschlossenem Panel sichtbar. „Filter · 2“ und die einzeln entfernbaren Tags zeigen, welche Kriterien gelten. Gibt es keine Treffer, bietet der leere Zustand „Filter zurücksetzen“ an. Beim Aktualisieren der Liste zeigt die Hauptaktion die laufende Verarbeitung.

:::example {id="recipes/filter-drawer/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone steht die Filterschaltfläche als Symbol neben der Suche. Das Panel öffnet sich vom unteren Rand in voller Breite. Die aktiven Filter stehen unter der Suche. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/filter-drawer/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwenden Filter die kompakte Dichte. `data-sf-density="compact"` verkleinert Kontrollkästchen, Auswahl und Schaltflächen um eine Stufe.

:::example {id="recipes/filter-drawer/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Suche | [Textfeld](/de/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Schaltfläche „Filter“ | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="outline"`, `scheme="on-surface"`, `icon-start="filter_list"` und `data-drawer="toggle"`. `aria-controls` referenziert die `id` des Panels. |
| Seitenpanel | [Seitenpanel](/de/smart/overlays/drawer/) | `modal="false"` `placement="inline-end"` `size="1/2"`, `heading="Filter"` |
| Mehrere Werte für ein Kriterium | [Kontrollkästchen](/de/smart/forms/checkbox/) | In `fieldset` mit `legend` gruppieren. |
| Genau ein Wert für ein Kriterium | [Optionsfelder](/de/smart/forms/radio/) | In `fieldset` gruppieren, mit „Beliebig“ als erster Option. |
| Preisspanne | [Bereichsschieberegler](/de/smart/forms/range-slider/) | `field` und `label="Preis, €"` in `measure-narrow`. „Von“ und „Bis“ stehen unter dem Regler gleich breit nebeneinander, auch im bildschirmfüllenden Panel auf dem Smartphone. Die Einheit steht in der Beschriftung. Dazu `lower-label` und `upper-label`. |
| Panel-Aktionen | [Schaltfläche](/de/smart/actions/buttons/) | „N Bestellungen anzeigen“ verwendet den Standardstil. Die Anzahl wird bei jeder Änderung neu berechnet. „Zurücksetzen“ verwendet `appearance="ghost"` und `scheme="on-surface"`. |
| Aktive Filter | [Tag](/de/smart/content/tags/) | `kind="default"`, `closable` und `close-label` mit Filtername. Danach „Alle zurücksetzen“ mit `appearance="ghost"` und `size="1/2"`. |
| Keine Treffer | [Leerer Zustand](/de/smart/feedback/empty-state/) | Im Slot `empty` der Liste mit `kind="nothing-found"` und der Aktion „Filter zurücksetzen“ |

## Barrierefreiheit

- „Filter“ kündigt das Öffnen des Panels an (`aria-controls`). Der Name enthält die Anzahl aktiver Kriterien, etwa „Filter, 2 ausgewählt“.
- Das Panel ist ein Dialog mit „Filter“ als Überschrift. `Escape` schließt das Panel und setzt den Fokus auf die Schaltfläche zurück.
- Gruppen bestehen aus `fieldset` mit `legend`.
- Beide Reglergriffe und Eingabefelder heißen „Mindestpreis“ und „Höchstpreis“.
- Das Tag hat eine Schaltfläche mit einem Namen wie „Filter ‚Bezahlt‘ entfernen“. Nach dem Anwenden wird die Trefferzahl angekündigt.

## Umsetzung

:::example {id="recipes/filter-drawer/do-dont" label="Umsetzung"}
:::

- **Aktive Filter sichtbar halten.** Tags über der Liste erklären, warum weniger Einträge erscheinen.
- **Treffer vorher zählen.** „3 Bestellungen anzeigen“ nennt das Ergebnis. „Keine Bestellungen“ zeigt an, dass die Auswahl leer wäre.
- **Aktionen eindeutig gewichten.** „Anzeigen“ ist die Hauptaktion. „Zurücksetzen“ bleibt zurückhaltend.
- **Die Liste sichtbar halten.** Das nichtmodale Panel (`modal="false"`) lässt den Inhalt daneben sichtbar.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Filter in einem Seitenpanel“, Release ui-1ed6b6c9a040.
Regeln:
1. sf-drawer modal="false" placement="inline-end" size="1/2" heading="Filter" verwenden. Die Schaltfläche nutzt appearance="outline" scheme="on-surface" icon-start="filter_list" data-drawer="toggle" und aria-controls mit der ID des Panels.
2. Mehrfachauswahl über sf-checkbox in fieldset mit legend. Einfachauswahl über sf-radio in fieldset mit „Beliebig“ als erster Option.
3. Die Hauptaktion heißt „N Bestellungen anzeigen“. Bei jeder Änderung neu zählen und bei null „Keine Bestellungen“ anzeigen. „Zurücksetzen“ verwendet appearance="ghost" scheme="on-surface".
4. Aktive Filter stehen als sf-tag kind="default" closable mit close-label über der Liste. „Alle zurücksetzen“ folgt als sf-button appearance="ghost" scheme="on-surface" size="1/2". Ohne Filter entfällt die Tag-Zeile.
5. Keine Treffer: sf-empty-state slot="empty" kind="nothing-found" mit „Filter zurücksetzen“.
6. Das Panel kann die Inhalte verschieben. Felder beim Ereignis suchen und Listener auf document registrieren.
7. Preis: sf-slider-range field label="Preis, €" lower-label="Mindestpreis" upper-label="Höchstpreis" in class="measure-narrow". Die Felder stehen unter dem Regler, auch auf dem Smartphone. Die Einheit gehört in die Beschriftung. Ein veränderter Preisbereich ergibt etwa das Tag „Bis 50,00 €“. -->
<div data-sf-overlay-container data-sf-density="compact">
  <div class="flex flex-wrap gap-2 items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Nummer oder Kunde" aria-label="Bestellungen durchsuchen"></sf-input>
    <sf-button appearance="outline" scheme="on-surface" icon-start="filter_list" text="Filter" data-drawer="toggle" aria-controls="orders-filters"></sf-button>
  </div>
  <div class="flex flex-wrap gap-1 items-cross-center" role="group" aria-label="Aktive Filter">
    <sf-tag kind="default" closable text="Bezahlt" close-label="Filter „Bezahlt“"></sf-tag>
    <sf-button appearance="ghost" scheme="on-surface" size="1/2" text="Alle zurücksetzen"></sf-button>
  </div>
  <sf-list id="orders" label="Bestellungen">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Mit diesen Filtern gibt es keine Bestellungen."></sf-empty-state>
  </sf-list>
  <sf-drawer id="orders-filters" modal="false" placement="inline-end" size="1/2" heading="Filter">
    <form id="filters-form" class="flex flex-col gap-3">
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Status</legend>
        <sf-checkbox name="status" value="new" label="Neu"></sf-checkbox>
        <sf-checkbox name="status" value="paid" label="Bezahlt" checked></sf-checkbox>
      </fieldset>
      <fieldset class="border-0 p-0 m-0 flex flex-col gap-1">
        <legend class="p-0 m-bottom-1 weight-medium">Versand</legend>
        <sf-radio name="delivery" value="any" label="Beliebig" checked></sf-radio>
        <sf-radio name="delivery" value="courier" label="Kurier"></sf-radio>
      </fieldset>
      <div class="measure-narrow"><sf-slider-range label="Preis, €" min="0" max="200" step="5" value="0,200" field lower-label="Mindestpreis" upper-label="Höchstpreis" name="price"></sf-slider-range></div>
      <div class="flex flex-wrap gap-2">
        <sf-button id="filters-apply" text="3 Bestellungen anzeigen"></sf-button>
        <sf-button id="filters-clear" appearance="ghost" scheme="on-surface" text="Zurücksetzen"></sf-button>
      </div>
    </form>
  </sf-drawer>
</div>
```

## Siehe auch

- [Datensatzliste](/de/recipes/find/resource-list/) für einen Filter mit nur einem Kriterium
- [Leerer Bereich und erste Aktion](/de/recipes/progress/empty-state/)
