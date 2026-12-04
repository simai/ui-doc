---
title: "Zusammengesetzte Komponente im Layout"
description: "Eine zusammengesetzte Smart-Komponente stellt im Layout einen Typ mit implementierten Slots dar. Über `layout.scope` verbindet sie sich mit Nachbarkomponenten."
---

# Zusammengesetzte Komponente im Layout

Eine zusammengesetzte Smart-Komponente verbindet mehrere Smart-Komponenten zu einem Ablauf (siehe [Kompositionen](/de/guide/smart-components/assemblies/)). Im Layout erscheint sie als Typ mit den Slots, die ihre Implementierung bereitstellt. Sie kann beispielsweise Einfügepunkte für Werkzeugleiste, Inhalt und Seitennavigation deklarieren.

Komponenten können **ohne Projektkode** über einen gemeinsamen Eltern `layout.scope` verbunden werden: Die Routen führen von dem Ausgang eines Komponenten an den Eingang eines anderen. Die Auswahl von Zeilen in einer Tabelle dient als Kontext für eine andere; diese wird beim Laden eingeladen und bittet das Anwendungsinstrument, die Daten entsprechend zu liefern. Die Konfiguration von Routen, typisierten Ports und der Antwort des Anwendungsinstruments ist in [Rollen und Verbindungen](/de/guide/smart-components/assemblies/#rollen-und-verknüpfungen) und [Daten vom Server](/de/guide/smart-components/data/) beschrieben.

Für den Layout ist es wichtig, dass der Route nur die **Endpunkte und veröffentlichten Ports** genannt werden, während die Dokumentprüfung eine Route auf einen nicht existierenden Port oder einen mit dem Typ des Wertes inkompatiblen Wertes ablehnt ([Typen von Routingwerten](/de/guide/layouts/reference/value-types/)). Ein zusammengesetzter Komponente, der in einer benannten Bereichsseite neben anderen angeordnet ist, wird als Schnittstellenfragment bezeichnet ([Schnittstellenfragmente](/de/guide/layouts/building/interface-fragments/)).

Ein Slot eines zusammengesetzten Komponenten wird erst dann zum Teil des Vertrags, wenn er durch Umsetzung und Test bestätigt wird. Ein Slot, der nicht im Manifest enthalten ist, ist ein Fehler `slot_unknown`, nicht ein Grund zur Vermutung ([Regeln für Slot](/de/guide/layouts/building/slots/#regeln-des-slots)). Ein wiederholbarer Szenario wie eine Tabelle mit Filtern oder ein Schritt-Manager wird als zusammengesetzter Komponente dargestellt; eine eindeutige Seite, deren Teile kein wiederholbares Komponente bilden, wird aus integrierten Typen und Blöcken zusammengesetzt.
