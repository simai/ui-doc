---
title: "Nomi dei componenti"
description: "Tutti i set usano il prefisso sf-. Un registro comune assegna ogni famiglia a un solo proprietario, così i nomi dei componenti sono univoci."
---

# Nomi dei componenti

I componenti dei set usano lo stesso prefisso `sf-` dei componenti di SIMAI Framework. Il nome inizia con la famiglia di appartenenza. Ogni famiglia ha un solo proprietario, quindi set diversi non possono assegnare lo stesso nome a due componenti.

## Come si forma un nome

Lo schema è `sf-<family>-<part>-<variant>`. La parte e la variante sono facoltative. La famiglia è la prima parola dopo `sf-`.

| Componente | Famiglia | Proprietario |
|:---|:---|:---|
| `sf-effect` | `effect` | Set `effects` |
| `sf-chat-composer` | `chat` | Set `chat` |
| `sf-chat-window` | `chat` | Set `chat` |
| `sf-view-table` | `view` | Set `view` |
| `sf-button` | `button` | SIMAI Framework |

Dal nome del tag puoi risalire al set proprietario e capire quali set dichiarare nell’attributo `data-sf-sets` della pagina.

## Registro comune dei nomi

- SIMAI Framework registra tutte le famiglie in un registro comune. Ogni famiglia appartiene al Framework oppure a un unico set.
- Un set può possedere più famiglie. I set qui elencati ne possiedono una ciascuno: `admin`, `chart`, `chat`, `editor`, `effect` o `view`.
- Un set può aggiungere componenti a una famiglia di cui è già proprietario senza modificare il registro. Per usare una nuova famiglia deve prima registrarla.
- I controlli di rilascio respingono i set che rivendicano una famiglia già appartenente al Framework o a un altro set.

In questo modo più set possono coesistere nella stessa pagina senza dichiarare due componenti con lo stesso nome.

## Nomi precedenti

Quando cambia il nome di un componente, quello precedente resta valido per un periodo di transizione. Come per i componenti del Framework, la console indica il nuovo nome. Ogni set specifica per quanto tempo sarà disponibile quello precedente. Vedi [Ciclo di vita delle modifiche](/it/guide/connection/change-lifecycle/) per le regole e [Aggiornamento](/it/guide/connection/updating/) per la tabella di migrazione di novembre 2026.
