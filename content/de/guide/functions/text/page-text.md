---
title: "Text einer Komponente"
description: "SF.pageLanguage bestimmt die Sprache eines Elements. SF.pageText wählt darin den passenden Text einer eigenen Komponente."
---

# Text einer Komponente

Auch eigene Beschriftungen, Meldungen und Projektkomponenten sollten die Sprache der benachbarten Framework-Komponenten verwenden. `SF.pageLanguage(node)` ermittelt die Sprache für ein Element. `SF.pageText` liest den passenden Text aus dem Komponentenwörterbuch und berücksichtigt Ergänzungen, die die Seite über `SF.language.register` registriert hat.

## Aufruf

```js
const WORDS = {de: {empty: 'Noch leer'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'de'
SF.pageText(WORDS, 'empty', node);             // 'Noch leer'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // mit den hinzugefügten Wörtern, hinzugefügt für shop-cart
```

| Funktion | Rückgabewert |
| :--- | :--- |
| `SF.pageLanguage(node)` | Basissprache des Knotens ohne Region (`ru`, `pt`). Vorrang hat das nächstgelegene `[lang]` unterhalb von `<html>`. Danach folgen die über `SF.language.use()` gewählte Sprache, `<html lang>` und schließlich `en`. |
| `SF.pageText(dictionary, key, node, component)` | Text für `key` in der Sprache des Knotens. Die Funktion durchsucht zunächst die für `component` registrierten Texte (standardmäßig der Tag des Knotens), danach `dictionary`. Bleibt die Suche ohne Ergebnis, folgt dieselbe Reihenfolge für die Basissprache und für Englisch. |

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

In zwei Bereichen mit unterschiedlichem `lang` wird derselbe Textschlüssel aus demselben Wörterbuch verwendet. Die Schaltfläche überschreibt mit `SF.language.register` den deutschen Text. Die Änderung wird im deutschen Bereich sofort sichtbar.

:::example {id="guide/functions/page-text" label="Text einer Komponente" preview=sandbox log_console=true}
:::

## Sonderfälle

- Fehlt der Text in allen Sprachen, liefert die Funktion den Schlüssel selbst.
- `lang` wird über das virtuelle Baumstruktur gesucht: ein Knoten innerhalb des Smart-Elements erhält die Sprache des Blocks, in dem das Element steht.

## Siehe auch

- [Seitenlanguage](/de/guide/functions/text/language/) — Sprache auswählen und Wörter hinzufügen.
- [Sprachinterface](/de/guide/size-and-type/language/) — Reihenfolge, in der der Komponente das Wort auswählt.
