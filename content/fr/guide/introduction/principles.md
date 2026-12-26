---
title: "Principes"
description: "Les principes de SIMAI Framework et leur application dans le guide."
---

# Principes

Ces principes s’appliquent à l’ensemble du guide.

1. **Une source de référence.** Modifiez les fichiers sources du framework. Ils servent à générer les distributions, la documentation, les références et les contrats lisibles par machine, puis à en vérifier la cohérence.
2. **Des versions fixes.** Chaque projet utilise une version précise du framework. Une mise à jour implique de choisir explicitement une nouvelle version.
3. **Des changements prévisibles.** La suppression d’un nom public est annoncée à l’avance. Toute modification nécessitant une adaptation du projet suit le [cycle des modifications](/fr/guide/connection/change-lifecycle/) et figure dans le journal avec sa date de suppression.
4. **Une convention pour chaque décision.** Les éléments de contrôle partagent une échelle de tailles, des noms de paramètres, des rôles de couleur et un événement `change` pour signaler les changements de valeur. Un composant qui déroge à ces conventions présente un défaut.
5. **Les standards du Web.** Le framework utilise les propriétés CSS personnalisées, les couches de cascade, `light-dark()`, les propriétés logiques pour les deux sens d’écriture, les éléments HTML personnalisés et les interactions au clavier. Il s’utilise sans npm ni outil de compilation.
6. **Des contrats lisibles par machine.** Les composants intelligents ont un manifeste, les modifications un journal, la distribution une fiche de version et les mises en page un schéma JSON. Les contrats décrivent aux outils d’IA et de vérification le comportement expliqué dans le guide.
7. **Des fondations ouvertes.** Core, le chargeur, les utilitaires, les composants, les composants intelligents, les normes et les ports sont disponibles sous licence Apache 2.0, y compris pour un usage commercial. La licence n’accorde aucun droit sur les noms SIMAI et SIMAI Framework. Les composants d’un [paquet produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) relèvent de la licence du produit. Le code tiers conserve sa propre licence.
8. **Des extensions sous forme de paquets.** Les projets partagent le même Core et bénéficient ainsi de mises à jour centralisées. Utilisez les points d’extension documentés du chargeur, du socle des composants intelligents et du système de langues :
   - Déclarez un paquet avec `SF.RuleLoader.registerPackage` et `SF_BOOT_CONFIG.packages` ([Paquets de composants](/fr/guide/connection/loader/#paquets-de-composants)).
   - Enregistrez une langue avec `SF.language.register` et `SF.language.registerAll` ([Enregistrer et sélectionner une langue](/fr/guide/size-and-type/language/#enregistrer-une-langue-et-la-sélectionner-explicitement)).
   - Sélectionnez un thème ([Choix du thème de la page](/fr/guide/colour/themes/#comment-une-page-sélectionne-son-thème) et [Thèmes propres au projet](/fr/guide/colour/themes/#thèmes-propres-au-projet)).
   - Utilisez le registre des types de composition ([API de construction et de rendu](/fr/guide/layouts/reference/api/) et [Types personnalisés](/fr/guide/layouts/reference/custom-type/)).

   Un paquet rassemble les composants intelligents d’un même éditeur selon la norme `simai.component-package`. Voir les [paquets de composants d’un produit](/fr/guide/introduction/structure/#paquets-de-composants-des-produits) et la [norme des paquets de composants](/fr/guide/standards/map/#paquet-de-composants-simai-component-package). Il ajoute des fonctionnalités en conservant les fichiers et le code du framework déjà présents dans la page. La compatibilité de l’API d’extension publique est garantie. Ses changements suivent le [cycle des modifications](/fr/guide/connection/change-lifecycle/) et sont consignés dans le journal.
