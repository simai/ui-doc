:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}' effect_data="data/registry-graph.json"}
# Que voulez-vous créer ?

Des tokens aux composants intelligents, les éléments de SIMAI Framework sont prêts à l’emploi. Chargez-les depuis un CDN, sans npm ni étape de compilation.

[Démarrer en cinq minutes](/fr/guide/introduction/quick-start/)

[Composants](/fr/components/)
:::

## Exemples d’interfaces

Explorez une interface d’administration, une messagerie et un éditeur. Chaque onglet se charge à son ouverture. Vous pouvez y cliquer et saisir du texte.

:::internal_preview {size=tall title="Administration, messagerie et éditeur"}
[Ouvrir la démonstration](/fr/demos/home/showcase/)
:::

[Ouvrir l’administration dans une page séparée](/fr/demos/home/admin/). Les trois interfaces utilisent les ensembles de composants sous licence Pro présentés ci-dessous. SIMAI Framework est distribué sous licence libre Apache-2.0.

## Trois étapes

1. Chargez la feuille de style et le script depuis le CDN.
2. Ajoutez des classes ou une balise de composant.
3. Ouvrez la page. Le chargeur repère les éléments présents et charge les modules nécessaires.

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.min.css">
<script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
<script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.min.js"></script>

<sf-button text="Enregistrer"></sf-button>
```

[Démarrage rapide : créer une page complète et vérifier le chargement](/fr/guide/introduction/quick-start/)

## Par où commencer ?

:::features
- **[Installation](/fr/guide/connection/project-setup/)** Utilisez le CDN ou hébergez vos propres fichiers.
- **[Composants](/fr/components/)** Créez des boutons, des champs et des cartes avec des classes CSS.
- **[Composants intelligents](/fr/smart/)** Ajoutez des tableaux, des menus et des formulaires interactifs grâce à leurs balises.
- **[Mises en page](/fr/guide/layouts/)** Composez une page à partir de sections et de blocs.
:::

:::features
- **[Thèmes](/fr/guide/colour/themes/)** Utilisez le thème clair ou sombre, ou créez le vôtre à partir d’une couleur.
- **[Mises à jour](/fr/guide/connection/updating/)** Fixez une version et consultez le journal des modifications.
- **[Ensembles de composants](/fr/sets/)** Découvrez leur contenu, leur installation, leurs versions et leurs licences.
- **[Utilisation avec l’IA](/fr/guide/standards/ai/)** Accédez à l’index `ai.json` et à la version texte de chaque page.
:::

## Ensembles de composants

Un ensemble regroupe des composants intelligents de SIMAI Framework conçus pour une même tâche. Retrouvez leur contenu et leurs versions dans le [catalogue des ensembles](/fr/sets/).

:::features
- **[Administration — admin](/fr/sets/admin/)** Menu d’administration, structure de page et notifications. Pro · [admin.simai.io](https://admin.simai.io/).
- **[Données — view](/fr/sets/view/)** Tableau, fiche d’enregistrement, tableau de suivi, cartes et calendrier. Pro.
- **[Messagerie — chat](/fr/sets/chat/)** Fenêtre de discussion, messages, champ de saisie et liste des conversations. Pro.
:::

:::features
- **[Éditeur — editor](/fr/sets/editor/)** Éditeur commun à tous les blocs d’une page. Pro.
- **[Courriels — mail](/fr/sets/mail/)** Liste de messages, blocs, structure, zone d’édition et panneau de propriétés. Pro.
- **[Graphiques — chart](/fr/sets/chart/)** Graphiques et diagrammes. Pro.
- **[Effets — effects](/fr/sets/effects/)** Arrière-plans animés. Gratuit · [effects.simai.io](https://effects.simai.io/).
:::

Les projets qui utilisent une version fixe de l’ancien paquet `pro` peuvent la conserver jusqu’au 1ᵉʳ mars 2027. Voir [Pro](/fr/pro/).

---

**SIMAI Framework** · version `ui-87018fb0417e` ·
[GitHub](https://github.com/simai/ui-source) ·
[Signaler un problème](https://github.com/simai/ui-source/issues) ·
[Versions](/fr/guide/connection/versions/) ·
[Apache-2.0](https://github.com/simai/ui-source/blob/main/LICENSE)
