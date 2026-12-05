---
title: "Vues de données"
description: "Présentez les enregistrements sous forme de tableau, de fiche, de tableau de suivi, de cartes ou de calendrier à partir d’un même port de données."
---

# Vues de données

Le kit `view` affiche les données de l’application : commandes, produits, tâches ou utilisateurs. L’application conserve les enregistrements, contrôle les droits et assure la sauvegarde. Les composants interrogent le port `simai.dataview-port` et présentent sa réponse. Sur `<sf-view>`, l’attribut `layout` choisit la présentation.

| Besoin | Vue à utiliser |
|:---|:---|
| Rechercher, filtrer, trier et paginer de nombreux enregistrements sur le serveur | [`<sf-view>`](/fr/sets/view/view/) contenant un [tableau](/fr/sets/view/table/) |
| Regrouper les enregistrements par état et modifier cet état en déplaçant une carte | [Tableau de suivi](/fr/sets/view/board/), `layout="board"` |
| Présenter les enregistrements illustrés dans une grille | [Cartes](/fr/sets/view/cards/), `layout="cards"` |
| Afficher chaque enregistrement à sa date | [Calendrier](/fr/sets/view/calendar/), `layout="calendar"` |
| Consulter et modifier les champs d’un seul enregistrement | [Fiche](/fr/sets/view/properties/) |

La [liste simple](/fr/smart/content/list/) et les [tableaux avec utilitaires](/fr/utilities/tables/) restent dans le framework gratuit et fonctionnent sans port de données.

## Charger le kit

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="view"></script>
```

Les exemples interactifs de cette rubrique utilisent la version du kit et les versions de composants indiquées ci-dessous.

## Pages du kit

- [Vue de données](/fr/sets/view/view/). `<sf-view>` interroge le port et gère recherche, filtres, tri, pagination et choix de présentation.
- [Tableau](/fr/sets/view/table/). `<sf-view-table>` affiche colonnes, lignes, actions, sélection et pagination dans `<sf-view>`. Les colonnes sont configurables.
- [Fiche](/fr/sets/view/properties/). `<sf-view-properties>` regroupe les champs par rubrique et permet de consulter et de modifier une même révision.
- [Tableau de suivi](/fr/sets/view/board/). `<sf-view-board>` regroupe les enregistrements par valeur de champ. Déplacer une carte vers une autre colonne change cette valeur.
- [Cartes](/fr/sets/view/cards/). `<sf-view-cards>` affiche une grille de cartes avec image de couverture, titre et jusqu’à quatre champs.
- [Calendrier](/fr/sets/view/calendar/). `<sf-view-calendar>` place les enregistrements à leur date dans une vue par mois, par semaine, par jour ou en liste.

## Version du kit

Ces informations proviennent du catalogue des versions `@simai-studio/sets` et du manifeste du kit.

- Version : **1.21.0**, version `view-b3726e054f88` du 30 novembre 2026, compilée avec SIMAI Framework `ui-23a7f858ed53` (noyau `>=1.69.0`).
- Composants : `sf-view` 1.42.0, `sf-view-table` 1.41.0, `sf-view-properties` 1.33.2, `sf-view-flow` 1.3.2 (en préversion), `sf-view-board` 1.5.2 (en préversion), `sf-view-cards` 1.5.4 (en préversion), `sf-view-calendar` 1.3.3 (en préversion)
- Paquet npm : `@simai-studio/view`, déclaration sur la page : `data-sf-sets="view"`
- Licence : Pro, gratuite pour les petites entreprises et les usages non commerciaux. Dans les autres cas, une licence commerciale SIMAI est requise.
