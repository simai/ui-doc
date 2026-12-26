---
title: "Slots und Reihenfolge"
description: "Slots legen fest, welche Kindknoten ein Layoutknoten aufnimmt und in welcher Reihenfolge sie erscheinen."
---

# Slots und Reihenfolge

Slots legen fest, an welchen Stellen eines Knotens untergeordnete Knoten eingefügt und in welcher Reihenfolge sie dargestellt werden. Dieses Kapitel beschreibt die Slot-Regeln und die Bereiche einer Seite.

## Was ist ein Slot?

**Slot** – ein benannter Platz innerhalb eines Knotens, an den untergeordnete Knoten hinzugefügt werden dürfen. Die Liste der Slots definiert den Typmanifest, nicht den Dokumentautor: Das Name eines Slots kann nicht anhand des HTML-Aufrufs abgeleitet werden.

Der folgende Beispiel zeigt Spalten mit zwei untergeordneten Absätzen:

```json
{
  "id": "grid",
  "type": "layout.columns",
  "props": {"columns": 2},
  "slots": {"columns": [
    {"id": "left", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Filter"}]}},
    {"id": "right", "type": "content.paragraph",
     "data": {"content": [{"type": "text", "value": "Warennachrichten"}]}}
  ]}
}
```

Für einen einfachen Container ist normalerweise `default` ausreichend; die Spalten `layout.columns` verwenden den Bereich `columns`. Ein Kind dieses Bereichs ist eine Spalte; mehrere Knoten in einer Spalte kombinieren `layout.section` (vgl. [Was liefern die integrierten Render-Engine](/de/guide/layouts/introduction/levels/#integrierte-typen)).

## Verfahrensablauf

**Die Reihenfolge der Elemente stimmt mit der Reihenfolge im Array der Slots überein.** Es gibt ein eigenes Sortierfeld nicht. Diese Reihenfolge wird auch in der DOM-Struktur, der Lesreihenfolge und der Tastaturnavigation verwendet.

## Regeln des Slots

Der Manifest beschreibt jeden Slot:

- `min` und `max` — wie viele Kinder sind erlaubt;
- `types` — welche Arten erlaubt sind (z. B. in `layout.regions` — nur `layout.region`);
- `categories` — welche Kategorien von Typen sind erlaubt: `layout`, `content`, `component`, `smart`.

Der Typ des Stilelements `leaf` (Blatt) besitzt keine Slots: Der Header und der Absatz enthalten keine eingebetteten Knoten. Der Typ des Stilelements `composite` (komplex) deklariert Slots.

Störungen liefern genaue Codes:

| Code | Ursache |
| :--- | :--- |
| `slot_unknown` | Slot ist im Manifest nicht enthalten |
| `slot_cardinality` | Falsche Anzahl an Kindern |
| `slot_required` | Pflichtslot ist nicht vorhanden |
| `slot_child_type_forbidden` | Unzulässiger Kindtyp |
| `slot_child_category_forbidden` | unzulässige Kindskategorie |
| `leaf_slots_forbidden` | Fächer im Blatt |

## Seitenbereiche

Wenn einer Seite mehrere festgelegte Bereiche – Header, Hauptinhalt, Seitenleiste, Footer – zugeordnet sind, werden diese durch die Typen `layout.regions` und `layout.region` beschrieben.

```json
{
  "id": "shell",
  "type": "layout.regions",
  "slots": {"regions": [
    {"id": "top", "type": "layout.region",
     "props": {"name": "header", "landmark": "banner", "sticky": true}, "slots": {"default": []}},
    {"id": "body", "type": "layout.region",
     "props": {"name": "main", "landmark": "main", "placement": "center"}, "slots": {"default": []}},
    {"id": "side", "type": "layout.region",
     "props": {"name": "aside", "landmark": "complementary", "placement": "end", "label": "Verknüpft"},
     "slots": {"default": []}},
    {"id": "bottom", "type": "layout.region",
     "props": {"name": "footer", "landmark": "contentinfo"}, "slots": {"default": []}}
  ]}
}
```

Das Wichtige an diesem Gerät:

- **Der Bereichsname wird vom Autor gewählt.** `header`, `main`, `aside` – übliche Werte, keine Framework-Dictionary. **Die Bedeutung legt `landmark` fest**: `banner` wird zu `<header>`, `navigation` – `<nav>`, `main` – `<main>`, `complementary` – `<aside>`, `contentinfo` – `<footer>`, `region` – `<section>`, `none` – `<div>`.
- **Positionierung – `placement`.** `start`, `center` und `end` stehen in einem ausreichend breiten Container nebeneinander; `block` nimmt die ganze Zeile ein. Die logischen Spalten werden von rechts nach links im Text dargestellt.
- **Ein Bereich kann den Inhalt einschränken:** `accepts` beschränkt die Kategorien, `min_items` und `max_items` – die Anzahl der Elemente.
- **Barrierefreiheit wird überprüft:** Der Dokument enthält nicht mehr als eine Hauptregion; Wiederholungen von Orientierungsmerkmalen desselben Typs müssen unterschiedliche Signatur haben; `banner`, `main` und `contentinfo` sind nur außerhalb von `layout.page` und außerhalb eines anderen Orientierungsmerkmals erlaubt; die Region mit `landmark: "region"` erfordert die Signatur `label`.

`SF.Composition.describeRegions()` gibt für jede Region den Abdruck ihres Untbaums zurück. Ein Produkt kann nur dann erneuert werden, was von der veränderten Region abhängt.

## Siehe auch

- [Eingebaute Typen](/de/guide/layouts/introduction/levels/#integrierte-typen) — eingebaute Typen und ihre Slots.
- [Einschubregeln](/de/guide/layouts/building/recipe-templates-and-variants/#regeln-für-einfügungen) – Regeln für die Einfügung an Stellen des Templates.
- [Wo man die Spezifikation](/de/guide/layouts/reference/specification/) – den Komplex Composition Regions – erhält.
