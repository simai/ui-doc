---
title: "Ebenen eines Layouts"
description: "Zuständigkeiten und Knotentypen für die verschiedenen Ebenen eines Layouts."
---

# Ebenen eines Layouts

Dieses Kapitel erklärt die Zuständigkeiten im Layout, die Bedeutung des Knotentyps und die eingebauten Typen des Frameworks.

## Drei Zuständigkeitsebenen

Das Layout wird von oben nach unten gelesen.

| Stufe | Für was ist es verantwortlich? | Das, was nicht getan wird |
| :--- | :--- | :--- |
| **Seite** | Grenze eines Dokuments, allgemeiner Container | fängt nicht in eine andere Seite ein |
| **Abschnitt** | Sinnvolle Seite: Einführung, Vorteile, Ausgabe, Kontakt | Lädt keine Daten und führt keine Aktionen aus. |
| **Komponente** | konkreter Element innerhalb einer Section: Knopf, Karte, Feld | verwaltet Nachbarn nicht |

Wie ein Level auszuwählen ist:

- Teil wird ausschließlich zum Positionieren von Nachbarn und gemeinsamen Themen benötigt – **Sektion**;
- Der Teil der Seite mit einem Thema wird auf verschiedenen Seiten wiederholt – speichern Sie ihn als **Block**, also als Vorlage Recipe ([Block](/de/guide/layouts/building/block/));
- Ein wiederholbarer Schnittstellen-Element – **Komponente** aus dem Katalog;
- Ein Element mit Verhalten und Zustand – **Smart-Komponente** ([Smart-Komponenten und zusammengesetzte Komponenten in der Layoutvorlage](/de/guide/layouts/building/smart-component/#deklarativer-vertrag)).

Es wird nicht empfohlen, jeden Absatz als separate Abschnitt zu kapseln: die zusätzliche Hierarchie macht den Dokument schwerer verständlich und bringt nichts Neues hinzufügen.

Zum Beispiel enthält die Seite des Katalogs eine Section, die einen Header und Spalten enthält: in einer Spalte die Filter, in der anderen die Produktkarten. Die „Filter-Zurücksetzen“-Schaltfläche bleibt ein Komponenten. Dokumentation dieses Rahmens:

:::code {src="../../../../../examples/guide/layout-inspector/assets/catalog.de.json" lang="json" title="Seite, Abschnitt und Spalten des Katalogs"}
:::

## Knotentyp

Jeder Knoten besitzt einen **Typ**. Der Typ ist ein Vertrag: welche Daten und Einstellungen übernimmt der Knoten, welche Slots hat er, wie wird er dargestellt und welche Ressourcen sind erforderlich. Der Vertrag ist im **Typ-Manifest** ([Typ-Manifest](/de/guide/layouts/reference/type-manifest/)) festgehalten, die Sammlung dieser Manifeste bildet den **Typ-Register**. Knoten mit unbekanntem Typ werden abgelehnt – der Framework kann ihn nicht erkennen.

Der Typname besteht aus dem Namespace und dem Namen: `layout.section`, `content.paragraph`, `smart.button`, `project.product-card`.

## Integrierte Typen

Das Framework liefert grundlegende Typen, auf denen eine Seite ohne einen eigenen Typ aufgebaut werden kann:

| Typ | Zweck | Darstellung |
| :--- | :--- | :--- |
| `layout.page` | Root des Dokuments, Slot `default` | `<main>` |
| `layout.section` | Sinnbezogene Sektion, Slot `default` | `<section>` |
| `layout.columns` | Säulen, Slot `columns`, Einstellung `columns` von 1 bis 12 | Spaltennetz |
| `layout.container` | Teil der Section in seiner Breite, Slot `default` | `<div>` mit Container |
| `layout.grid` | Blockgitter (so heißt es im Katalog): gleich große Zellen, Slot `default`, standardmäßig drei Spalten auf jedem Bildschirm, Abstand 5; ein Block, der nichts darstellt, erhält keine Zelle | `<div>` mit Gitter |
| `layout.spacer` | leeres Feld vertikal, Einstellung `size` von 1 bis 8 | leerer `<div>` |
| `layout.area` | Stelle, an der der Autor schreibt, innerhalb der Tastaturanordnung | `<div>` |
| `content.heading` | Überschriftebene 1–6 mit strukturiertem Text | `<h1>`–`<h6>` |
| `content.paragraph` | Absatz mit strukturiertem Text | `<p>` |
| `layout.regions`, `layout.region` | namensgebundene Seitenbereiche ([Seitenbereiche](/de/guide/layouts/building/slots/#seitenbereiche)) | Punkte `header`, `main`, `aside` und weitere |
| `layout.scope` | allgemeiner Parent für die Verbindung von Komponenten über Routen ([komplexer Komponente im Layout](/de/guide/layouts/building/composite-smart-component/)) | `<sf-composition-scope>` |
| `element.button`, `element.button-icon`, `element.badge`, `element.icon` | Knopf (mit `href` – Link im Stil einer Schaltfläche), Schaltflächen-Icon, Markierung, Icon | `<sf-button>`, `<sf-button-icon>`, `<sf-badge>`, `<sf-icon>` |
| `form.form`, `form.input`, `form.textarea`, `form.checkbox`, `form.switch`, `form.select`, `form.button-submit` | Form um ihre Felder (Einstellung `method`: `post` oder `get`) und deren Felder; ein Feld ohne Beschriftung nimmt den Namen des Feldes an (`name`, `phone`, `email`, `message`) oder „Feld“ auf der Sprache des Dokuments | `<form>`, `<sf-input>`, `<sf-input-textarea>`, `<sf-checkbox>`, `<sf-switch>`, `<sf-dropdown>`, `<sf-button>` Absenden der Formular |

Im Katalog des Editors haben zwei Blöcke nie denselben Namen, und die Suche nach dem Namen fügt genau diesen Block ein: `layout.grid` – „Blockgitter“, `form.select` – „Auswahlliste“, `form.textarea` – „Mehrzeiliges Feld“.

Variante `accent` der Section (`layout.section`) definiert den Hintergrund `accent` — `bg-primary color-on-primary`, und der Text innerhalb dieses Blocks übernimmt die Rolle `on-primary`.

Vollständige Liste mit zulässigen Werten – im Register der Typen (`distr/core/contracts/composition-types.v1.json` Lieferung `ui`).

Jeder eingebauter Knoten wird mit dem Attribut `data-sf-composition-id` ausgegeben, das dem Knoten-Identifikator entspricht. Aufgrund dieses Attributs findet der Editor den Knoten auf dem Arbeitsbereich ([Arbeitsbereich und Overlay](/de/guide/layouts/editor/overview/#leinwand-und-overlay)). Ein Smart-Komponente-Knoten wird mit dem Komponententag ohne dieses Attribut ausgegeben; der Renderer des eigenen Typs fügt das Attribut selbst hinzu, wenn der Knoten im Editor ausgewählt werden soll.

Eingabedaten und Einstellungen für integrierte Typen:

| Typ | Knotenfelder | Möglichkeiten `presentation` |
| :--- | :--- | :--- |
| `layout.page` | Slot `default` | — |
| `layout.section` | Slot `default` | Präsets `surface`, `contrast`; Modifikatoren `contained`, `spacious` |
| `layout.columns` | `props.columns` — ganze Zahl zwischen 1 und 12; Slot `columns` — zwischen 1 und 12 Kinder | Modifikatoren `equal`, `responsive` |
| `content.heading` | `data.level` — von 1 bis 6; `data.content` — strukturierten Text; `props.align`, `props.hidden` — jeweils für jeden Bildschirm spezifiziert | — |
| `content.paragraph` | `data.content` — strukturierten Text; `props.align`, `props.hidden` — jeweils für jede Ansicht ein | Modifikatoren `lead`, `muted` |

Die Slots `default` und `columns` nehmen Knoten der Kategorien `layout`, `content` und `smart` auf.

Was geben die integrierten Renderer aus:

- `layout.columns` (1.1.0) erzeugt mit den Hilfsklassen des SIMAI Framework das Raster `<div class="sf-composition-columns grid gap-4 grid-col-N" data-composition-columns="N">`. Jedes Kindelement des Slots `columns` erhält eine Hülle `<div class="sf-composition-column">` und bildet eine Spalte. `columns` und `gap` lassen sich je Breakpoint setzen. Aus `"columns": {"xs": 1, "md": 2}` entsteht `grid-col-1 md:grid-col-2`. Der feste Wert `"columns": 2` gilt auf allen Geräten, auch auf Smartphones. Sollen mehrere Knoten in derselben Spalte stehen, fassen Sie sie mit `layout.section` zusammen. Dieser Gruppenknoten liegt im Slot `columns`, die Knoten der Spalte in dessen Slot `default`. Ein eigener Abschnitt um jeden Absatz ist dafür nicht erforderlich. Die Anzahl der Kindelemente wird nicht mit `columns` verglichen. Bei `columns: 2` erzeugt ein drittes Kind ohne Fehlermeldung eine dritte Spalte.
- `presentation` wird nach dem Manifest-Typ überprüft. Presets und Modifier von Absätzen, Abschnitts- und Spaltenkomponenten im HTML werden nicht berücksichtigt. Absatz-Modifier geben folgende Hilfsmittel aus: `lead` – `text-large color-on-surface-variant`, `muted` – `color-on-surface-variant`.
- `content.heading` und `content.paragraph` geben `<h1>`–`<h6>` und `<p>` aus. Ohne Konfiguration besitzen sie keine Klassen; die Darstellung der Elemente wird standardmäßig durch Textstile bestimmt. `align` gibt `text-start`, `text-center` oder `text-end`, `hidden` – `hidden` oder `block` – aus, jeweils spezifiziert pro Bildschirm: `"align": {"xs": "center", "md": "start"}` liefert `text-center md:text-start` (Ausgabe von Markierungen und Links – siehe [Strukturierten Text](/de/guide/layouts/content-and-data/structured-text/)).
- `layout.section` (1.2.0) ohne Einstellungen gibt Abstände und den Seitencontainer aus: `<section class="p-y-8">` mit Teilen `frame` und `content` (vgl. [Abschnitt](/de/guide/layouts/building/section/)).
- `layout.page` gibt immer `<main>` aus. Wenn der Seite des Projekts bereits ein `<main>` vorhanden ist, wird die Abschnitt (`layout.section`) oder ein anderer Typ als Wurzel des Dokuments verwendet. Die Wurzel des Dokuments muss nicht notwendigerweise eine Seite sein.
- Für die Spalten `render()` wird der Ressource `assets` `composition/layout` zugewiesen. Eine Datei mit diesem Namen ist im Lieferumfang nicht enthalten: Diese Rolle übernimmt das CSS der Seite.

### Spalten auf schmalen Bildschirmen

Ab Version `layout.columns` 1.1.0 erzeugen die SIMAI Framework-Tools die Spaltenstruktur, und die eigenen CSS-Dateien werden nicht mehr benötigt. Die Zahl in `columns` gilt für alle Bildschirme. Um auf Smartphones die Spalten übereinander anzuordnen, legen Sie eine Zahl für jeden Bildschirm fest:

```text
"props": {"columns": {"xs": 1, "md": 3}, "gap": 4}
```

Steuerungspunkte – das sind dieselben wie bei den Werkzeugen (siehe [Bildschirmbreite: Steuerungspunkte](/de/guide/utilities/conditions/#bildschirmbreite-und-haltepunkte)), Schritt `gap` – aus der Skala des Raums (siehe [Intervallwerte](/de/guide/size-and-type/spacing-scale/)). Die Modifikatoren `equal` und `responsive` im HTML werden nicht berücksichtigt.
