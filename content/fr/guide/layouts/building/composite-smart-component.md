---
title: "Composants composites dans une mise en page"
description: "Un composant Smart composite expose les emplacements qu’il prend en charge et communique avec les composants voisins via layout.scope."
---

# Composants composites dans une mise en page

Un composant Smart composite combine plusieurs composants Smart en un seul flux de travail. Voir [Assemblées](/fr/guide/smart-components/assemblies/). Dans une mise en page, son type expose les emplacements supportés par son implémentation, tels qu'une barre d'outils, une zone de contenu et des contrôles de pagination.

Pour **connecter des composants composites sans code de projet**, placez-les sous un parent `layout.scope` partagé. Ses routes relient une sortie sur un composant à une entrée sur un autre. Par exemple, les lignes sélectionnées dans une table peuvent fournir le contexte pour une deuxième table. La deuxième table entre dans son état de chargement et émet une intention de demander des données à l'application. Voir [Rôles et liens](/fr/guide/smart-components/assemblies/#rôles-et-liens) et [Données du serveur](/fr/guide/smart-components/data/) pour les routes, ports typés et réponses de l'application.

Dans la mise en page, une route ne spécifie que **points d'extrémité et ports publiés**. La validation du document rejette une route vers un port inexistant ou avec un [type de valeur](/fr/guide/layouts/reference/value-types/) incompatible. Un composant composite placé à côté d'autres dans une région de page nommée est appelé un [fragment d'interface](/fr/guide/layouts/building/interface-fragments/).

Un slot devient partie intégrante du contrat du composant composite une fois que l'implémentation le prend en charge et un test le confirme. Un slot manquant du manifeste produit `slot_unknown`. Voir [Règles relatives aux créneaux horaires](/fr/guide/layouts/building/slots/#règles-relatives-aux-créneaux-horaires). Utilisez un composant composite pour un flux de travail répétable, comme une table filtrable ou un assistant multiétape. Pour une page unique dont les pièces ne constituent pas un composant réutilisable, utilisez des types et des blocs intégrés.
