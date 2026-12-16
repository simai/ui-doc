---
title: "Profil"
description: "Persönliche Daten werden im Adminbereich gespeichert. Darstellungsoptionen gelten sofort. Passwort und Sitzungen haben eigene Aktionen."
---

# Profil

Im Profil verwalten Nutzer ihre persönlichen Daten und die Darstellung des Adminbereichs. Die drei Bereiche machen ihren Ablauf sichtbar. Persönliche Daten werden mit „Speichern“ übernommen, Darstellungsoptionen gelten sofort und für Anmeldung und Sitzungen gibt es eigene Aktionen.

## Beispiel

Ändern Sie die E-Mail-Adresse und klicken Sie auf „Speichern“. Die Schaltfläche zeigt die laufende Verarbeitung, danach erscheint „Um 14:35 Uhr gespeichert“. Das Theme ändert sich sofort. „Auf anderen Geräten abmelden“ öffnet eine Rückfrage in derselben Zeile.

:::example {id="recipes/profile/overview" label="Profil" preview=sandbox log="saved look password sign-out" log_open=false}
:::

## Wann einsetzen?

- Nutzer bearbeiten persönliche Daten wie Name, E-Mail-Adresse für die Anmeldung und Telefonnummer.
- Nutzer wählen Theme und Tabellendichte für ihre eigene Ansicht.

Theme, Sprache und Textgröße sind auch im Nutzermenü am Avatar unten in der Menüspalte verfügbar. Änderungen dort gelten sofort. Das Profil zeigt sämtliche Optionen, das Menü bietet einen schnellen Zugriff.

## Drei Bereiche

- **Persönliche Daten**: `sf-form` mit `guard`. Nutzer übernehmen die Änderungen über „Speichern“. Währenddessen gilt `busy`, danach folgt `saved()`. `propertyType: "email"` aktiviert E-Mail-Validierung, die passende Tastatur und die Browser-Autovervollständigung `autocomplete="email"`.
- **Darstellung**: `sf-form apply="instant"`. Jede Änderung gilt sofort. Unter dem Formular meldet die Statuszeile „Übernommen“.
- **Anmeldung und Sicherheit**: Aktionszeilen mit eigener Schaltfläche am Ende. „Passwort ändern“ öffnet einen eigenen Schritt. „Auf anderen Geräten abmelden“ fragt in der Zeile nach (`sf-confirm appearance="inline" status="danger"`).

## Bestandteile

| Teil | Komponente | Einstellung |
|:---|:---|:---|
| Persönliche Daten | [Formular](/de/smart/forms/form/) | `labels="start"`, `guard`, Felder mit `string`, `email` und `phone` |
| Darstellung | [Formular](/de/smart/forms/form/) | `apply="instant"`. Das Theme verwendet `choice` mit `template: "buttons"`, die Dichte `boolean`. |
| Anmeldung und Sitzungen | [Schaltfläche](/de/smart/actions/buttons/), [Bestätigung](/de/smart/actions/confirm/) | `appearance="outline"`. Abmelden mit `status="danger"` und Rückfrage in der Zeile. |

## Umsetzung

- **Darstellung vom Speichern persönlicher Daten trennen.** Wenn beide im selben Formular stehen, ist schwer zu erkennen, was bereits übernommen wurde.
- **Passwort in einem eigenen Schritt ändern.** Dieser Schritt fragt nach dem bisherigen Passwort. In einem gemeinsamen Formular würde eine Änderung am Namen auch das Passwort-Feld einbeziehen.
- **E-Mail als `email` erfassen.** Dieser Typ liefert Validierung, passende Bildschirmtastatur und Unterstützung für die Browser-Autovervollständigung.

## Vorlage für KI-Agenten

```html
<!-- SIMAI-Framework-Rezept „Profil“.
Regeln:
1. Persönliche Daten in sf-form labels="start" guard. sf-form-submit mit preventDefault() behandeln. form.busy = true setzen und bei Erfolg form.saved() aufrufen.
2. Für E-Mail propertyType "email", für Telefonnummer "phone".
3. Darstellung in ein eigenes sf-form apply="instant" setzen. Die Darstellung ändert sich sofort und braucht keine Speichern-Schaltfläche.
4. Passwort und Sitzungen als eigene Aktionszeilen mit Schaltflächen. Auf anderen Geräten abmelden über sf-confirm appearance="inline" status="danger". -->
<sf-form labels="start" guard label="Persönliche Daten">
  <script type="application/json" data-sf-settings>
    {"fields": [
       {"key": "name", "label": "Name", "propertyType": "string", "required": true},
       {"key": "mail", "label": "E-Mail", "propertyType": "email", "required": true}],
     "value": {"name": "Anna Kotowa", "mail": "anna@example.de"}}
  </script>
</sf-form>
```
