---
title: "Versionen"
description: "Das Projekt dokumentiert die Framework-Release-Kennung, den Nachweis für jedes eingebundene Produktpaket und die jeweiligen Bezugsadressen zusammen mit seinen übrigen Abhängigkeiten."
---

# Versionen

Halten Sie neben den übrigen Abhängigkeiten die Framework-Release-Kennung, den Nachweis für jedes eingebundene Produktpaket und die jeweiligen Bezugsadressen fest. Dafür eignet sich eine Projekt-Lockdatei wie `simai-framework.lock.json` im Stammverzeichnis des Repositorys. Das Format bestimmt das Projekt selbst. Das Framework liest die Datei nicht. Fehlt die Lockdatei, ermitteln Sie den Release aus der Adresse von `distr/`: Bei CDN-Einbindung nennt das Feld `simai` des npm-Pakets den Release und Commit der Paketversion in der URL (siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket)). Bei eigener Kopie gilt der vollständige Commit der Distribution. Tragen Sie den ermittelten Stand gleich in die Lockdatei ein. Die Nummer aus `VERSION` identifiziert keinen Release. Beispiel für den Mindestinhalt bei Release `ui-87018fb0417e` mit passendem Produktpaket `pro`:

```json
{
  "framework": {
    "release": "ui-87018fb0417e",
    "commit": "87018fb0417e44798c45131c1a679827e6b441eb",
    "npm": "@simai-studio/ui@5.20261213.2224",
    "distr_archive_sha256": "<runtime_sources.core.archive_sha256 aus dem Release-Eintrag>",
    "distr_tree": "<runtime_sources.core.runtime_tree aus dem Release-Eintrag>"
  },
  "packages": {
    "pro": {
      "receipt": "<Pfad zum Paketnachweis>",
      "source_revision": "cfaab360bb397013e3eadec139b60b9d9b9f14e4",
      "framework": "ui-87018fb0417e",
      "manifest_sha256": "<output.manifest_sha256 aus dem Paketnachweis>"
    }
  }
}
```

Das Feld `commit` enthält den vollständigen Release-Commit aus dem Release-Eintrag (`runtime_sources.core.commit`, siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag)). Mit ihm beziehen Sie Ihre eigene Kopie der Distribution. Die Release-Kennung ist kein Git-Tag. Das Feld `npm` enthält das npm-Paket und die Version aus den CDN-Adressen. Die Version ergibt sich aus dem Release-Commit (siehe [npm-Paket](/de/guide/connection/delivery/#npm-paket)). Für eine eigene Kopie ist dieses Feld entbehrlich.

Ersetzen Sie die Platzhalter in spitzen Klammern durch die tatsächlichen Projektwerte. In der fertigen Lockdatei stehen keine spitzen Klammern mehr. Übernehmen Sie `distr_archive_sha256` und `distr_tree` aus dem Release-Eintrag, `manifest_sha256` aus dem Feld `output.manifest_sha256` des Paketnachweises.

Beachten Sie dabei:

- Für Menschen genügen Release-Kennung und Paketname, Werkzeuge benötigen genaue Revisionen und Hashes.
- Das Paketfeld `framework` muss dem daneben festgeschriebenen Framework-Release entsprechen. `source_revision` ist das Feld `package_source.revision` des Nachweises und enthält den Commit des Repositorys `simai/ui-pro`, aus dem das Paket gebaut wurde.
- Die Projekt-Lockdatei unterscheidet sich von `/ai/framework-lock.json` der Dokumentationswebsite. Letztere nennt den Release, den die Dokumentation beschreibt (siehe [Maschinenlesbare Quellen](/de/guide/standards/ai/#maschinenlesbare-quellen)).

Prüfsummen der Framework-Archive und Git-Tree-IDs stehen im Release-Eintrag (siehe [Release und Release-Eintrag](/de/guide/connection/delivery/#release-und-release-eintrag)). Die Prüfsummen der Paketdateien enthält der Paketnachweis (siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte)).

Für die Einbindung gelten folgende Regeln:

1. Tauschen Sie die Distribution immer vollständig gegen einen anderen Release aus. Mischen Sie keine Dateien unterschiedlicher Releases.
2. Schreiben Sie Framework-Release und Produktpaket gemeinsam fest. Der Paketnachweis nennt genau einen Framework-Release. Diesen muss das Projekt einbinden.
3. Ein Projekt mit Produktpaket wechselt erst auf einen neuen Framework-Release, wenn ein Paketbuild mit passendem Release-Nachweis vorliegt. Bis dahin bleibt es beim bisherigen Release.
4. Auch wenn ein Projekt nur Core und Hilfsklassen nutzt, muss es den Release eindeutig festschreiben.

Die Änderungen an der Distribution stehen in `CHANGELOG.md` im Repository `ui`. Änderungen, die Anpassungen am Projekt verlangen, finden Sie im Änderungsjournal (siehe [Änderungsjournal](/de/guide/connection/change-lifecycle/#änderungsjournal)).
