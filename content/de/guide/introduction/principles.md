---
title: "Grundsätze"
description: "Auf diesen Grundsätzen baut der Leitfaden auf."
---

# Grundsätze

Auf diesen Grundsätzen baut der Leitfaden auf.

1. **Eine gemeinsame Quelle.** Änderungen erfolgen im Quellcode des Frameworks. Daraus werden die Distributionen erzeugt. Auch Dokumentation, Referenzen und maschinenlesbare Verträge leiten sich aus denselben Quellen ab und werden dagegen geprüft.
2. **Versionen festschreiben.** Jedes Projekt verwendet eine konkrete Framework-Version. Eine Aktualisierung ist ein bewusster Wechsel auf eine neue Version.
3. **Änderungen ankündigen.** Öffentliche Namen verschwinden erst nach vorheriger Ankündigung. Änderungen, die Anpassungen im Projekt erfordern, erhalten einen Eintrag im Änderungsprotokoll mit dem geplanten Datum der Entfernung und durchlaufen den [Lebenszyklus für Änderungen und Kompatibilität](/de/guide/connection/change-lifecycle/).
4. **Einheitliche Regeln.** Alle Komponenten verwenden dieselbe Größenskala, dieselben Einstellungsnamen und Farbrollen. Alle Bedienelemente melden Wertänderungen mit `change`. Abweichungen gelten als Fehler.
5. **Webstandards nutzen.** Das Framework setzt auf Browserfunktionen: CSS-Variablen, Kaskadenebenen, `light-dark()`, logische Eigenschaften für beide Schreibrichtungen, eigene HTML-Elemente (Custom Elements) und Tastaturbedienung. Das Projekt benötigt weder npm noch einen Bundler.
6. **Maschinenlesbare Verträge.** Smart-Komponenten besitzen ein Manifest, Änderungen ein Protokoll, Distributionen einen Versionseintrag und Layouts ein JSON-Schema. Menschen lesen den Leitfaden, KI und Prüfwerkzeuge greifen auf die strukturierten Daten zu.
7. **Offene Grundlage.** Core, Loader, Hilfsklassen, Komponenten, Smart-Komponenten, Standards und Ports stehen unter der Apache-2.0-Lizenz, auch für die kommerzielle Nutzung. Die Lizenz gewährt keine Rechte an den Namen SIMAI und SIMAI Framework. Komponenten eines [Produktpakets](/de/guide/introduction/structure/#komponentenpakete-für-produkte) unterliegen der Lizenz des Produkts. Enthaltener Fremdcode behält seine eigenen Lizenzen.
8. **Erweiterungen über Pakete.** Alle Projekte nutzen denselben Kern und können ihn dadurch zentral aktualisieren. Loader, Smart-Komponenten-Basis und Sprachsystem werden ausschließlich über die vorgesehenen Erweiterungspunkte ergänzt:
   - Paketregistrierung über `SF.RuleLoader.registerPackage` und die Deklaration `SF_BOOT_CONFIG.packages` (siehe [Komponentenpakete](/de/guide/connection/loader/#komponentenpakete));
   - Sprachregistrierung über `SF.language.register` und `SF.language.registerAll` (siehe [Eigene Sprache und explizite Sprachauswahl](/de/guide/size-and-type/language/#eigene-sprachen-und-explizite-sprachauswahl));
   - Auswahl des Farbschemas (siehe [Auswahl des Farbschemas auf der Seite](/de/guide/colour/themes/#auswahl-des-farbschemas-für-eine-seite) und [Eigenes Farbschema für ein Projekt](/de/guide/colour/themes/#ein-eigenes-farbschema-für-das-projekt));
   - Typregister für die Komposition (siehe [Build- und Rendering-API](/de/guide/layouts/reference/api/) und [Eigene Typen](/de/guide/layouts/reference/custom-type/)).

   Ein Komponentenpaket erweitert das Framework um die Smart-Komponenten seines Anbieters und entspricht dem Standard `simai.component-package`. Siehe [Komponentenpakete für Produkte](/de/guide/introduction/structure/#komponentenpakete-für-produkte) und [Komponentenpaket (`simai.component-package`)](/de/guide/standards/map/#komponentenpaket-simai-component-package). Das Paket ergänzt das Framework, ohne Dateien zu ersetzen oder den Framework-Code auf der Seite zu verändern. Änderungen an der öffentlichen Erweiterungs-API durchlaufen das Änderungsprotokoll, damit die Kompatibilität nachvollziehbar bleibt. Siehe [Lebenszyklus von Änderungen und Kompatibilität](/de/guide/connection/change-lifecycle/).
