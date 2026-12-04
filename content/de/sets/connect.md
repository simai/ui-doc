---
title: "Ein Komponentenpaket einbinden"
description: "Das Attribut data-sf-sets am Kernskript lädt Komponentenpakete. Es kann mehrere Pakete und ihre festen Versionen aufnehmen."
---

# Ein Komponentenpaket einbinden

Ergänzen Sie am Kernskript von SIMAI Framework das Attribut `data-sf-sets`
mit dem Paketnamen. Der Loader findet die passende Ausgabe und lädt aus ihr
nur die Komponenten, die auf der Seite vorkommen.

Das Attribut `data-sf-sets` wird ab SIMAI Framework `5.20261103.2154`
(`core.runtime` 1.25.0) unterstützt.

## Mit einer Zeile einbinden

Das Beispiel lädt das Effektpaket mit SIMAI Framework `5.20261128.1600`
und fügt der Seite einen Effekt hinzu:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/css/core.min.css">
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261128.1600/distr/core/js/core.min.js" data-sf-sets="effects"></script>

<sf-effect effect="aurora-curtain" speed="200"></sf-effect>
```

Ersetzen Sie `5.20261128.1600` durch die im Projekt festgelegte Version von
`@simai-studio/ui` (siehe [Versionen](/de/guide/connection/versions/)). Sie muss
mindestens `5.20261103.2154` sein. Der Loader wählt aus dem gemeinsamen
Verzeichnis die neueste passende Paketausgabe. Im Beispiel findet er
`effects` 1.0.0 und lädt es von jsDelivr.

## Paketversion festlegen

Soll die Seite immer dieselbe Version verwenden, setzen Sie sie mit `@`
hinter den Namen:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects@1.0.0"></script>
```

Bei einer festen Version lädt der Loader direkt das npm-Paket
`@simai-studio/effects@1.0.0`. Auf das Ausgabeverzeichnis muss er dafür nicht
zugreifen. So ändert sich die Version in einem produktiven Projekt nur dann,
wenn das Projekt sie ausdrücklich aktualisiert.

## Mehrere Pakete einbinden

Trennen Sie die Namen durch Leerzeichen. Sie können die Version für jedes
Paket einzeln festlegen:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view chat@1.1.1"></script>
```

Nennen Sie auch erforderliche Pakete ausdrücklich. Der Chat zeigt etwa die
Unterhaltungen mit Komponenten aus `view` an. Der Loader lädt ein solches
zweites Paket nur, wenn die Seite es nennt.

## Eigenen Speicherort verwenden

Sie können das Paket auf dem eigenen Server oder in einer lokalen Kopie
bereitstellen. Setzen Sie die Adresse vor dem Kernskript in `SF_BOOT_CONFIG`:

```html
<script>
  window.SF_BOOT_CONFIG = {packages: {effects: '/assets/sets/effects/dist/smart'}};
</script>
<script src=".../distr/core/js/core.min.js"></script>
```

In `SF_BOOT_CONFIG.packages` können Sie das Paket auf verschiedene Weise angeben:

| Eintrag | Bedeutung |
|:---|:---|
| `effects: true` | Ausgabe aus dem Verzeichnis, wie bei `data-sf-sets="effects"` |
| `effects: '1.0.0'` | diese npm-Paketversion ohne Abfrage des Verzeichnisses |
| `effects: '/assets/sets/effects/dist/smart'` | Paket an der angegebenen Adresse |

Ist das Paket in beiden Quellen angegeben, hat `SF_BOOT_CONFIG` Vorrang
vor `data-sf-sets`.

## Fehler beim Einbinden

Bei einem Fehler bleiben die anderen Komponenten nutzbar. Der Loader schreibt
eine Warnung in die Browserkonsole.

| Ursache | Folge |
|:---|:---|
| Das Paket fehlt auf der Seite | Seine Komponenten bleiben undefinierte Tags. `SF.package('effects')` meldet einen Fehler und nennt den erforderlichen Eintrag. |
| Das Paket fehlt im Verzeichnis oder es gibt keine passende Framework-Version | Der Loader warnt mit Angabe der Ursache und lädt die Komponenten nicht. Verwenden Sie eine feste Version oder eine eigene Adresse. |
| `data-sf-sets` enthält einen unbekannten Paketnamen | Der Loader überspringt den Namen und warnt. |
| Die Paketdateien lassen sich nicht laden | Der Loader warnt mit Angabe der Adresse und lädt die Komponenten nicht. |
| Ein erforderliches weiteres Paket fehlt auf der Seite | Im Debugmodus (`?sf-debug`) nennt der Loader das fehlende Paket. |
