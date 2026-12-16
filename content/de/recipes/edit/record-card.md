---
title: "Datensatzkarte"
description: "Eine Seite für einen einzelnen Datensatz mit Rückweg zur Liste, Aktionen in der Kopfzeile, Paaren aus Bezeichnung und Wert sowie Änderungsverlauf."
---

# Datensatzkarte

Eine Zeile in einer Liste öffnet diese Seite mit allen Angaben zu einer Website, einer Bestellung oder einem Nutzer. Oben stehen der Rückweg zur Liste und die Aktionen. Darunter zeigt eine Karte Paare aus Bezeichnung und Wert sowie „Bearbeiten“. Der Verlauf zeigt, was mit dem Datensatz geschehen ist.

## Beispiel

„⋯“ in der Kopfzeile enthält die weiteren Aktionen. Die kritische Aktion steht ganz unten nach einer Trennlinie. Auf einem schmalen Bildschirm erscheint der Verlauf unter den Angaben.

:::example {id="recipes/record-card/overview" label="Website" preview=sandbox log="sf-menu-context-select" log_console=true log_open=false}
:::

## Wann einsetzen?

- Nutzer möchten einen einzelnen Datensatz ansehen und gelegentlich bearbeiten.
- Die Angaben sind kurz, etwa Adresse, Typ, Zeitraum, verantwortliche Person oder Betrag.

Wenn Nutzer einzelne Felder häufig direkt bearbeiten, verwenden Sie [Eigenschaften eines Datensatzes](/de/sets/view/properties/). Zwei bis vier Kennzahlen ohne Bezeichnungen in einer eigenen Spalte gehören in [einer Übersicht mit Kacheln](/de/recipes/notify/dashboard/).

## Zustände

Solange der Datensatz lädt, reserviert ein gleich hoher Platzhalter den Raum für den Abschnitt. Fehlende Angaben heißen „Nicht angegeben“. Bei einem Problem erhält die Detailzeile einen Status mit kurzer Erklärung. Wenn der Datensatz fehlt oder nicht zugänglich ist, erklärt der leere Zustand die nächsten Schritte.

:::example {id="recipes/record-card/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone stehen die Abschnitte in einer Spalte. Der Verlauf folgt auf die Angaben. Die Kopfzeile behält das Menü „⋯“. „Bearbeiten“ erscheint als Symbol am Abschnitt. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/record-card/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Im Adminbereich verwendet die Karte kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Detailzeilen und Schaltflächen um eine Stufe.

:::example {id="recipes/record-card/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Pfad und Titel | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading` enthält den Namen des Datensatzes. [Breadcrumb-Navigation](/de/smart/navigation/breadcrumbs/) im Slot `path` enthält am Ende den aktuellen Eintrag ohne Link. |
| Website öffnen | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"`, `href` |
| Weitere Aktionen | [Symbolschaltfläche](/de/smart/actions/icon-buttons/) und [Kontextmenü](/de/smart/navigation/context-menu/) | `icon="more_horiz"`, `aria-label` und `aria-haspopup="menu"`. Die kritische Aktion verwendet `danger: true` und steht zuletzt. |
| Abschnitt | [Karte](/de/components/content/card/) | `section.sf-card` mit Überschrift `h2` und „Bearbeiten“ mit `appearance="ghost"` und `scheme="on-surface"` |
| Details | [Detailliste](/de/smart/content/list-description/) | `empty-text="Nicht angegeben"`. Für Zustände nutzt die Zeile `status`, für Pfade `mono` und `copy`. |
| Verlauf | [Zeitachse](/de/smart/content/list-timeline/) | `size="1/2"`, neueste Ereignisse zuerst |

## Barrierefreiheit

- Jeder Abschnitt ist ein `section` mit `h2` als Überschrift. Damit lässt sich die Karte über die Überschriftennavigation lesen.
- Die Detailliste enthält Paare aus Bezeichnung und Wert, die der Screenreader zusammen ansagt. Der Status einer Zeile ist zusätzlich zur Farbe als Text verfügbar.
- „Weitere Website-Aktionen“ kündigt an, dass „⋯“ ein Menü öffnet. Die kritische Aktion steht zuletzt.
- Nach dem Kopieren eines Pfads meldet die Schaltfläche „Kopiert“.
- Reihenfolge per Tastatur: Seitenpfad, „Website öffnen“, „⋯“, „Bearbeiten“ und dann die Detailzeilen mit Aktionen.

## Umsetzung

:::example {id="recipes/record-card/do-dont" label="Umsetzung"}
:::

- **Fehlende Angaben benennen.** „Nicht angegeben“ erklärt den leeren Wert. Ein Strich könnte auch bedeuten, dass der Wert noch lädt.
- **Angaben als Text darstellen.** „Bearbeiten“ am Abschnitt öffnet die Eingabe. Schreibgeschützte Formularfelder würden wie ein Formular wirken, das sich nicht ausfüllen lässt.
- **Eine Detailliste für die Angaben verwenden.** Rahmen zwischen Tabellenzellen würden Bezeichnung und Wert trennen, obwohl beide zusammen gelesen werden.
- **Eine Schaltfläche für den Link, weitere Aktionen unter „⋯“.** Die Kopfzeile bietet den Wechsel zur Website und das Menü. „Löschen“ bleibt im Menü.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Datensatzkarte“, Release ui-1ed6b6c9a040.
Regeln:
1. Wurzelelement des Adminbereichs — data-sf-density="compact".
2. sf-header-page: heading — Name des Datensatzes; sf-breadcrumbs in slot="path", letzter Eintrag ohne href.
3. In slot="actions": zum Öffnen der Website — sf-button appearance="outline" scheme="on-surface" href; für weitere Aktionen — sf-button-icon icon="more_horiz" mit aria-label und aria-haspopup="menu", öffnet sf-menu-context popup; kritische Aktion — danger: true, zuletzt, nach separator.
4. Abschnitt — section.sf-card: h2 class="m-0 text-1 weight-medium" und sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Bearbeiten".
5. Details — sf-list-description empty-text="Nicht angegeben"; Zustand — status an der Zeile, Pfad und Schlüssel mit — mono und copy. Auf schreibgeschützte Formularfelder readonly und Tabellen mit Rahmen verzichten.
6. Verlauf — sf-list-timeline size="1/2" neben den Details (md:grid-col-3, Details md:col-span-2), auf schmalen Bildschirmen unter den Details. -->
<div data-sf-density="compact">
  <div class="flex flex-col gap-3">
    <sf-header-page heading="Shop „Nordwind“">
      <sf-breadcrumbs slot="path" aria-label="Seitenpfad" items='[{"label":"Websites","href":"/sites/"},{"label":"Shop „Nordwind“"}]'></sf-breadcrumbs>
      <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="open_in_new" text="Website öffnen" href="https://nord-wind.ru/"></sf-button>
      <sf-button-icon slot="actions" id="record-more" icon="more_horiz" appearance="outline" scheme="on-surface" aria-label="Weitere Website-Aktionen" aria-haspopup="menu"></sf-button-icon>
    </sf-header-page>
    <sf-menu-context id="record-menu" popup aria-label="Website-Aktionen"></sf-menu-context>
    <div class="grid grid-col-1 md:grid-col-3 gap-3 items-cross-start">
      <section class="sf-card md:col-span-2" aria-labelledby="record-facts">
        <div class="flex items-cross-center gap-2">
          <h2 id="record-facts" class="flex-1 m-0 text-1 weight-medium">Details</h2>
          <sf-button appearance="ghost" scheme="on-surface" icon-start="edit" text="Bearbeiten"></sf-button>
        </div>
        <sf-list-description empty-text="Nicht angegeben">
          <script type="application/json" data-sf-settings>{"items": [
            {"label": "Adresse", "value": "nord-wind.ru", "href": "https://nord-wind.ru/"},
            {"label": "Zertifikat", "value": "Gültig bis 14. Dezember", "status": "success"},
            {"label": "Website-Verzeichnis", "value": "/var/www/nord-wind/public", "mono": true, "copy": true},
            {"label": "Verantwortlich", "value": ""}
          ]}</script>
        </sf-list-description>
      </section>
      <section class="sf-card" aria-labelledby="record-history">
        <h2 id="record-history" class="m-0 text-1 weight-medium">Verlauf</h2>
        <sf-list-timeline size="1/2" label="Website-Verlauf">
          <script type="application/json" data-sf-settings>{"items": [
            {"id": "h1", "time": "2026-11-10T04:00:00+03:00", "status": "success", "title": "Sicherung erstellt"}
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
    {id: 'stop', text: 'Anhalten', icon: 'pause_circle'},
    {type: 'separator'},
    {id: 'delete', text: 'Website löschen', icon: 'delete', danger: true},
  ];
  anchor.addEventListener('click', () => menu.toggleFor({anchor}));
</script>
```

Jeder Abschnitt hat eine eigene Detailliste und eine eigene Spalte für die Bezeichnungen.

## Siehe auch

- [Datensatzliste](/de/recipes/find/resource-list/) zum Öffnen der Karte
- [Einstellungsformular](/de/recipes/edit/settings-form/) für den Schritt „Bearbeiten“
- [Löschen](/de/recipes/remove/delete/) für den Menüpunkt „Löschen“ unter „⋯“
