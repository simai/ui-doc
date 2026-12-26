---
title: "Text direkt auf der Seite bearbeiten"
description: "Überschriften und Absätze direkt auf der Seite bearbeiten."
---

# Text direkt auf der Seite bearbeiten

Überschriften und Absätze bearbeiten Sie direkt auf der Seite. Der Inline-Editor verwendet dasselbe Modell wie [Strukturierter Text ohne HTML](/de/guide/layouts/content-and-data/structured-text/) und **liefert ein fertiges Array `content`**, das sich direkt im Knoten speichern lässt.

```js
await customElements.whenDefined('sf-editor-inline');
canvas.addEventListener('dblclick', (event) => {
  const element = event.target.closest('[data-sf-composition-id]');
  const node = findNode(element.dataset.sfCompositionId); // Anwendungsmodell
  SF.Composition.startInlineEdit(element, {content: node.data.content, nodeId: node.id, label: 'Absatz'});
});
document.addEventListener('sf-editor-inline-change', (event) => {
  saveProperty(event.detail.id, 'content', event.detail.content);
});
```

Anschlussregeln:

- Auf der Bearbeitungsseite muss unbedingt `<sf-editor-inline>` stehen: über diesen Tag wird der Loader den Korrekturcode eingefügt.
- Beim Laden von `startInlineEdit` tritt ein Fehler `inline_editor_not_loaded` auf.

Was kann der Editor:

- Ctrl/Cmd+B, I, E — fett, kursiv, Code; Ctrl/Cmd+K — Link mit Adressvalidierung;
- Eingebettete Komponenten (`badge`, `kbd`, `icon`, `button`) – ein Cursorposition: Pfeile springen sie überspringen, Backspace und Delete entfernen sie vollständig, Kopieren und Einfügen bewahren sie (siehe [Eingebettete Komponenten](/de/guide/layouts/content-and-data/structured-text/#eingebettete-komponenten)).
- Ein von dem Redakteur unbekannte Eintrag wird unverändert zurückgegeben;
- eigene Geschichte der Storno;
- Enter und der Fokus bleibt erhalten, Escape widerruft und gibt die ursprüngliche Markierung zurück;
- Einfügen aus Word und Webseiten behält nur das erlaubte Formatierungsstil und sichere Links.

Nach dem Speichern und Abbrechen kehrt der Canvas immer zurück zum HTML, der vom Anwendung bereitgestellt wurde.
