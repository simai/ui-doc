<!--
The docs home hero over the registry galaxy (owner decisions C373-C377), ready
to replace the first block of content/ru/index.md. Not built: this folder is no
content root. It goes in when
  1. Docara ships the hero option that writes a site JSON file into the page as
     <script type="application/json" id="registry-graph"> after the actions,
     outside aria-hidden (agreed with the Docara thread; the release after
     3.21.0): add that option, naming data/registry-graph.json and the id
     registry-graph, to the hero line below;
  2. the site pins SIMAI Framework ui-4f5678e8c0ed or later: Core's SF.Effects
     of ui-73df5d1b4d4c refuses the manifest field `interactive`
     (registry-graph 0.2.0 declares it), so the scene would not mount.
data/registry-graph.json is written by scripts/build-registry-graph.mjs
(composer docs:registry-graph:build) from the pinned pair.
-->
:::hero {layout=stage effect=registry-graph effect_theme=dark effect_settings='{"source": "registry-graph", "hrefPattern": "{path}"}'}
# Вселенная ваших возможностей

Готовые части SIMAI Framework — от токенов до смарт-компонентов. Подключаются с CDN, без npm и сборки.

[Начать за 5 минут](/ru/guide/introduction/quick-start/)

[Компоненты](/ru/components/)
:::
