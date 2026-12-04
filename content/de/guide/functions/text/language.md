---
title: "Seitensprache"
description: "SF.language legt die Sprache der Seite per Skript fest und ergänzt oder überschreibt Texte für Komponenten."
---

# Seitensprache

Die Komponenten des Frameworks verwenden die Sprache der Seite. Mit `SF.language` wechseln Skripte die Sprache. Auch die [Sprachauswahl](/de/smart/navigation/language/) nutzt diese Funktion. Sie können Texte für zusätzliche Sprachen hinterlegen oder einzelne Beschriftungen überschreiben. Die Komponenten auf der Seite aktualisieren ihre Darstellung automatisch.

## Aufruf

```js
SF.language.use('en');                                     // Sprache der gesamten Seite
SF.language.register('sf-pager', 'de', {next: 'Weiter'});  // eines Wort korrigieren
SF.language.registerAll('de', {'sf-pager': {next: 'Weiter'}});
const stop = SF.language.onChange(() => redraw());
```

| API-Element | Wirkung |
| :--- | :--- |
| `current(node)` | Sprache mit dem Region, der für den Knoten gilt (Standardmäßig für `<html>`). |
| `use(language)` | Wählt die Sprache der ganzen Seite und schreibt sie in `<html lang>`. `use(null)` gibt die Sprache der Markierung zurück. Gibt die ausgewählte Sprache zurück. |
| `register(component, language, words)` | Fügt oder ersetzt Wörter eines Komponenten auf einer Sprache hinzu. Wörter werden mit den bestehenden kombiniert; `null` anstelle der Wörter entfernt das hinzugefügte. |
| `registerAll(language, {Komponente: Wörter})` | Das gilt auch für viele Komponenten gleichzeitig. |
| `known(component)` | Sprachen, auf denen Wörter dem Komponenten hinzugefügt wurden. |
| `components()` | Komponenten, denen etwas hinzugefügt wurde. |
| `onChange(listener)` | Aktiviert `listener` bei Änderung der Sprache oder des Wortes; gibt eine Funktion zurück, die abonniert. |
| `forget()` | Vergisst alles, was hinzugefügt wurde, und die Sprachauswahl. |

## Verfügbarkeit

Kern: Sofort nach Ausführung von `core.js` ist eine Wartezeit nicht erforderlich.

## Beispiel

Die ersten beiden Schaltflächen wechseln die Seitensprache. Die dritte legt für die Seitennavigation die deutsche Beschriftung „Weiter“ fest. Die Seitennavigation aktualisiert sich, und das Protokoll zeigt nach jeder Änderung die aktuelle Sprache.

:::example {id="guide/functions/language" label="Seitensprache" preview=sandbox log_console=true}
:::

## Sonderfälle

- Die Sprache der Seitenabschnitt ist stärker als die Auswahl: der Block mit seinem `lang` spricht auf seiner eigenen Sprache und danach `use()`.
- Das Wort aus dem Attribut des eigenen Elements (z. B. `next-label` bei der Karte) ändert sich weder vom Sprachkontext noch vom `register`.
- `register` ohne Komponente oder Sprache wirft `TypeError`.

## Siehe auch

- [Sprache der Schnittstelle](/de/guide/size-and-type/language/) – von wo der Komponente die Sprache und Wörter bereitgestellt werden.
- [Sprachwahl](/de/smart/navigation/language/) — fertiger Sprachumschalters für die Website.
- [Wort des Komponenten](/de/guide/functions/text/page-text/) – Wort auf dem Knoten-Sprache für seinen Code.
