---
title: "Galerie der Eigenschaftstypen"
description: "Alle Typen und Darstellungsvarianten aus SF.fieldRenderers in einer interaktiven Galerie. Vergleichen Sie Leseansicht, Bearbeitung und schreibgeschützte Felder."
---

# Galerie der Eigenschaftstypen

Datensatzkarten, Tabellen, Einstellungen in Larena und Formulare anderer Produkte verwenden dieselben [Felder nach Eigenschaftstyp](/de/guide/smart-components/field-renderers/). In der Galerie stehen für jeden Typ und jede Variante die Lese- und Bearbeitungsansicht nebeneinander. Die Liste stammt aus `SF.fieldRenderers.registry`, sodass in einem Release ergänzte Typen automatisch erscheinen.

## Alle Typen

Der Schalter „Nur zum Lesen“ zeigt, wie das Feld aussieht, wenn es nicht geändert werden kann. Änderungen werden der Hostseite über `setFieldValue` übermittelt; die Zeile unter der Tabelle zeigt, dass der Host die Änderungen erhalten hat.

:::example {id="guide/property-types/gallery" label="Alle Typen"}
:::

## Die Galerie lesen

- **Typ** – Name und Code `propertyType`; nach dem Punkt – `variant`.
- **Aussicht** – `renderViewField`: Wert in der Datensatzkarte. Leerwert wird durch einen Strich auf der Seite dargestellt.
- **Anpassung** – `renderEditField` mit Stufe `1/2`: Steuerelement des Felds. Felder zur Auswahl der Aufzeichnung (`user`, `record`, `relation`) erhalten von dem Host eine kurze Liste; `lookup` nimmt die Optionen aus `options`.
- Dateien in der Galerie werden nur angezeigt: die Host-Upload-Methode umfasst die Methoden `startFieldUpload` und `getFieldUploads`.

Was jeder Typ akzeptiert und zurückgibt, ist in den Tabellen [Werte pro Typ](/de/guide/smart-components/field-renderers/#werte-nach-typ) und [Änderungen über Host](/de/guide/smart-components/field-renderers/#host-und-wertänderungen) beschrieben.
