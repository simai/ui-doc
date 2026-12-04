---
title: "Rahmen für den Adminbereich"
description: "Eine seitliche Bereichsnavigation und die Kopfzeile mit Seitenpfad zeigen den aktuellen Ort und die erreichbaren Bereiche. Auf dem Smartphone öffnet eine Menüschaltfläche die Navigation."
---

# Rahmen für den Adminbereich

Die seitliche Liste der Bereiche und die Breadcrumb-Navigation über der Überschrift zeigen, wo sich der Nutzer befindet und wohin er wechseln kann. Die gesamte Anwendung verwendet kompakte Dichte. Auf dem Smartphone öffnet die Menüschaltfläche ein Panel auf derselben Seite des Bildschirms.

## Beispiel

Wählen Sie im Larena-Shop einen Bereich aus der seitlichen Navigation. Er wird zum aktuellen Bereich und die Seitenüberschrift wechselt. „Katalog“ klappt die Unterbereiche auf. Wechseln Sie zur Smartphone-Breite. Die seitliche Navigation erscheint hinter der Menüschaltfläche.

:::example {id="recipes/admin-frame/overview" label="Shop-Administration" preview=sandbox log="sf-menu-navigate" log_console=true log_open=false}
:::

## Wann einsetzen?

| Situation | Empfehlung |
|:---|:---|
| Anwendung mit mehreren Bereichen, etwa Website-Administration, SIMAI Pro oder persönlicher Bereich | Dieses Rezept verwenden. |
| Website, Shop oder Dokumentation | Das Rezept „Website-Kopfzeile“ zeigt die Bereiche in einer Zeile in der Kopfzeile. |
| Gruppen und Einträge sollen in zwei Spalten nebeneinander stehen. | Unterstützt wird derzeit eine Spalte mit zwei Ebenen. |

## Zustände

Der Rahmen bleibt in jedem Zustand sichtbar und die Navigation bleibt bedienbar. Nur der Seiteninhalt wechselt.

:::example {id="recipes/admin-frame/states" label="Zustände des Anwendungsrahmens" preview=sandbox}
:::

## Auf dem Smartphone

Öffnen Sie das erste Beispiel in Smartphone-Breite. Die Menüschaltfläche nimmt den Platz der seitlichen Navigation ein und öffnet das Panel mit demselben Menü. Bei Auswahl eines Bereichs schließt sich das Panel. Die Breadcrumb-Navigation schrumpft auf eine Zeile mit „… › Übergeordneter Bereich“.

## Dichte

Im Adminbereich sind Menüzeilen und Schaltflächen 32 Pixel hoch, die Schriftgröße beträgt 14 Pixel. Die normale Dichte ist eine bewusste Produktentscheidung, etwa für den persönlichen Bereich einer Website. Die Menüspalte ist in beiden Dichten 16rem breit.

:::example {id="recipes/admin-frame/density" label="Normale und kompakte Dichte" preview=sandbox}
:::

## Texte

- Bereiche erhalten eindeutige Namen, etwa „Seiten“, „Bestellungen“ und „Sicherungen“.
- Benennen Sie Menügruppen nach ihrer Aufgabe, etwa „Website“ oder „Verwaltung“.
- Der Seitenpfad zeigt nur übergeordnete Einträge. Die Seitenüberschrift nennt bereits die aktuelle Seite.
- Die Hauptschaltfläche benennt die Aktion, etwa „Seite erstellen“.
- Eine Fehlermeldung benennt den Umfang: „Der Server antwortet nicht. Die übrigen Bereiche sind weiterhin verfügbar.“

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Seitliche Bereichsnavigation | [Menü](/de/smart/navigation/menu/) | `appearance="navigation"`. Gruppen als `{group: true, label, items}`, Symbole nur auf der ersten Ebene, aktueller Bereich per `current` und Suche per `search`. |
| Breite der Menüspalte | Seitengestaltung | `16rem` in beiden Dichten. Unter 60rem übernimmt ein Panel mit Menüschaltfläche. |
| Seitenpfad | [Breadcrumb-Navigation](/de/smart/navigation/breadcrumbs/) | `slot="path"`, `current="none"` für ausschließlich übergeordnete Einträge |
| Überschrift, Anzahl und Aktion | [Seitenüberschrift](/de/smart/composite/page-header/) | `heading`, `count`, Hauptaktion im Slot `actions` |
| Leere Ansicht und Fehler | [Leerer Zustand](/de/smart/feedback/empty-state/) | `kind="no-data"`, `kind="error"` |
| Menüschaltfläche und Panel | [Symbolschaltfläche](/de/smart/actions/icon-buttons/), [Seitenpanel](/de/smart/overlays/drawer/) | `aria-controls` verweist auf die Panel-ID. Dazu `placement="inline-start"` und `controlled` verwenden. |
| Dichte | `data-sf-density="compact"` | An der gesamten Anwendung |

## Barrierefreiheit

Bedienung per Tastatur:

1. Die ersten Tab-Stopps sind die Menüeinträge. Der Screenreader meldet, welcher Eintrag zur aktuellen Seite gehört.
2. Öffnen Sie „Katalog“ mit Eingabe oder Leertaste. Tab wechselt danach wie gewohnt zwischen den Links.
3. Danach folgen Seitenpfad, Seitenüberschrift, „Seite erstellen“ und Seiteninhalt.
4. Auf dem Smartphone meldet die Menüschaltfläche, ob das Panel geöffnet ist. Das Panel hält den Fokus. Esc schließt es und setzt den Fokus zurück auf die Menüschaltfläche.

| Element | Ansage des Screenreaders | Quelle |
|:---|:---|:---|
| Menü | Navigation „Adminbereiche“ | `label` am Menü |
| Anzahl neben „Bestellungen“ | „Bestellungen, 12“ | Feld `count` des Eintrags |
| Menüschaltfläche | „Bereiche, eingeklappt“ | `aria-label`, `aria-controls` |
| Seitenpanel | Dialog „shop.example“ | `heading` am Seitenpanel |

## Umsetzung

:::example {id="recipes/admin-frame/do-dont" label="Umsetzung" preview=sandbox}
:::

- **Den aktuellen Bereich mit Hintergrund und halbfetter Schrift markieren.** So ist auf einen Blick erkennbar, wo man sich befindet.
- **Den Anwendungsrahmen stabil halten.** Lade- und Fehlerzustände betreffen den Inhalt, während Menü und Kopfzeile sichtbar bleiben.
- **Das Panel an der Seite der Menüschaltfläche öffnen.** Die Navigation bleibt dort erreichbar, wo Nutzer sie erwarten.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Rahmen für den Adminbereich“, Release ui-1ed6b6c9a040.
Regeln:
1. Gesamte Anwendung — data-sf-density="compact".
2. Seitliche Spalte 16rem mit sf-menu appearance="navigation": Gruppen {group: true, label, items}, Symbole nur auf der ersten Ebene, maximal zwei Ebenen, current — für den aktuellen Bereich und bei vielen Bereichen — search.
3. Über der Überschrift sf-header-page — sf-breadcrumbs slot="path" current="none": nur übergeordnete Einträge. Anzahl der Datensätze — count, Hauptaktion — sf-button slot="actions".
4. Unter 60rem ersetzt ein Panel die Spalte: sf-button-icon icon="menu" aria-label="Bereiche" aria-controls="<id des Seitenpanels>" und sf-drawer placement="inline-start" controlled mit demselben Menü. Bei Auswahl eines Bereichs das Panel schließen.
5. Leere Ansicht und Fehler — sf-empty-state im Inhaltsbereich anzeigen. Menü und Kopfzeile bleiben sichtbar. Beim ersten Rendern — sf-skeleton in Höhe der Zeilen. -->
<div class="frame" data-sf-density="compact">
  <aside class="frame-side" aria-label="Adminbereiche">
    <sf-menu appearance="navigation" label="Adminbereiche" current="pages" items='[{"group":true,"label":"Website","items":[{"id":"pages","label":"Seiten","href":"/admin/pages","icon":"description"},{"id":"orders","label":"Bestellungen","href":"/admin/orders","icon":"shopping_bag","count":12}]}]'></sf-menu>
  </aside>
  <main>
    <sf-header-page heading="Seiten" count="148">
      <sf-breadcrumbs slot="path" current="none" items='[{"label":"Website","href":"/admin"}]'></sf-breadcrumbs>
      <sf-button slot="actions" icon-start="add" text="Seite erstellen"></sf-button>
    </sf-header-page>
  </main>
</div>
<sf-drawer id="nav-panel" placement="inline-start" controlled heading="shop.example">…</sf-drawer>
<style>
.frame { display: grid; grid-template-columns: 16rem minmax(0, 1fr); }
@media (max-width: 60rem) { .frame { grid-template-columns: minmax(0, 1fr); } .frame-side { display: none; } }
</style>
```

## Einsatzorte

| Produkt | Oberfläche |
|:---|:---|
| Larena-Adminbereich | Alle Bereiche der Website und des Shops |
| SIMAI Pro | Gesamte Anwendung |
| simai.io-Portal | Persönlicher Bereich (normale Dichte) |

## Hinweise

Auf dem Smartphone sitzt das Schließsymbol in der äußeren Ecke des Panels. Mit `appearance="navigation"` hebt das gruppierte Menü den aktuellen Bereich farblich hervor.

## Siehe auch

- [Menü](/de/smart/navigation/menu/) für Gruppen, Ebenen und Suche
- [Seitenüberschrift](/de/smart/composite/page-header/) für Pfad, Anzahl und Aktionen
- [Seitenpanel](/de/smart/overlays/drawer/) für das Panel auf dem Smartphone
