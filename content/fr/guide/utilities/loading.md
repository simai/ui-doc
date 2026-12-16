---
title: "Chargement des utilitaires"
description: "Loader repère les utilitaires dans le balisage et charge automatiquement les modules nécessaires."
---

# Chargement des utilitaires

Loader repère les classes utilitaires dans le balisage et charge uniquement les modules nécessaires. Cette page décrit les particularités des utilitaires. Le fonctionnement général est décrit dans [Comment fonctionne Loader](/fr/guide/connection/loader/).

## Chargement à la demande

Chaque famille d’utilitaires possède des **modules** distincts selon ses conditions : généralement un module de base, un par seuil et un par état. Pour l’espacement intérieur, par exemple, il existe `padding/default` ainsi que les modules de `padding/sm` à `padding/xxl`. La distribution fournit des fichiers lisibles comme `utility/padding/md/css/md.css` en plus de la version minifiée `md.min.css`. Par défaut, Loader charge la version minifiée. Pour déboguer avec la version lisible, définissez `SF_BOOT_CONFIG.minified = false`, ajoutez `?sf-debug` à l’URL ou placez `data-sf-debug` sur `<html>` (voir [Comment fonctionne Loader](/fr/guide/connection/loader/)).

Loader parcourt le balisage, décompose chaque attribut `class` en noms de classes et les compare aux règles des modules. Par exemple, la présence de `md:p-x-4` déclenche le chargement de `padding/md`. Si aucune règle ne correspond, rien n’est chargé. Après cette première analyse, Loader continue d’observer la page et tient compte des classes ajoutées par JavaScript.

Les modules sont chargés dans un ordre fixe : styles de base, `sm`, `md`, `lg`, `xl`, `xxl`, puis `hover`, `focus`, `focus-visible` et `active`. Les styles d’un seuil supérieur l’emportent sur ceux d’un seuil inférieur. Les styles d’état remplacent la valeur de base.

Tous les utilitaires appartiennent à la couche de cascade `sf.utilities`. Voir [Utilitaires et composants](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants) pour comprendre l’effet de cet ordre sur les styles.

## Correspondance exacte des classes

Chaque règle de module contient une **liste finie** de classes. La compilation du framework génère cette liste à partir des noms réellement présents dans la feuille de style. Un nom mal orthographié ou une valeur non prise en charge, comme `gap-999` ou `flex-invalid`, reste sans effet et ne déclenche aucun téléchargement.

Vérifiez la référence de l'utilitaire pour la classe exacte dont vous avez besoin. Un nom qui ressemble à une classe existante peut n'avoir aucune règle correspondante.

## Compatibilité

Un nom de classe déprécié continue de fonctionner pendant sa période de compatibilité. Voir [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/) pour savoir comment le Framework rapporte et retire ces noms.

Loader reconnaît quelques alias de modules utilitaires. Par exemple, il résout les anciens modules `column-gap/*` (de `column-gap/default` à `column-gap/xxl`) vers les modules canoniques `gap/*`. Un alias désigne un fichier de module. La page de référence de la famille précise les noms de classes disponibles. Si la version de production fige le plan de ressources, Loader charge les fichiers de ce plan sans résoudre les alias.

Pour remplacer un nom précédent :

1. Trouvez le nom canonique sur la page de référence de l'utilitaire.
2. Remplacer le nom précédent et vérifier que le module prévu se charge.
3. Vérifiez l'apparence de la base, puis testez à différentes largeurs d'affichage et dans les deux directions d'écriture.

## Feuille de style complète des utilitaires

La distribution comprend également la feuille de style utilitaire complète, `core/css/utility.full.css`, pour les environnements où Loader ne peut pas fonctionner, comme les pages sans JavaScript. Sur une page typique, Loader charge les modules que la page utilise.

**Voir aussi:** [Comment fonctionne Loader](/fr/guide/connection/loader/) pour Loader et la distribution, [Cycle de vie des modifications](/fr/guide/connection/change-lifecycle/) pour la compatibilité et les mises à jour, et [Utilitaires et composants](/fr/guide/utilities/utilities-and-components/#rôle-respectif-des-utilitaires-et-des-composants) pour le couche de cascade utilitaire.
