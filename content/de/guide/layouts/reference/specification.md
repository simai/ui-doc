---
title: "Bezugsquelle der Spezifikation"
description: "Normative Spezifikationen für Composition Recipe, Seitenbereiche, Datenrouten und Editorfelder finden und den eigenen Build daran prüfen."
---

# Bezugsquelle der Spezifikation

Der Leitfaden zeigt, wie Sie Layouts verwenden. Die verbindlichen Regeln stehen in den folgenden **normativen Paketen** des Frameworks:

- **Rezept** (Standard `simai.composition-recipe`) – Beschreibung des Algorithmus, der Schema-Struktur des Rezepts, der Eingaben und der Liste der Abhängigkeiten, Grenzwerte, Kontrollbeispiele mit erwarteten Ergebnissen sowie ein Lock-Datei mit den Fingerprint-Werten aller normativen Dateien.
- **Composition Regions**, **Composition Routing**, **Felder des Editors** – separate Pakete für Bereiche, Routing-Verläufe und Eigenschaftsfelder. Paket Composition Routing – Edition 1.1.0: Der Typ des Wertes wird ohne Version benannt, während die alte Kennung mit Version bis zum 01.12.2026 gelesen wird ([Name des Typs](/de/guide/layouts/reference/value-types/#typname)).

Die Sets befinden sich in der Lieferung `ui` (`distr/core/contracts/composition-*`) sowie im Dokumentationskatalog für AI (`/ai/standards/composition-recipe/<Version>/`); der root-Index findet sie über den Identifikator `urn:simai:framework:composition-recipe:specification`. Der Katalog ist ein Wissen, kein Recht, um die Website zu ändern: Der Zugriff auf die Daten und die Publikation wird vom Projekt kontrolliert.

Set von Recipe auf der Website der Dokumentation:

| Datei | Geprüfter Sachverhalt |
| :--- | :--- |
| [Beschreibung des Algorithmus](/ai/standards/composition-recipe/1.1.0/README.md) | vollständiger Baalgoritmus; ihn lesen sie zuerst |
| [Ablaufplan Recipe](/ai/standards/composition-recipe/1.1.0/recipe.schema.json) | der eigene Bauplan |
| [Schema der Eingänge](/ai/standards/composition-recipe/1.1.0/inputs.schema.json) | Ausschnitt der freigegebenen Daten und Projekt-Einstellungen |
| [Fixierungsdatei](/ai/standards/composition-recipe/1.1.0/contract.lock.json) | genaue Kopien aller normativen Dateien |
| [Beispiel Header](/ai/standards/composition-recipe/1.1.0/fixtures/header-switch.json) | erwartete Dokumente und Liste der Abhängigkeiten für beide Headervarianten |
| [Namen der Formate](/ai/standards/composition-recipe/1.1.0/fixtures/format-names.json) | beide Formen der Name, Format- und Profil-Kanonisierung, Digest-Form ohne Version |

Die Edition 1.1.0 verwendet Formatnamen ohne Version. Die Schemata für Recipe, das Template-Manifest, die Eingaben und die Abhängigkeitsliste akzeptieren beide Formate:

- die alte Marke `simai.composition.<Name>.v1` — ohne `schema_version` oder mit `"schema_version": 1`;
- Name ohne Version `simai.composition.<Name>` — nur in Kombination mit `"schema_version": 1`.

Der Canonicalisierungsprofil wird als `simai.recipe.canonical-json.v1` oder `simai.recipe.canonical-json` bezeichnet: Es handelt sich um einen Algorithmusnamen, wobei die Bytes und der Digest vom gewählten Namen unabhängig sind. Der Collector nimmt im `executionContract.canonicalization` je eines der beiden Namen auf und wiederholt ihn in der Liste der Abhängigkeiten; ohne Namen schreibt er den alten, ein anderes Name führt zu dem Fehler `incompatible_profile`.

Das Recipeformular bestimmt die Struktur des Ergebnisses. Ein Recipe in der alten Form liefert die gleichen Bytes für Document und den gleichen Digest, wie die Version 1.0.1 – das Beispiel der Header blieb unverändert und wurde in der alten Form gespeichert. Ein Recipe ohne Versionsangabe im Namen liefert das Document (`simai.composition.document`) und die Liste der Abhängigkeiten (`simai.composition.dependencies`) ohne Versionsangabe im Namen; der Digest unterscheidet sich ausschließlich durch das Feld `schema`, und es wird im Beispiel der Formatnamen dokumentiert. Daher überschreibt `sf-upgrade` nicht die gespeicherten Rezepte, die Manifeste von Mustern und Eingaben: Der Eigentümer übernimmt deren Umwandlung, sobald er die neuen Digests bereit hat. Die Algorithmen, Einschränkungen und Wertstrukturen in 1.1.0 sind identisch mit denen in .1.0.1.

Mit dem Kontrollbeispiel können Sie Ihren eigenen Collector überprüfen oder sicherstellen, dass der AI kein Feld, eine Knotenart oder eine Datenabfrage erfindet. Im Beispiel der Headerkonfiguration wählt die Einstellung `headerMode` einen Vorlage; die Quelle des zweiten Falls wird nicht gelesen:

| Wert `headerMode` | Der verwendete Vorlage | Nicht genutzter Quellcode |
| :--- | :--- | :--- |
| `compact` | `header.compact` | `header.expanded` |
| `expanded` | `header.expanded` | `header.compact` |

Vergleichen Sie Ihr Ergebnis mit den erwarteten Dokumenten und der Liste der Abhängigkeiten, bevor Sie die Bibliothek an der Website integrieren. Das Paket wird beim Erstellen eines Rezeptes in Ihrem Projekt, beim Schreiben eines Produkttreibers oder beim Übergeben einer Aufgabe an das KI-System ([Arbeit mit KI](/de/guide/standards/ai/#mit-ki-arbeiten)) freigegeben.

Die Rolle des Recipe innerhalb der Standards des Frameworks sowie die Anforderungen, auf die er basiert, sind in [Recipe (`simai.composition-recipe`)](/de/guide/standards/map/#recipe-simai-composition-recipe) beschrieben.
