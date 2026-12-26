---
title: "Démarrage rapide"
description: "Créez votre première page sans installer de paquets, configurer un outil de compilation ni écrire de code serveur."
---

# Démarrage rapide

Il vous faut un navigateur, un éditeur de texte et un serveur HTTP local. Votre page chargera les fichiers du framework depuis un CDN. La page doit être encodée en UTF-8 : SIMAI Framework ne prend en charge que cet encodage, les autres (par exemple windows-1251) ne sont pas pris en charge.

## Créer une page avec Core

Cette page minimale utilise les styles de Core, les tokens, les utilitaires et un composant à base de classes.

Créez un dossier vide et enregistrez-y le fichier suivant sous le nom `index.html`. Le CDN distribue le paquet npm `@simai-studio/ui`. Les trois URL fixent la version `5.20261213.2224`, qui correspond à la version du framework `ui-87018fb0417e`. Pour en utiliser une autre, modifiez les trois URL. Voir [Fixer une version](/fr/guide/connection/versions/).

```html
<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ma première page avec SIMAI Framework</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework est prêt</h1>
      <p class="sf-body-medium color-on-surface">
        Les styles, les tokens et les utilitaires fonctionnent.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">Bouton à base de classes CSS</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Depuis ce dossier, lancez un serveur local :

```bash
python3 -m http.server 8080
```

Ouvrez `http://localhost:8080`. Une fiche doit apparaître avec une marge intérieure, un fond, des angles arrondis, la typographie du framework et un bouton.

Les classes illustrent les [couches du framework](/fr/guide/introduction/levels/#couches-du-framework). Les utilitaires sont `p-4`, `radius-2` et `bg-surface-container`. Core fournit les classes typographiques `sf-h-2` et `sf-body-medium`. Le bouton requiert quatre classes : la racine `sf-button`, une variante comme `sf-button--default`, une **palette** comme `sf-button--primary` et une taille comme `sf-button--size-1`. Parmi les [variantes de bouton](/fr/components/actions/buttons/#apparence) figurent `tonal`, `outline` et `ghost`. Placez le libellé dans `<span class="sf-button-text-container">`. La classe de palette est indispensable pour appliquer ses couleurs. La typographie est incluse dans la feuille de style de Core. Le chargeur repère les classes d’utilitaires et de composants, puis charge automatiquement leurs modules.

La ligne `window.sfPath` est facultative. Par défaut, Core déduit le chemin de `distr/` de l’URL de son propre script et utilise ainsi la même version du paquet. L’exemple indique explicitement le chemin pour montrer la provenance des modules. Voir les [paramètres globaux](/fr/guide/connection/project-setup/#paramètres-globaux).

La page charge les fichiers lisibles `core.css` et `core.js`. Le chargeur récupère les modules minifiés des utilitaires et des composants. Le paquet npm contient uniquement ces versions minifiées, y compris en mode débogage (`?sf-debug`). Pour consulter des modules lisibles, utilisez une copie locale de la distribution. Voir les [fichiers minifiés](/fr/guide/connection/loader/#fichiers-minifiés). La ligne `<link rel="icon" href="data:,">` évite qu’une requête de favicon génère une erreur `404` dans la console.

Avec `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}`, la fiche s’affiche immédiatement sans indicateur de chargement avant `sf-loader-ready`. Dans votre projet, omettez ce réglage pour conserver l’indicateur par défaut, qui apparaît si le chargement dépasse 300 ms. Voir le [démarrage de la page](/fr/guide/connection/loader/#démarrage-de-la-page).

## Vérifier l’installation

Ouvrez les outils de développement du navigateur.

- Dans l’onglet Réseau, vérifiez l’absence de réponses `404` et assurez-vous que tous les fichiers du framework proviennent de `cdn.jsdelivr.net/npm/@simai-studio/ui@<version>`.
- Dans la console, recherchez les erreurs de chargement et les avertissements concernant une branche `main` dont la version n’est pas fixée.
- Saisissez `window.SF?.Loader`. La console doit afficher l’objet du chargeur.

## Première visite avec un CDN

Lors de la première visite, le navigateur télécharge de nombreux petits fichiers depuis le CDN. L’affichage des composants intelligents peut prendre quelques secondes. Lors des visites suivantes, le navigateur utilise le cache et le délai devient généralement imperceptible. En production, [hébergez les fichiers du framework](/fr/guide/connection/project-setup/#cdn-ou-fichiers-auto-hébergés).

## Ajouter des composants intelligents

Les composants intelligents sont livrés dans `distr/smart/`. Le chargeur les trouve grâce à `window.sfPath`. Pour ajouter un bouton intelligent à la [page utilisant Core](#créer-une-page-avec-core), insérez cette balise :

```html
<sf-button text="Enregistrer" scheme="primary" size="1"></sf-button>
```

Lorsqu’il repère `<sf-button>`, le chargeur récupère le bouton intelligent, le composant à base de classes qui lui donne son apparence et le [socle commun des composants intelligents](/fr/guide/connection/loader/#socle-commun-des-composants-intelligents). Ce socle se charge une seule fois par page. Pour héberger les fichiers, consultez l’[ordre de chargement](/fr/guide/connection/project-setup/#ordre-de-chargement) et les [modes de distribution](/fr/guide/connection/project-setup/#cdn-ou-fichiers-auto-hébergés). Pour ajouter un paquet, voir les [paquets de composants](/fr/guide/connection/loader/#paquets-de-composants). Pour fixer ou modifier une version, voir [Fixer une version](/fr/guide/connection/versions/) et [Mettre à jour un projet](/fr/guide/connection/updating/#mettre-à-jour-un-projet).

## Essayer sans créer de projet

Ouvrez un exemple dans [SIMAI Playground](https://play.simai.io/), modifiez ses classes et observez le résultat dans le navigateur. Cette étape est facultative. La page ci-dessus suffit pour utiliser le framework dans un projet.
