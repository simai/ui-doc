---
title: "Abschnitt"
description: "`layout.section` gliedert die Seite in inhaltlich zusammengehörende Abschnitte."
---

# Abschnitt

`layout.section` fasst inhaltlich zusammengehörige Teile einer Seite zusammen, etwa Einleitung, Vorteile, Katalogergebnisse oder Kontaktinformationen. Legen Sie einen Abschnitt an, wenn eine Gruppe von Elementen ein eigenes Thema oder eine eigene Aufgabe hat. Das Beispiel zeigt einen Abschnitt mit Überschrift und ausgewählten Darstellungsvarianten.

```json
{
  "id": "intro",
  "type": "layout.section",
  "presentation": {"preset": "surface", "modifiers": ["contained"]},
  "slots": {"default": [
    {"id": "title", "type": "content.heading",
     "data": {"level": 1, "content": [{"type": "text", "value": "Über das Unternehmen"}]}}
  ]}
}
```

`presentation` akzeptiert ausschließlich Varianten, die im Manifest des Typs angegeben sind. Für die Section gelten die Presets `surface` und `contrast` sowie die Modifikatoren `contained` und `spacious`. Werte außerhalb der Liste werden bei der Prüfung abgelehnt. Der integrierte Renderer hinterlässt keine Spuren von `presentation` in der Struktur (siehe [Integrierte Typen](/de/guide/layouts/introduction/levels/#integrierte-typen)). Fremde CSS-Klassen werden im Dokument nicht übermittelt.

Die Abschnittssection ohne Parameter sieht fertig aus: Sie verfügt über Oben- und Untenabstände, wobei der Text nicht an der Kante des Blattes anliegt. Dazu generiert der Renderer für die Standardwerte Hilfsmittel des SIMAI Frameworks: die Breite `normal` und der Abstand `padding_y: 8`. Der obige Beispiel liefert eine entsprechende Struktur:

```html
<section class="p-y-8" data-sf-composition-id="intro">
  <div class="container m-inline-auto" data-sf-composition-part="frame">
    <div class="gap-y-3" data-sf-composition-part="content">
      <h1 data-sf-composition-id="title">Über das Unternehmen</h1>
    </div>
  </div>
</section>
```

- `frame` — Container der Seite mit Seitenfeldern an den Seitenrändern und zentral;
- `content` — Inhalt der Section. Die Blöcke stehen einander gegenüber: es ist eine Spalte `flex flex-col` mit Abstand `gap-y-3`, 24 px auf dem Computer und 16 px auf dem Smartphone. Falls `gap` angegeben ist, wird dieser verwendet, jeweils für jedes Display. Falls `columns` angegeben sind, wird der Inhalt zu einem Gitter, und der Abstand bestimmt das Gitter `gap`;
- Der Container innerhalb der Section fügt kein zweites Seitenfeld hinzu: Er erhält `container-flush`, weshalb der Text auf dem Smartphone die gleiche Breite wie die Section selbst hat.

Die Werte des Dokuments ersetzen die Standardwerte. Zum Beispiel gibt die Abschnitt mit `"props": {"width": "full", "padding_y": 4}` den Wert `<section class="p-y-4" data-sf-composition-id="intro">` ohne die Teile `frame` und `content` aus.

Die Section lädt keine Daten und führt keine Aktionen des Projekts aus; sie ordnet die untergeordneten Knoten sortiert. In dem Beispiel [Produktkatalog](/de/guide/layouts/examples/catalog/) Titel, Einführung und Spalten liegen in einer Section; sie können im JSON geändert und sofort das Ergebnis sehen.
