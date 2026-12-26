---
title: "Bedienfelder und Eigenschaftsfelder"
description: "Eigenschaften eines ausgewählten Knotens in Bedienfeldern anzeigen und bearbeiten."
---

# Bedienfelder und Eigenschaftsfelder

Hier erfahren Sie, wie die angedockten Seitenpanels und die Eigenschaftsfelder des ausgewählten Knotens im Editor funktionieren.

## Seitenleisten

Die Bibliothek von Blöcken und Eigenschaften des ausgewählten Knotens ist bequem in Panels zu halten, die den Canvas nicht verdecken. Dazu besitzt `<sf-drawer>` den Modus `docked`: das Panel wird zu einem Bereich der Seite ohne Dunkelung und ohne Fokus-Haltung, und der Container mit dem Attribut `data-sf-drawer-dock-host` erhält Abstand in der Breite der geöffneten Panels.

```html
<div class="editor-page" data-sf-drawer-dock-host>
  <sf-editor-overlay for="canvas" accepts="blocks"></sf-editor-overlay>
  <div id="canvas"></div>
</div>
<sf-drawer id="blocks" docked open placement="inline-start" title="Blöcke">
  <sf-sortable group="blocks" mode="copy" label="Bibliothek von Blöcken">…</sf-sortable>
</sf-drawer>
<sf-drawer id="properties" docked open placement="inline-end" title="Eigenschaften">…</sf-drawer>
```

Verhalten von Panels:

- Die linken und rechten Seiten werden gleichzeitig geöffnet; Abstände werden für jede Seite separat berechnet.
- Auf einer engen Anzeige schrinks die Seite nicht, und die Leiste überdeckt sie;
- Escape, bereits vom inline-Editor oder per Ziehen verarbeitet, schließt die Leiste nicht;
- Die Höhe des Headers des Editors gegenüber den Panels wird von der Variablen `--sf-drawer-dock-block-start` bestimmt.

Festgehaltene Panels eignen sich für Arbeitsplätze, an denen der Benutzer langfristig zwischen Leinwand und Einstellungen wechselt. Für kurze Bestätigungen oder Einstellungen, nach denen zurückspringen muss, verwenden Sie ein Modalsfenster `<sf-modal>` oder ein normales modales Drawer. Hilfesystem: [Seitenseitenleiste](/de/smart/overlays/drawer/).

## Eigenschaftsfelder des Knoten

Die Eigenschaftsleiste wird nicht manuell für jeden Typ erstellt. Einem Typ kann ein **Editor-Manifest** (`simai.composition.editor-manifest`) zugeordnet sein – eine Beschreibung der Felder, die der Benutzer ändern kann: wohin das Feld schreibt (`props`, `data` oder `presentation`), dessen Art, Grenzen, Optionen, Standardwert und Signatur-Schlüssel.

Die Feldtypen sind festgelegt: `choice` (Auswahl aus Liste), `integer` (Ganzahl), `text` (Text) und `toggle` (Schalter). Zum Beispiel besitzt die Abschnitts-Section ein Feld zur Auswahl eines Presets `surface` oder `contrast`, die Spalten haben die Anzahl der Spalten von 1 bis 12, der Header besitzt eine Stufe von 1 bis 6.

Das Manifest des Editors ändert neither Recipe noch Document. Die Rechtehinweise darin bestehen ausschließlich aus Namen für Suchvorgänge im Produktregister: Das Framework erlaubt und verbietet damit nichts. Übersetzung, Rechte, Entwürfe, Speicherung und Publikation erfolgen im Produkt. Für die Darstellung von Feldern ohne Skripte gibt es einen serverseitigen Ersatzansatz (`renderFieldFallback`) sowie die Analyse der übermittelten Form (`parseFieldSubmission`).
