---
title: "Versionen und Prüfsummen"
description: "Dasselbe normalisierte Dokument ergibt in Node.js, im Browser und in PHP identisches JSON mit derselben Prüfsumme."
---

# Versionen und Prüfsummen

- Den **Formatbezeichner** bestimmen der Name im Feld `schema` (zum Beispiel `simai.composition.document` oder `simai.composition.recipe`) und die Hauptversion. Kompatible Erweiterungen ändern diese Kennung nicht. Eine neue Hauptversion kennzeichnet eine inkompatible Änderung der Formatregeln (siehe [Namen und Versionen](/de/guide/standards/map/#namen-und-versionen)).
- **Konkretes Inhalt** bestätigt den SHA-256-Hash (Digest). Er ändert sich bei jeder Änderung des Inhalts.
- **Wiedergabe** wird durch die Signatur der Ausführung in der Liste der Abhängigkeiten bestätigt: des Vertrags, des Typensammlungs- und des Renderer. Der Paketnummer allein ist dies nicht nachweisbar.

Die Normalisierung eines Dokuments erzeugt im Node.js, im Browser und in PHP denselben JSON-Ausgabe und einen identischen Hash. Die Regeln für die kanonische Form (Reihenfolge der Schlüssel, Zahlen, Escape-Verarbeitung) sind im Normativkomplex festgelegt.

Ausführungsabdrücke befinden sich in der Liste der Abhängigkeiten neben dem Dokumentabdruck:

```json
{
  "schema": "simai.composition.dependencies.v1",
  "documentDigest": "sha256:Ergebnis der Normalisierung",
  "executionContract": {
    "contractDigest": "sha256:Vertrag",
    "registryDigest": "sha256:Verzeichnis von Typen",
    "rendererDigest": "sha256:Renderelement"
  }
}
```

Die Formatmarke (`schema`) sowie die Liste der Abhängigkeiten wird zusammen mit dem Ergebnis gespeichert. Eine höhere Version des Formats wird nur dann geändert, wenn die Regeln nicht kompatibel geändert werden, während der Digest bei jeder Änderung des konkreten Inhalts aktualisiert wird; die genaue Prüfung erfolgt durch maschinenbasierte Verträge und nicht durch Versionszahlen im Text.

Regeln für die Änderung des Vertrags:

- Die Einbindung einer optionalen Funktion kann kompatibel sein;
- Die Löschung eines Typs, eines Slots oder eines erlaubten Werts erfordert eine neue Vertragsversion und einen neuen Datenumwandlungsplan;
- Genaue Lieferung des Framework-Projekts wird durch die Ausgabe (vgl. [Versionen: wie eine Ausgabe festlegen](/de/guide/connection/versions/)); bei der Aktualisierung werden zuerst die Testbeispiele durchlaufen und erst danach der neue Ergebnis aktiviert.
