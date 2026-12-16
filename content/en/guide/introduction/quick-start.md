---
title: "Quick start"
description: "Build your first page without installing packages, configuring a bundler, or writing backend code."
---

# Quick start

Your first page needs no packages, bundler, or server code. You need a browser,
a text editor, and a local HTTP server. Your page loads the framework files from a CDN.
The page must be encoded in UTF-8: SIMAI Framework supports only this encoding,
and other encodings (such as windows-1251) are not supported.

## Build a page with Core

This minimal page uses Core styles, tokens, utilities, and a class-based component.

Create an empty folder and save the following file as `index.html`. The CDN
serves the framework from the `@simai-studio/ui` npm package. The example is pinned to release
`ui-87018fb0417e`: all three URLs use package version `5.20261213.2224`,
which corresponds to that release. To use another release, change the
version in all three URLs (see [Pin a release](/en/guide/connection/versions/)):

```html
<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My first SIMAI Framework page</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/css/core.css">
</head>
<body>
  <main class="p-4">
    <article class="p-4 bg-surface-container radius-2">
      <h1 class="sf-h-2 m-bottom-2">SIMAI Framework is ready</h1>
      <p class="sf-body-medium color-on-surface">
        Styles, tokens, and utilities are working.
      </p>
      <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
        <span class="sf-button-text-container">CSS class button</span>
      </button>
    </article>
  </main>

  <script>window.SF_BOOT_CONFIG = {preloader: {enabled: false}};</script>
  <script>window.sfPath = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/';</script>
  <script src="https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/core.js"></script>
</body>
</html>
```

Start a local server from that folder:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`. You should see a card with padding, a background, rounded corners, framework typography, and a button.

The classes illustrate the [framework layers](/en/guide/introduction/levels/#framework-layers). The utilities are `p-4`, `radius-2`, and `bg-surface-container`. Core supplies the typography classes `sf-h-2` and `sf-body-medium`. The button component requires four classes: the root `sf-button`, a variant such as `sf-button--default`, a **color scheme** such as `sf-button--primary`, and a size such as `sf-button--size-1`. Other [button variants](/en/components/actions/buttons/#appearance) include `tonal`, `outline`, and `ghost`. Put the label inside `<span class="sf-button-text-container">`. Without a scheme class, the button has no scheme colors. Core typography comes with the stylesheet. The Loader detects the utility and component classes and loads their modules automatically.

The `window.sfPath` line is optional. By default, Core derives the `distr/` directory from its script URL, so it uses the same package version. The example sets the path explicitly to show where the modules come from. See [Global settings](/en/guide/connection/project-setup/#global-settings).

The page loads the readable `core.css` and `core.js` files. The Loader fetches minified utility and component modules. The npm package includes only the minified modules, even in debug mode (`?sf-debug`). For readable modules, use a local copy of the distribution. See [Minified files](/en/guide/connection/loader/#minified-files). The line `<link rel="icon" href="data:,">` prevents a favicon request from generating a `404` in the console.

The example uses `window.SF_BOOT_CONFIG = {preloader: {enabled: false}}` so the card appears immediately, without a loading indicator before `sf-loader-ready`. In a project, omit this setting to keep the default indicator, which appears if loading takes longer than 300 ms. See [What happens when a page opens](/en/guide/connection/loader/#page-startup).

## Check your setup

Open your browser's developer tools:

- In the Network tab, check that there are no `404` responses and all framework files come from `cdn.jsdelivr.net/npm/@simai-studio/ui@<version>`.
- In the Console, check for loading errors or a warning about an unpinned `main` branch.
- Enter `window.SF?.Loader`. It should return the Loader object.

## First visit using a CDN

On the first visit, the browser downloads many small files from the CDN. Smart components can take a few seconds to appear. On later visits, the browser uses cached files and the delay is usually negligible. For a production project, [host the framework files yourself](/en/guide/connection/project-setup/#cdn-or-self-hosted-files).

## Add smart components

Smart components ship in `distr/smart/`. The Loader finds them using `window.sfPath`. To add a smart button to the [Core page](#build-a-page-with-core), insert this tag:

```html
<sf-button text="Save" scheme="primary" size="1"></sf-button>
```

When the Loader finds `<sf-button>`, it loads the smart button, the class-based component that styles it, and the [shared smart component base](/en/guide/connection/loader/#shared-smart-component-base). The base loads once per page. For self-hosting, see [Load order](/en/guide/connection/project-setup/#load-order). For distribution options, see [CDN or self-hosting](/en/guide/connection/project-setup/#cdn-or-self-hosted-files). To add a package, see [Component packages](/en/guide/connection/loader/#component-packages). To pin or change a release, see [Pin a release](/en/guide/connection/versions/) and [Update a project](/en/guide/connection/updating/#how-to-update-a-project).

## Try it without a project

Open an example in [SIMAI Playground](https://play.simai.io/), change its classes, and see the result in your browser. This step is optional. The page above is all you need to use the framework in a project.
