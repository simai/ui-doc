---
title: "Datensatzliste"
description: "Übersicht über Websites, Bestellungen oder Nutzer im Adminbereich. Oberhalb der Liste stehen Titel, Anzahl, Hauptaktion, Suche und Statusfilter. Ein Klick auf die Zeile öffnet den Datensatz."
---

# Datensatzliste

Eine der häufigsten Seiten im Adminbereich zeigt alle Datensätze eines Typs, etwa Websites, Bestellungen, Nutzer oder E-Mails. Über der Liste stehen Titel, Anzahl und eine Hauptaktion, darunter Suche und Filter. Ein Klick auf eine Zeile öffnet den Datensatz. Weitere Aktionen stehen im Zeilenmenü.

## Beispiel

Suchen Sie nach „Blog“ oder wählen Sie „Mit Problemen“. Eine Suche ohne Treffer zeigt den leeren Zustand mit „Alle anzeigen“. Ein Klick öffnet die Zeile. Jede Zeile hat ein Menü „⋯“.

:::example {id="recipes/resource-list/overview" label="Websites" preview=sandbox log="sf-list-open sf-list-apply change" log_console=true log_open=false}
:::

## Wann einsetzen?

- Es gibt mehr Datensätze desselben Typs, als auf eine Seite passen. Nutzer suchen einen bestimmten Datensatz, um ihn zu öffnen.
- Jeder Datensatz hat einen Namen und eine kurze zweite Zeile, etwa Domain und Typ, Autor und Datum oder Betrag und Kunde.

Für Vergleiche über mehrere Spalten mit Beträgen, Terminen oder Verantwortlichen verwenden Sie eine Tabelle in [Datenansicht](/de/sets/view/table/). Für drei bis fünf Datensätze ohne Suche genügt [Liste](/de/smart/content/list/) in einer Karte, ohne eigene Seitenüberschrift.

## Zustände

Eine Liste hat vier Zustände. Gibt es noch keine Datensätze, zeigt der leere Zustand eine Aktion „Erstellen“. Wenn eine Suche keine Treffer hat, zeigt er die Suchanfrage und „Alle anzeigen“. Beim Laden reservieren Zeilenplatzhalter den Raum. Schlägt das Laden fehl, zeigt die Meldung „Erneut versuchen“ an.

:::example {id="recipes/resource-list/states" label="Zustände" preview=sandbox}
:::

## Auf dem Smartphone

Auf dem Smartphone bleiben Anzahl und Erstellen-Symbol in der Kopfzeile. Die Suche belegt eine Zeile in voller Breite und der Filter steht darunter. Die Einträge bleiben gleich. Öffnen Sie das Beispiel im Vollbild und wählen Sie die Smartphone-Breite.

:::example {id="recipes/resource-list/phone" label="Smartphone" preview=sandbox}
:::

## Dichte

Der Adminbereich verwendet kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert Feld, Filter, Schaltflächen und Zeilen um eine Stufe.

:::example {id="recipes/resource-list/density" label="Dichte" preview=sandbox}
:::

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Titel, Pfad und Anzahl | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading` und `count`. Den Pfad liefert [Breadcrumb-Navigation](/de/smart/navigation/breadcrumbs/) im Slot `path`. |
| Hauptaktion | [Schaltfläche](/de/smart/actions/buttons/) | In Slot `actions` mit gefülltem Hintergrund in der Primärfarbe. Eine solche Hauptaktion pro Seite. |
| Zweitaktion | [Schaltfläche](/de/smart/actions/buttons/) | `appearance="outline"` `scheme="on-surface"` |
| Suche | [Textfeld](/de/smart/forms/inputs/) | `input-type="search"`, `icon-start="search"`, `aria-label` |
| Filter | [Segmentierte Auswahl](/de/smart/actions/segmented/) | Segmentierte Auswahl mit zwei oder drei kurzen Optionen und `count`. Sie sollen auf dem Smartphone in eine Zeile passen. |
| Zeilen | [Liste](/de/smart/content/list/) | Einträge per Skript mit `text`, `supporting` und `icon`. Nur problematische Einträge erhalten `badge`. Das Zeilenmenü nutzt `actions`. |
| Keine Treffer | [Leerer Zustand](/de/smart/feedback/empty-state/) | Im Slot `empty` der Liste mit `kind="nothing-found"` und einer Aktion „Alle anzeigen“ |

Der Adminbereich verwendet kompakte Dichte. `data-sf-density="compact"` am Wurzelelement verkleinert alle Teile um eine Stufe ([Dichte](/de/guide/size-and-type/density/)).

## Barrierefreiheit

- Das Suchfeld heißt „Websites durchsuchen“. Der Screenreader kündigt etwa „3 Websites gefunden“ an.
- „Alle / Mit Problemen“ ist eine segmentierte Auswahl. Mit ← und → wechseln Sie die Option.
- Jede Zeile ist ein Tab-Stopp mit `Tab`. `Enter` öffnet den Datensatz. „⋯“ ist eine eigene Schaltfläche mit dem Namen „Website-Aktionen“.
- Ein Problem-Abzeichen enthält Text, etwa „Zertifikat“ oder „Keine Sicherung“.
- Die Tastaturreihenfolge führt über Seitenpfad, „Exportieren“, „Website erstellen“, Suche und Filter zu den Zeilen.

## Umsetzung

:::example {id="recipes/resource-list/do-dont" label="Umsetzung"}
:::

- **Eine gefüllte Hauptaktion.** „Erstellen“ verwendet die Primärfarbe. „Exportieren“ und „Importieren“ haben eine Umrandung. Damit ist die Hauptaktion klar erkennbar.
- **Abzeichen für Probleme.** Ein Abzeichen steht etwa bei einer angehaltenen Website, einem ablaufenden Zertifikat oder einer fehlenden Sicherung. Grün auf jeder funktionierenden Zeile würde die Probleme weniger sichtbar machen.
- **Die Zeile öffnet den Datensatz.** Der Klick auf die Zeile genügt. Weitere Schritte, auch kritische, stehen im Menü „⋯“.

## Vorlage für KI-Agenten

Übernehmen Sie den ganzen Block. Er enthält das Markup und die Regeln für seine Umsetzung.

```html
<!-- SIMAI-Framework-Rezept „Datensatzliste“, Release ui-1ed6b6c9a040.
Regeln:
1. Wurzelelement des Adminbereichs — data-sf-density="compact".
2. sf-header-page: heading — Datensatztyp, count — Anzahl. Für den Pfad — sf-breadcrumbs in slot="path".
3. In slot="actions" eine gefüllte Hauptaktion in der Standarddarstellung, weitere Schaltflächen mit appearance="outline" scheme="on-surface".
4. Suche — sf-input input-type="search" icon-start="search" root-class="flex-1 min-w-0" mit aria-label; Filter — sf-segmented, zwei oder drei kurze Optionen mit count (auf dem Smartphone in einer Zeile).
5. Zeilen — sf-list: text — Name, supporting — eine Zeile mit Domain · Typ»; badge {text, tone} nur bei Problemen, in ein bis zwei Wörtern.
6. Klick auf die Zeile (sf-list-open) öffnet den Datensatz. Weitere Aktionen — list.actions.
7. Keine Treffer — sf-empty-state slot="empty" kind="nothing-found" mit einer Aktion, die alle Datensätze zurückbringt.
8. Zum Bestätigen des Löschens siehe das Rezept „Löschen». -->
<div class="flex flex-col gap-3" data-sf-density="compact">
  <sf-header-page heading="Websites" count="9">
    <sf-breadcrumbs slot="path" aria-label="Seitenpfad" items='[{"label":"Hosting","href":"/hosting/"},{"label":"Websites"}]'></sf-breadcrumbs>
    <sf-button slot="actions" appearance="outline" scheme="on-surface" icon-start="download" text="Exportieren"></sf-button>
    <sf-button slot="actions" icon-start="add" text="Website erstellen"></sf-button>
  </sf-header-page>
  <div class="flex flex-col md:flex-row gap-2 md:items-cross-center">
    <sf-input root-class="flex-1 min-w-0" input-type="search" icon-start="search" placeholder="Name oder Domain" aria-label="Websites durchsuchen"></sf-input>
    <sf-segmented aria-label="Websites filtern" value="all" items='[{"value":"all","label":"Alle","count":9},{"value":"problems","label":"Mit Problemen","count":4}]'></sf-segmented>
  </div>
  <sf-list id="sites" label="Websites">
    <sf-empty-state slot="empty" kind="nothing-found" size="1/2" text="Ändern Sie die Suchanfrage oder zeigen Sie alle Websites an."></sf-empty-state>
  </sf-list>
</div>
<script type="module">
  const list = document.querySelector('#sites');
  await customElements.whenDefined('sf-list');
  list.actions = [{id: 'visit', text: 'Website öffnen', icon: 'open_in_new'}];
  list.setItems({items: [
    {id: 's1', text: 'Shop „Nordwind“', supporting: 'nord-wind.ru · Shop', icon: 'storefront'},
    {id: 's3', text: 'Reiseblog', supporting: 'travel-notes.ru · Blog', icon: 'article', badge: {text: 'Zertifikat', tone: 'warning'}},
  ], options: {hasMore: false}});
  list.addEventListener('sf-list-open', (event) => { location.href = `/sites/${event.detail.id}/`; });
</script>
```

## Siehe auch

- [Datensatzkarte](/de/recipes/edit/record-card/) für die Seite, die sich beim Öffnen der Zeile zeigt
- [Leere Liste](/de/recipes/progress/empty-state/) für die erste Ansicht ohne Datensätze
- [Filter in einem Seitenpanel](/de/recipes/find/filter-drawer/) für Filter mit mehreren Kriterien
- [Löschen](/de/recipes/remove/delete/)
