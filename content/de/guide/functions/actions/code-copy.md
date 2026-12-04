---
title: "Inline-Code kopieren"
description: "Mit SF.codeCopy können Nutzende Code im Fließtext per Klick oder Tastatur kopieren. Die Bestätigung erscheint direkt neben dem Code."
---

# Inline-Code kopieren

Ereignisnamen, Befehle und Adressen aus einem Absatz lassen sich direkt kopieren: In einem Container mit `data-sf-code-copy` wird jedes `<code>` im Fließtext zur Kopierschaltfläche. Ein Klick oder die Eingabetaste kopiert den Text. Daneben erscheint kurz „Kopiert“. Auch diese Dokumentation verwendet die Funktion. Mit `SF.codeCopy` können Skripte den Code selbst kopieren oder prüfen, ob er kopierbar ist.

## Aufruf

```html
<article data-sf-code-copy>
  <p>Ereignis <code>sf-button-press</code> kommt nach Anklicken.</p>
</article>
```

```js
await SF.codeCopy.copy(code);     // true — Kopiert
SF.codeCopy.isCopyable(code);      // Wird dies kopiert? <code> beim Klicken
SF.codeCopy.refresh(root);         // Die Code-Struktur innerhalb neu anpassen. root
```

| API-Element | Wirkung |
| :--- | :--- |
| `copy(code)` | Kopiert den Text eines `<code>` und gibt dies an der Taste des Kopiervorgangs an. Es wird mit `true` ausgeführt, wenn der Text kopiert wurde, und mit `false`, wenn der Browser abgelehnt hat: dann wird der Text hervorgehoben und die Hinweise nennen die Tastenkombinationen. |
| `isCopyable(code)` | Antwortet, wird dieser `<code>` beim Klicken kopiert? |
| `refresh(root)` | Markiert den Code innerhalb von `root` und entfernt die Markierung von dem, was mehr nicht kopiert werden soll. Hinzugefügte und geänderte Container werden überwacht und ohne Aufruf. |

## Verfügbarkeit

Kern: sofort nach der Ausführung `core.js`. Der Code wird markiert, sobald der Dokument ausgelesen ist.

## Beispiel

Klicken Sie auf den Code im Absatz oder navigieren Sie mit der Tastenkombination Tab darauf und drücken Sie dann Enter. Die Schaltfläche fügt einen Absatz mit neuem Code hinzu – dieser wird ebenfalls kopiert; im Protokoll wird dies als `isCopyable` dokumentiert.

:::example {id="guide/functions/code-copy" label="Inline-Code kopieren" preview=sandbox log_console=true}
:::

## Sonderfälle

- Nur der Code im Text wird kopiert. Der Code im Block `<pre>`, im `kbd` und `samp`, in der Schaltfläche und `<code>` mit der Klasse `sf-` bleibt unverändert.
- `data-sf-code-copy="false"` auf dem Teil innerhalb des Containers deaktiviert das Kopieren in diesem Teil.
- Das Abwählen, mit dem eine Person das Auswählen innerhalb des Codes beendet, führt nicht zur Kopie: Er hat den Text ausgewählt.
- Die Worte „Kopiert“ – die Schaltfläche zum Kopieren (`sf-button-copy`): korrigiert über `SF.language.register` für sie, sie klingen hier ebenfalls.

## Siehe auch

- [Textkopieren](/de/guide/functions/actions/copy-text/) – Funktion, die den Code kopiert.
- [Typografie](/de/guide/size-and-type/typography/) – wie der Code im Text aussieht.
