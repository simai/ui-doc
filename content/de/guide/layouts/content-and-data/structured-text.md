---
title: "Strukturierter Text"
description: "Formatierten Text als strukturierte Daten mit zulässigen Elementen und eingebetteten Komponenten speichern und darstellen."
---

# Strukturierter Text

Überschriften und Absätze werden als kleiner Baum aus Textknoten und Auszeichnungen gespeichert:

- Textabschnitt `{"type": "text", "value": "…"}` mit optionalen Markierungen `marks`: `strong`, `em`, `code`, `strike`;
- Umbruch innerhalb eines Absatzes `{"type": "break"}` – mit den gleichen optionalen `marks`;
- Link `{"type": "link", "href": "…", "children": [...]}`, in dem nur Textabschnitte und Zeilenumbrüche enthalten sind;
- Integrierter Bauteil `{"type": "component", "name": "…", "props": {…}}` — siehe unten.

Der folgende Beispiel zeigt einen Absatz mit einem Link, dessen Text fett dargestellt ist:

```json
{"id": "lead", "type": "content.paragraph", "data": {"content": [
  {"type": "text", "value": "Öffnen Sie "},
  {"type": "link", "href": "/catalog/",
   "children": [{"type": "text", "value": "Katalog", "marks": ["strong"]}]}
]}}
```

Der integrierte Renderer gibt diesen Absatz wie folgt aus:

```html
<p data-sf-composition-id="lead">Öffnen Sie <a href="/catalog/"><strong>Katalog</strong></a></p>
```

- Markierungen werden zu Tags `<strong>`, `<em>`, `<code>` und `<s>`, Zeilenumbrüche werden zum Tag `<br>`. Mehrere Markierungen werden in der Liste aufgeführt: die erste ist innen, daher liefert `"marks": ["strong", "code"]` `<code><strong>…</strong></code>`.
- Die Link wird als `<a href="…">` ohne Klassen und andere Attribute ausgegeben.
- Überschrift und Absätze ohne Stilangaben erhalten keine Formatierungs-Klassen: Ihr Aussehen wird durch Standardstile und die Seite CSS bestimmt. Hilfsklassen fügen lediglich die Parameter `align` und `hidden` sowie den Absatzmodifikator `lead` und `muted` hinzu (siehe [Integrierte Typen](/de/guide/layouts/introduction/levels/#integrierte-typen)).

Das Framework filtert den Text vor der Ausgabe, weshalb dem Redakteur kein beliebiger HTML-Code erlaubt ist.

Regeln für Adressen in Links:

- Erlaubt sind `http`, `https`, `mailto`, `tel`, Pfade vom Wurzelpunkt und relative Pfade (`/`, `./`, `../`) sowie Anchors `#`;
- Die übrigen werden mit dem Code `unsafe_url` abgelehnt.

Ausführbare und Dateischemata werden wie Adressen vom Typ `//host` und Adressen mit umgekehrtem Schrägstrich abgelehnt.

Strukturierte Texte werden für Überschriften und Absätze verwendet, die von Mensch, Content-Management-System oder KI gesteuert werden. Der fertige HTML-Code ist nur das Ergebnis des Renderns und nicht die ursprünglichen Daten.

## Eingebettete Komponenten

Ab Kernel 1.10 können im Text eingebaute Komponenten stehen: `{"type": "component", "name": "…", "props": {…}}`. Der Name wird aus der geschlossenen Liste entnommen – `badge`, `kbd`, `icon`, `button` – und in `props` sind ausschließlich die konfigurierten Einstellungen dieser Komponente erlaubt.

- `badge` — `text`, `icon`, `appearance`, `scheme`, `status`, `size`, `compact`;
- `kbd` — `text` (pflichtig);
- `icon` — `icon` (pflichtig), `label`, `size`, `filled`;
- `button` — `text`, `icon`, `appearance`, `scheme`, `size`.

```json
{"type": "text", "value": "Klicken Sie "},
{"type": "component", "name": "kbd", "props": {"text": "Enter"}}
```

Die Komponente wird durch ihr Element (`<sf-badge>`, `<kbd>`, `<sf-icon>`, `<sf-button>`) ausgegeben. Einstellungen werden als normaler Text geschützt und können weder als Markierung noch als Handler fungieren. Die Dokumentprüfung lehnt die Komponente ab, wenn sie Markierungen enthält, innerhalb einer Link-Referenz ist, der Name außerhalb der Liste liegt oder eine nicht deklarierte oder falsch typisierte Einstellung vorliegt.

Bei der Bearbeitung an Ort und Stelle beträgt ein Cursorposition: Innerhalb davon erfolgt keine Bearbeitung, Pfeiltasten springen ihn überspringen, Backspace und Delete löschen das Ganze. Ein Datensatz, den der Editor nicht kennt (z. B. aus einer neueren Quelle), wird bei jeder Bearbeitung unverändert gespeichert; eine Prüfung des Dokuments meldet dies beim Speichern.

## Langsame Materialien

Der strukturierte Text enthält Textabschnitte, Verweise und eingebettete Komponenten. Langsame Materialien mit Listen, Tabellen und Anmerkungen werden aus [Inhaltsblöcken](/de/guide/layouts/content-and-data/content-types/) im [Seitenredakteur](/de/sets/editor/editor/) zusammengestellt.
