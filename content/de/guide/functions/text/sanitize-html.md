---
title: "HTML aus externen Quellen"
description: "SF.sanitizeHtml und SF.safeHref helfen dabei, HTML aus einer Serverantwort oder Nachricht ohne ausführbare Skripte einzubinden und Linkziele zu prüfen."
---

# HTML aus externen Quellen

Für HTML aus anderen Quellen, etwa einer Serverantwort, einer Nutzernachricht oder der Antwort eines KI-Assistenten, verwenden Sie vor dem Einfügen `SF.sanitizeHtml`. Die Funktion erhält Absätze, Listen, Hervorhebungen, Code, Tabellen und sichere Links. Skripte, Ereignishandler, Stile und weitere Elemente, die fremden Code laden oder ausführen könnten, werden entfernt. `SF.safeHref` prüft die Zulässigkeit einer Linkadresse.

## Aufruf

```js
element.replaceChildren(SF.sanitizeHtml(html));                // DocumentFragment
SF.sanitizeHtml(html, {elements: ['p', 'br', 'a']});            // Liste noch bereits
SF.sanitizeHtml(html, {codeLanguage: true});                    // verlassen language-* u <code>
SF.safeHref('https://example.com/a');                           // Adresse oder null
```

| Parameter | Wirkung |
| :--- | :--- |
| `html` | HTML-Zeile. Keine Zeile und leere Zeile ergeben einen leeren Fragment. |
| `elements` | Eigener, enger Liste erlaubter Elemente. Ein verbotenes Element kann er nicht zurückgeben. |
| `codeLanguage` | `true` lässt `<code>` eine Klasse `language-*` für die Hervorhebung. Standardmäßig deaktiviert. |
| `document` | Dokument, in dem ein Fragment erstellt wird; standardmäßig Dokument der Seite. |

`SF.sanitizeHtml` gibt `DocumentFragment` zurück, es wird über `append` oder `replaceChildren` eingesetzt. `SF.safeHref(url)` gibt die Adresse zurück, wenn sie `http:`, `https:`, `mailto:` oder der Pfad vom Wurzelverzeichnis des Websites (`/docs/a`) ist, sonst `null`.

## Was bleibt übrig?

- **Elemente:** `p br strong em code pre ul ol li blockquote a table thead tbody tr th td h2 h3 h4 del`.
- **Entfernt gemeinsam mit dem Inhalt:** `script`, `style`, `iframe`, `svg`, `img`, `video`, `form`, `input`, `button` und andere Elemente, deren Inhalt nicht für den Leser als Text bestimmt ist.
- **Wird geöffnet:** Die anderen Elemente (`div`, `span`, `h1`, `b`) werden durch ihren Text und ihre Kinder ersetzt.
- **Attribute** werden alle entfernt, außer `href` bei dem Link (wenn dieser beibehalten wurde `SF.safeHref`), `colspan`, `rowspan` und `scope` bei den Tabellenzellen. Jeder behältene Link wird in einer neuen Registerkarte mit `rel="noopener noreferrer nofollow"` geöffnet.

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Im Feld – HTML mit Skript, Handler, Bild und Link `javascript:`. Die Schaltfläche löscht es und fügt es unten ein; im Protokoll wird aufgezeichnet, was entstanden ist.

:::example {id="guide/functions/sanitize-html" label="HTML aus externen Quellen" preview=sandbox log_console=true}
:::

## Sonderfälle

- Die Analyse führt nichts aus: Die Zeile wird in `<template>` gelesen, und weder der Skript, noch die Ladung, noch der Handler wird selbst bei der Reinigung ausgeführt.
- Der Link, dessen Adresse nicht `SF.safeHref` bestanden hat, bleibt mit seinem Text. `//host` und `/\host` führen auf eine fremde Seite und werden nicht verarbeitet.
- Die Site-Label benötigen keine Reinigung; die Reinigung dient dem, was aus dem Außenkomplex kommt.

## Siehe auch

- [Teil der Seite mit der URL](/de/smart/content/include/) – eigene Website-Struktur einfügen.
- [Erstellung eines Elements](/de/guide/functions/loading/create/) – Inhalt des Elements aus Skript.
