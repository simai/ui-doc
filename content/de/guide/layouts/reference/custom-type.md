---
title: "Einen eigenen Typ definieren"
description: "Einen eigenen Knotentyp für eine wiederkehrende Struktur beschreiben, registrieren und prüfen."
---

# Einen eigenen Typ definieren

Legen Sie einen eigenen Typ an, wenn eine Struktur wiederholt vorkommt und keiner der vorhandenen Typen sie abdeckt. Gehen Sie wie folgt vor:

1. Beginnen Sie mit der Bedeutung des Elements: um welche Teile der Seite es sich handelt und warum es nicht aus den integrierten Typen zusammengesetzt werden kann.
2. Beschreiben Sie den Typ im Manifest: Daten, Einstellungen, Slots, Layoutvarianten, Renderer, Ressourcen.
3. Melden Sie den Renderer mit dem gleichen Namen an.
4. Fügen Sie einen korrekten und einen fehlerhaften Beispielfall hinzu, z. B. mit einem unbekannten Slot und einer gefährlichen Referenz, und stellen Sie sicher, dass der zweite abgelehnt wird.
5. Verbinden Sie den Beispiel in die Dokumentation aus der gleichen überprüften Datei.

Regeln:

- Allgemeiner Typ wird im Repository des Frameworks erstellt, Fachtyp im kontrollierten Erweiterung des Projekts;
- Es ist nicht erlaubt, einen Renderer sowie beliebigen Code innerhalb des Dokuments zu platzieren.

Vorlage, Generator und Prüfung dieser Art sind in der Block-Block-Toolbox ([Wie eigene Block erstellen](/de/sets/editor/blocks/)) zusammengefasst.

## Beispiel: Produktraster

Der Typ `project.product-grid` erlaubt den Slot `items`, den Preset `cards` und den Ressourc `project/product-grid`. Sein Manifest hat den Format `simai.composition.type-manifest` ([Manifest des Typs](/de/guide/layouts/reference/type-manifest/)). Ein Testbeispiel zeigt die Kartenreihenfolge, während ein negatives Beispiel zeigt, dass ein unbekannter Slot und eine gefährliche Referenz abgelehnt werden.

1. Beschreiben Sie `project.product-grid` im Manifest.
2. Melden Sie den Renderer mit dem gleichen Namen an.
3. Fügen Sie einen korrekten Kontrollbeispiel mit zwei Karten hinzu.
4. Fügen Sie ein Beispiel mit einem unbekannten Slot hinzu und stellen Sie sicher, dass die Prüfung diesen ablehnt.
5. Verbinden Sie das Beispiel mit der Dokumentation aus einer überprüften Datei.

## Typ registrieren

Der Typ wird gemeinsam mit dem Renderer im Registrierungs-Registry registriert. `SF.Composition.extendRegistry(manifests, renderers)` erstellt aus den integrierten Typen (`layout.page`, `layout.columns`, `content.paragraph` und anderen) sowie Ihren einen Registry-Registry. Der Schlüssel im `renderers` ist der Name aus dem `renderer.name` im Manifest.

```js
const registry = SF.Composition.extendRegistry(
  [productGridManifest],
  {
    'project.product-grid': ({node, slots}) =>
      `<div class="project-product-grid" data-sf-composition-id="${node.id}">${slots.items}</div>`,
  },
);

const {html, diagnostics} = await SF.Composition.render(compositionDocument, {registry});
```

Der Renderer erhält ein Objekt mit den Feldern:

- `node` — überprüfter Knoten;
- `slots` — fertige HTML-Slot-Elemente: Zeile für den Namen des Slots und Array in `slots.<Name>List`;
- `manifest` — Manifest der Art;
- `context` — Kontext `render()`;
- `resolvedBindings` — Ergebnisse von `resolveBinding` im Feld der `target` Bindung.

Der Renderer gibt eine HTML-Schnittstelle zurück. Die fertige HTML-Struktur der Slots ist bereits sicher, während die Daten und die Knotenkonfiguration des Renderers selbst geschützt werden: Das Framework fügt das Ergebnis einfach ein. Der Attribut `data-sf-composition-id` des Renderer-Typs fügt sich selbst hinzu, wenn der Knoten im Editor ausgewählt werden soll (im Beispiel `id` wurde ohne Escape eingefügt, da die Schema nur lateinische Buchstaben, Ziffern, `.`, `_`, `:` und `-` erlaubt; textuelle Knotendaten dürfen so nicht eingefügt werden). Dokumentfehler kommen an `diagnostics`, nicht als Ausnahme.

`SF.Composition.createRegistry(manifests, renderers)` nimmt die Liste als gesamten Register: darin gibt es keine integrierten Typen. Er eignet sich zum Test eines einzigen Typs. Die Liste der integrierten Typen ist als `SF.Composition.BUILTIN_TYPE_MANIFESTS` verfügbar.
