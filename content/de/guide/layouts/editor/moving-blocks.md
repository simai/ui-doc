---
title: "Blöcke verschieben und einfügen"
description: "Knoten auf der Arbeitsfläche verschieben und Blöcke aus der Bibliothek einfügen – mit Maus, Touch oder Tastatur."
---

# Blöcke verschieben und einfügen

**Verschieben.** Ziehen Sie den Knoten am Griff der Werkzeugleiste mit dem Symbol `drag_indicator` oder, falls dieser fehlt, an der Beschriftung des Auswahlrahmens. Im Baum funktioniert dies auch per Tastatur: Die Leertaste nimmt den Knoten auf, die Pfeiltasten wählen das Ziel, die Eingabetaste legt ihn ab und Escape bricht ab. Das Overlay meldet die Verschiebung mit `sf-editor-overlay-move` und übergibt neuen Elternknoten, Slot und Position.

**Bausteinbibliothek** ist `<sf-sortable mode="copy">`: Die Karte bleibt in der Bibliothek, und auf dem Canvas tritt ein Ereignis der Einbindung mit der Bibliothekskarte in das Feld `item` auf. Ob ein Knoten oder ein Projektblock (Vorlage Recipe) eingefügt wird, entscheidet die Anwendung. Der Overlay mit dem Attribut `accepts="blocks"` nimmt solche Karten an seine Einbaupunkte auf.

Der folgende Beispiel zeigt, wie die Anwendung Umbruch und Einfügen erfasst:

```js
overlay.addEventListener('sf-editor-overlay-move', (event) => {
  const {node_id, parent_id, slot, index} = event.detail;
  applyAndSave({type: 'move', node_id, parent_id, slot, index});
});
overlay.addEventListener('sf-editor-overlay-insert', (event) => {
  const {parent_id, slot, index, item} = event.detail; // item — Karte aus der Bibliothek
  applyAndSave({type: 'insert', parent_id, slot, index, block: item});
});
overlay.setDropFilter({filter: (place) => place.slot !== 'header'});
```

Achten Sie darauf: `applyAndSave` gehört der Anwendung. `setDropFilter` versteckt Bereiche, die die Anwendung ohnehin ablehnt (z. B. den Header des allgemeinen Templates). Die endgültige Entscheidung liegt bei der Dokumentprüfung und dem Speichern mit der erwarteten Revision.
