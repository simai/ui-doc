---
title: "Ablauf des Builds"
description: "Vom Recipe mit Eingaben über das geprüfte Dokument zur HTML-Ausgabe."
---

# Ablauf des Builds

Der Build erzeugt aus Recipe und Datensnapshot ein Document. Aus dem Document entsteht HTML. Dieses Kapitel erklärt die Verarbeitungsschritte und die Garantien, die der Build dabei gibt.

## Weg einer Seite

Die Assemblage erfolgt immer über einen bestimmten Weg:

```text
Recipe + Ausschnitt der Einstellungen und Inhalte
              ↓ SF.Composition.resolveRecipe()
     Document + Liste der Abhängigkeiten
              ↓ SF.Composition.render()
        HTML + Ressourcen + Angaben zum Aktivieren
```

1. **Rezept-Ausgabe.** Das Framework liest das Recipe, erhält von dem Produkt erlaubte Einstellungen und Inhalt und offenbart nur die ausgewählten Vorlagen und Varianten.
2. **Prüfung und Normalisierung.** Das erhaltene Baum wird als Dokument überprüft, in die kanonische Form gebracht und ein Fingerprint erzeugt.
3. **Rendern.** Der Renderer – eine Funktion mit Typ, die eine Struktur erzeugt – wandelt das Document in HTML um und listet die erforderlichen Ressourcen auf.

## Vollständiger Build oder Abbruch

Fehler bei jedem Schritt führt zur Abbruch der gesamten Build-Prozess. Dann hat `document` den Wert `null`, die Liste der Abhängigkeiten ist ebenfalls `null`, und die Diagnose weist auf die Ursache hin; ein teilweises Dokument existiert nicht, und es kann es nicht veröffentlicht werden. Abweisung des Zugriffs auf den Text, Ungleichheit der Versionsnummer des Templates, Zyklen von Verweisen, Überschreitung des Limits – all dies sind Fehler, keine „leeren Felder“.

Dieser Ablauf ist für die Vorschaubewertung, die Publikation sowie bei der Neugenerierung nach Änderung des Templates oder des Inhalts identisch: Immer ist bekannt, welche Daten im Ergebnis beteiligt waren, und eine unvollständige Seite wird nicht aktiviert.

## Datenzugriff vor dem Rendern

Nach der Erhaltung des Dokuments wählt der Renderer **die Optionen nicht erneut aus und fordert keine Daten**. Alle notwendigen Informationen für die Ausgabe liegen bereits im Dokument. Genau das macht das Ergebnis reproduzierbar: Ein Dokument erzeugt auf dem Server und im Browser ein einziges HTML.

## Das Produkt erstellt das Recipe

Das Produkt kann selbst ein Recipe erstellen. Zum Beispiel liest ein Generator für statische Websites Markdown-Dateien sowie ererbte Website-, Abschnitts- und Seitenkonfigurationen, erstellt ein Recipe und übermittelt es dem gemeinsamen Builder des Frameworks. Die Renderer des Produkts wandeln das erhaltenen Document in statischen HTML um.

```text
Markdown + Seiteneinstellungen
             ↓ Adapter des Produkts
           Recipe
             ↓ resolveRecipe()
          Document
             ↓ Produkt-Renderer
       statisch HTML
```

Das Lesen der Quellcodes und die Vererbung von Einstellungen bleibt Aufgabe des Produkts. Der allgemeine Standard ist für die überprüfbare Build-Struktur des Baumes verantwortlich. Der Bericht der Seite enthält die Signatur von Recipe und Document, sodass stets ersichtlich ist, aus welchen Eingängen das Ergebnis abgeleitet wurde.

Dem Serverprodukt ist ein Quellrepository des Frameworks nicht notwendig: Der Kompositionsmodul wird in der fertigen Lieferung `ui` als ESM-Module neben dem Core (`distr/core/js/composition/`) bereitgestellt. Im Browser ist er ab dem Zeitpunkt der Core-Ausführung (`core.min.js` oder des lesbaren `core.js`) als `SF.Composition` direkt verfügbar, ohne auf Ereignisse des Loaders zu warten (vgl. [Loader-Ereignisse](/de/guide/connection/loader/#ereignisse-des-loaders)).

Auf dem Server oder in der Node.js-Buildversion wird der Modul importiert aus der Lieferung. Das Modul `index.mjs` exportiert alles, was in `SF.Composition` enthalten ist (namens `resolveRecipe`, `validate`, `normalize`, `render`, `extendRegistry`, `createRegistry`, `BUILTIN_TYPE_MANIFESTS`, `compositionTypeFromSmartManifest` und weitere), unter denselben Namen, und den Standardexport ist der Objekt `Composition`:

```js
import { readFile } from 'node:fs/promises';
import { render, extendRegistry, compositionTypeFromSmartManifest } from './ui/distr/core/js/composition/index.mjs';

// Der Typ für den Smart-Komponente wird aus seinem Manifest in derselben Version abgerufen..
const button = JSON.parse(await readFile('./ui/distr/smart/button/smart.manifest.json', 'utf8'));
const doc = JSON.parse(documentJson); // Dokument simai.composition.document
const result = await render(doc, { registry: extendRegistry([compositionTypeFromSmartManifest(button)]) });
```

Wenn im Dokument ein Smart-Node vorhanden ist, verbindet die Seite mit dem Ergebnis Core und Loader: der Node wird als Komponententag ausgegeben und geladen durch den Loader (siehe [Smart-Komponente im Mockup](/de/guide/layouts/building/smart-component/)).

Der Modul benötigt keine Browser-Objekte wie `window` und `document`: Es zieht ausschließlich die Objekte `crypto.subtle`, `TextEncoder` und `URL` aus den globalen Objekten, die in Node.js 20 und neuerer Versionen verfügbar sind. Der Framework-Gate arbeitet auf Node.js 20. Im Browser existieren `crypto.subtle` nur im geschützten Kontext (`https` oder `localhost`); ohne diesen wird `render()` eine Fehlermeldung `composition_crypto_unavailable` auswerfen.

## Siehe auch

- [Muster, Einbauelemente und Varianten](/de/guide/layouts/building/recipe-templates-and-variants/) – Muster, Einbauelemente und Varianten Recipe.
- [Inhalt und Daten](/de/guide/layouts/content-and-data/) – Eingänge, Screenshot und Liste der Abhängigkeiten.
- [API für die Build- und Renderoperationen](/de/guide/layouts/reference/api/) — Operationen, ihre Argumente und Ergebnisse.
