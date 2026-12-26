/* Escrito por site/scripts/build-examples.mjs de src/ports/navigation-host.mjs, site/config/demo-panel.json
   and site/scripts/example-kit/kit.js. Demo only: a real page answers these requests from its own server. */
(function () {
'use strict';
// Um host para simai.admin-navigation-port over data/navigation.json.
//
// O que um administrador da Larena responderia, mantido na memória: o site que o administrador trabalha
// no perfil, o menu é desenhado, o layout de cada perfil com sua
// revisão, favoritos por site e para a instalação, o tema da pessoa e
// linguagem, e quais notificações são lidas. O componente não guarda nada; este
// é onde o estado do menu vive, e o kit de conformidade é conduzido através dele
// by scripts/check-polygon.mjs.
//
// Cenários de pé um aplicação até a maneira que o kit precisa para atender a ele:
//   - um administrador que pode alterar todos os perfis;
//   editor -- pode manter um perfil pessoal, pode não tocar os compartilhados;
//   indisponível - a aplicação não responde de forma alguma;
//   one-shared   -- only one shared profile exists, so it cannot be removed.
//
// Atividade em segundo plano (porta 1.2.0, recurso `activity`: activity.load,
// activity.retry, activity.cancel) é respondida a partir de data.activity.runs quando a
// host is stood up with that capability, as scripts/check-polygon.mjs does.
// As capacidades padrão o deixam de fora e a aplicação ainda afirma 1.0.0 para o
// nas páginas do polígono: essas páginas não desenham nenhum indicador de atividade, então o
// O menu é preenchido pelo mesmo host com o qual foi aceito.

const ALL_CAPABILITIES = [
  'favourites', 'menu-profiles', 'notifications', 'preferences', 'search', 'sign-out', 'site-switch',
];

const PAGE_SIZE = 20;

const copy = (value) => JSON.parse(JSON.stringify(value));

const refused = (reason) => ({ answer: 'refused', reason });
const unavailable = (reason = 'The host is not answering.') => ({ answer: 'unavailable', reason });

/**
 * @param {{
 *   data: any,
 *   capabilities?: string[],
 *   scenario?: 'default' | 'editor' | 'unavailable' | 'one-shared',
 *   current?: string | null,
 * }} options
 */
function createNavigationHost({ data, capabilities = ALL_CAPABILITIES, scenario = 'default', current = null }) {
  const offered = new Set(capabilities);
  const sites = new Map(data.sites.map((site) => [site.key, site]));
  const rights = scenario === 'editor'
    ? { edit_personal: true, edit_shared: false, create_shared: false }
    : { edit_personal: true, edit_shared: true, create_shared: true };

  let profiles = scenario === 'one-shared'
    ? copy(data.profiles.filter((profile) => profile.key === 'regular' || profile.kind === 'personal'))
    : copy(data.profiles);
  if (scenario === 'one-shared') {
    profiles = profiles.map((profile) => (profile.key === 'regular' ? { ...profile, key: 'only', label: 'Compartilhado' } : profile));
  }
  const layouts = new Map(Object.entries(copy(data.layouts)));
  if (scenario === 'one-shared') layouts.set('only', layouts.get('regular'));
  const revisions = new Map(profiles.map((profile) => [profile.key, `${profile.key[0]}1`]));

  const state = {
    site: data.current_site,
    profile: scenario === 'one-shared' ? 'only' : data.current_profile,
    // Locais marcados com estrela na forma {key, label, href}. Os favoritos ficam na
    // cabeça de qualquer página e um registro ou uma lista pesquisada não é uma linha de menu.
    favourites: new Map(),
    installFavourites: null,
    theme: data.person.theme,
    language: data.person.language,
    compact: data.person.compact,
    read: new Set(data.notifications.filter((item) => !item.unread).map((item) => item.key)),
    runs: copy(data.activity?.runs ?? []),
    nextProfile: 1,
    // A linha da página na tela pertence a; a aplicação sabe qual página é.
    current,
  };

  // ─── Árvore usada para apresentar o site ───

  const rowsOf = (root, site) => {
    if (root.rows === 'storages+data_tail') return [...site.storages, ...data.rows.data_tail];
    const rows = data.rows[root.rows] ?? [];
    return rows.map((row) => (row.key === 'site.open' ? { ...row, href: `https://${site.key}/` } : row));
  };

  const decorate = (row, level) => ({
    key: row.key,
    kind: row.kind,
    level,
    label: row.label ?? null,
    icon: row.icon ?? null,
    href: row.href ?? null,
    attention: row.attention ?? null,
    badge: null,
    shortcut: null,
    own: false,
    hidden: false,
    package_label: row.label ?? null,
    action: row.action ?? null,
  });

  // A árvore dos pacotes, em seguida, o layout do perfil sobre ele: onde uma linha se senta, sua
  // se está escondido, um nome que uma pessoa lhe deu e suas próprias linhas.
  const treeFor = (siteKey, profileKey) => {
    const site = sites.get(siteKey);
    const layout = layouts.get(profileKey) ?? { items: {}, own: [] };
    // As raízes também tomam o layout: sua ordem, se eles estão escondidos, a
    // nome que uma pessoa lhes deu, e raízes que uma pessoa acrescentou.
    const roots = [
      ...data.roots.map((root, index) => ({ root, index })),
      ...layout.own.filter((entry) => entry.parent === null)
        .map((entry) => ({ root: { ...entry, level: 'site', own: true }, index: entry.order })),
    ].map(({ root, index }) => {
      const entry = layout.items[root.key];
      return { root, order: entry ? entry.order : index, entry };
    }).sort((left, right) => left.order - right.order);
    return roots.map(({ root, entry }, rootIndex) => {
      let node = decorate(root, root.level);
      if (root.own) node = { ...node, own: true, package_label: null };
      if (entry) node = { ...node, hidden: entry.hidden, label: entry.label ?? node.label, icon: entry.icon ?? node.icon };
      if (root.kind !== 'root') return node;
      const children = rowsOf(root, site).map((row, index) => ({ row: decorate(row, root.level), index }));
      for (const own of layout.own.filter((entry) => entry.parent === root.key)) {
        children.push({
          row: { ...decorate(own, root.level), own: true, package_label: null },
          index: own.order,
        });
      }
      const placed = children.map(({ row, index }) => {
        const entry = layout.items[row.key];
        if (!entry) return { row, order: index };
        return {
          row: {
            ...row,
            hidden: entry.hidden,
            label: entry.label ?? row.label,
            icon: entry.icon ?? row.icon,
          },
          order: entry.order,
        };
      });
      placed.sort((left, right) => left.order - right.order);
      return { ...node, children: placed.map(({ row }) => row), order: rootIndex };
    }).map(({ order, ...node }) => node);
  };

  // Uma linha estrelada é mostrada com o que a linha diz agora; uma página estrelada que é
  // no row keeps what it was starred with.
  const asFavourite = (row) => ({
    key: row.key, label: row.label, icon: row.icon ?? null, href: row.href, level: row.level,
  });
  const siteFavourites = (siteKey) => {
    if (!state.favourites.has(siteKey)) {
      const tree = treeFor(siteKey, state.profile);
      const rows = tree.flatMap((root) => [root, ...(root.children ?? [])]);
      const keys = sites.get(siteKey).favourites;
      state.favourites.set(siteKey, keys.map((key) => rows.find((row) => row.key === key)).filter(Boolean).map(asFavourite));
    }
    return state.favourites.get(siteKey);
  };
  const installFavourites = () => {
    if (!state.installFavourites) {
      const install = treeFor(data.current_site, state.profile).find((root) => root.level === 'install');
      state.installFavourites = data.install_favourites
        .map((key) => (install.children ?? []).find((row) => row.key === key)).filter(Boolean).map(asFavourite);
    }
    return state.installFavourites;
  };
  // O site é o próprio primeiro, depois o que é compartilhado por cada site (mockup v5).
  const allFavourites = () => [...siteFavourites(state.site), ...installFavourites()];

  const unread = () => data.notifications.filter((item) => item.unread && !state.read.has(item.key)).length;

  const navigation = (sequence = null) => {
    const site = sites.get(state.site);
    return {
      revision: revisions.get(state.profile),
      echo: { site: state.site, profile: state.profile, sequence },
      site: {
        current: { key: site.key, label: site.label, caption: site.caption, mark: site.mark },
        count: offered.has('site-switch') ? data.sites.length : 1,
        manage_href: offered.has('site-switch') ? data.manage_sites_href : null,
      },
      current: state.current,
      items: treeFor(state.site, state.profile),
      favourites: offered.has('favourites') ? allFavourites() : [],
      profiles: { current: state.profile, list: profileList() },
      rights: offered.has('menu-profiles') ? rights : { edit_personal: false, edit_shared: false, create_shared: false },
      person: { ...copy(data.person), theme: state.theme, language: state.language, compact: state.compact },
      notifications: offered.has('notifications') ? { unread: unread() } : null,
    };
  };

  const activityPage = () => copy([
    ...state.runs.filter((run) => run.state === 'running'),
    ...state.runs.filter((run) => run.state !== 'running'),
  ]);

  const sharedCount = () => profiles.filter((profile) => profile.kind === 'shared').length;
  const profileList = () => profiles.map((profile) => ({
    ...profile,
    renamable: profile.kind === 'personal' ? rights.edit_personal : rights.edit_shared,
    removable: profile.kind === 'personal'
      ? rights.edit_personal
      : rights.edit_shared && sharedCount() > 1,
  }));
  const mayEdit = (profile) => (profile.kind === 'shared' ? rights.edit_shared : rights.edit_personal);

  const findRow = (key) => {
    for (const root of treeFor(state.site, state.profile)) {
      if (root.key === key) return root;
      for (const child of root.children ?? []) if (child.key === key) return child;
    }
    return null;
  };

  // ─── Intenções ───

  const handlers = {
    'navigation.load': ({ site, sequence = null }) => {
      if (site !== null && site !== undefined) {
        if (!sites.has(site)) return refused(`Esta pessoa não tem acesso ao site “${site}”.`);
        state.site = site;
      }
      return { answer: 'applied', ...navigation(sequence) };
    },

    'item.open': ({ key }) => {
      const row = findRow(key);
      if (!row) return refused('Esta linha já não está no menu.');
      state.current = key;
      return { answer: 'applied', href: row.href };
    },

    'site.switch': ({ site, sequence = null }) => {
      if (!sites.has(site)) return refused(`Esta pessoa não tem acesso ao site “${site}”.`);
      state.site = site;
      return { answer: 'applied', ...navigation(sequence) };
    },

    'sites.search': ({ query, cursor = null }) => {
      const needle = query.trim().toLowerCase();
      const matched = data.sites.filter((site) => !needle
        || site.label.toLowerCase().includes(needle)
        || (site.caption ?? '').toLowerCase().includes(needle));
      const start = Number(cursor ?? 0);
      const items = matched.slice(start, start + PAGE_SIZE)
        .map(({ key, label, caption, mark }) => ({ key, label, caption, mark }));
      const next = start + PAGE_SIZE < matched.length ? start + PAGE_SIZE : null;
      return { answer: 'applied', echo: { query, cursor }, items, next_cursor: next, total: matched.length };
    },

    'search.query': ({ query, sequence = null }) => {
      const site = sites.get(state.site);
      const needle = query.trim().toLowerCase();
      const rows = treeFor(state.site, state.profile)
        .flatMap((root) => [root, ...(root.children ?? []).map((child) => ({ ...child, root }))])
        .filter((row) => row.kind === 'page' && !row.hidden);
      const result = (row) => ({
        key: row.key, kind: 'page', label: row.label,
        caption: row.root?.label ?? null, icon: row.icon, href: row.href,
      });
      const groups = [];
      if (!needle) {
        const recent = data.search.recent.map((key) => rows.find((row) => row.key === key)).filter(Boolean);
        groups.push({ key: 'recent', label: 'Recentes', items: recent.map(result) });
      } else {
        const go = rows.filter((row) => row.label.toLowerCase().includes(needle));
        if (go.length) {
          groups.push({
            key: 'go', label: 'Ir para', items: go.slice(0, 5).map(result),
            // O resto do grupo, onde há um resto.
            more: go.length > 5 ? { label: 'Todos os resultados', href: `/admin/search?q=${encodeURIComponent(query)}` } : null,
          });
        }
      }
      const actions = data.search.actions.filter((action) => !needle || action.label.toLowerCase().includes(needle));
      if (actions.length) {
        groups.push({
          key: 'actions', label: 'Ações',
          items: actions.map((action) => ({ key: action.key, kind: 'action', label: action.label, caption: action.caption, icon: action.icon, href: null })),
        });
      }
      return { answer: 'applied', echo: { query, scope: `em ${site.label}`, sequence }, groups };
    },

    'search.choose': ({ group, key }) => {
      if (group === 'actions') {
        const action = data.search.actions.find((entry) => entry.key === key);
        if (!action) return refused('Esta ação não está disponível aqui.');
        return { answer: 'applied', href: null, action: action.key };
      }
      const row = findRow(key);
      if (!row) return refused('Este resultado já não está disponível.');
      return { answer: 'applied', href: row.href };
    },

    'favourite.toggle': ({ key, on, label, icon = null, href }) => {
      const row = findRow(key);
      let place = row ? asFavourite(row) : null;
      if (!place) {
        // Uma página que não é uma linha: ela vem com o que mostrar para ela, ou é
        // Não há nada que a aplicação possa manter.
        const already = allFavourites().find((entry) => entry.key === key);
        if (!on && already) place = already;
        else if (label && href) place = { key, label, icon, href, level: 'site' };
        else return refused('Escolha uma linha do menu ou uma página com rótulo e endereço.');
      }
      const list = place.level === 'install' ? installFavourites() : siteFavourites(state.site);
      const at = list.findIndex((entry) => entry.key === key);
      if (on && at < 0) list.push(place);
      if (!on && at >= 0) list.splice(at, 1);
      return { answer: 'applied', favourites: allFavourites() };
    },

    'view.profile': ({ profile }) => {
      if (!profiles.some((entry) => entry.key === profile)) return refused(`O perfil “${profile}” não existe.`);
      state.profile = profile;
      return { answer: 'applied', navigation: navigation() };
    },

    'view.create': ({ label, shared, from }) => {
      if (shared && !rights.create_shared) return refused('Somente administradores podem criar perfis compartilhados.');
      if (!shared && profiles.some((entry) => entry.kind === 'personal')) {
        return refused('Cada pessoa pode ter um perfil pessoal.');
      }
      if (!layouts.has(from)) return refused(`O perfil de origem “${from}” não existe.`);
      const key = `profile-${state.nextProfile++}`;
      profiles.push({ key, label, kind: shared ? 'shared' : 'personal' });
      layouts.set(key, copy(layouts.get(from)));
      revisions.set(key, `${key}-1`);
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() } };
    },

    'view.rename': ({ profile, label }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`O perfil “${profile}” não existe.`);
      if (!mayEdit(found)) return refused('Você não pode renomear este perfil.');
      found.label = label;
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() } };
    },

    'view.delete': ({ profile }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`O perfil “${profile}” não existe.`);
      if (!mayEdit(found)) return refused('Você não pode excluir este perfil.');
      if (found.kind === 'shared' && sharedCount() === 1) {
        return refused('O site precisa manter um perfil compartilhado para quem ainda não criou um perfil pessoal.');
      }
      profiles = profiles.filter((entry) => entry.key !== profile);
      layouts.delete(profile);
      if (state.profile === profile) state.profile = profiles.find((entry) => entry.kind === 'shared').key;
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() }, navigation: navigation() };
    },

    'view.save': ({ profile, revision, layout }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`O perfil “${profile}” não existe.`);
      if (!mayEdit(found)) return refused('Somente administradores podem alterar perfis compartilhados.');
      if (revision !== revisions.get(profile)) {
        return { answer: 'conflict', revision: revisions.get(profile), layout: copy(layouts.get(profile)) };
      }
      layouts.set(profile, copy(layout));
      const next = `${profile[0]}${Number(String(revision).replace(/\D/gu, '') || 1) + 1}`;
      revisions.set(profile, next);
      return { answer: 'applied', revision: next };
    },

    'view.reset': ({ profile, revision }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`O perfil “${profile}” não existe.`);
      if (!mayEdit(found)) return refused('Somente administradores podem alterar perfis compartilhados.');
      if (revision !== revisions.get(profile)) {
        return { answer: 'conflict', revision: revisions.get(profile), layout: copy(layouts.get(profile)) };
      }
      layouts.set(profile, { schema_version: 1, items: {}, own: [] });
      const next = `${profile[0]}${Number(String(revision).replace(/\D/gu, '') || 1) + 1}`;
      revisions.set(profile, next);
      return { answer: 'applied', revision: next, navigation: navigation() };
    },

    'preference.theme': ({ theme }) => {
      if (!['light', 'dark', 'system'].includes(theme)) return refused(`O tema “${theme}” não é válido.`);
      state.theme = theme;
      return { answer: 'applied', theme };
    },

    'preference.language': ({ language }) => {
      if (!data.person.languages.some((entry) => entry.code === language)) {
        return refused(`O painel administrativo não está disponível em “${language}”.`);
      }
      state.language = language;
      // Este aplicação não desenha nada em um servidor, então nada de seu próprio precisa de um
      // Um host com texto renderizado por servidor responderia verdadeiro.
      return { answer: 'applied', language, reload: false };
    },

    'preference.compact': ({ compact }) => {
      state.compact = Boolean(compact);
      return { answer: 'applied', compact: state.compact };
    },

    'notifications.load': () => {
      const groups = data.notification_groups.map((group) => ({
        key: group.key,
        label: group.label,
        items: data.notifications
          .filter((item) => item.group === group.key)
          .map(({ group: _group, ...item }) => ({ ...item, unread: item.unread && !state.read.has(item.key) })),
      })).filter((group) => group.items.length);
      return {
        answer: 'applied', groups, unread: unread(),
        settings_href: data.notifications_settings_href,
        // Uma página contém todos eles aqui; um host com mais respostas um cursor.
        next_cursor: null,
      };
    },

    'notifications.read': ({ keys = [], all }) => {
      const known = new Set(data.notifications.map((item) => item.key));
      const unknown = keys.filter((key) => !known.has(key));
      if (unknown.length) return refused(`A notificação “${unknown[0]}” não existe.`);
      for (const item of data.notifications) if (all || keys.includes(item.key)) state.read.add(item.key);
      return { answer: 'applied', unread: unread() };
    },

    'session.sign-out': () => ({ answer: 'applied', href: '/admin/login' }),

    // O que é executado em segundo plano: correndo os primeiros, cada um com seu estado.
    'activity.load': () => ({ answer: 'applied', runs: activityPage() }),

    // A repetição é o pedido da pessoa em uma corrida que falhou ou foi cancelada; o
    // A aplicação começa de novo desde o início.
    'activity.retry': ({ id }) => {
      const run = state.runs.find((item) => item.id === id);
      if (!run) return refused(`A execução “${id}” não existe.`);
      if (!['failed', 'cancelled'].includes(run.state) || !run.retryable) {
        return refused(`Não é possível reiniciar “${run.label}” agora.`);
      }
      Object.assign(run, { state: 'running', value: run.total ? 0 : null, text: null });
      return { answer: 'applied', runs: activityPage() };
    },

    // O cancelamento é o pedido da pessoa em uma corrida; a aplicação o interrompe.
    'activity.cancel': ({ id }) => {
      const run = state.runs.find((item) => item.id === id);
      if (!run) return refused(`A execução “${id}” não existe.`);
      if (run.state !== 'running' || !run.cancelable) return refused(`Não é possível interromper “${run.label}” agora.`);
      Object.assign(run, { state: 'cancelled', text: null });
      return { answer: 'applied', runs: activityPage() };
    },
  };

  // A qual capacidade cada intenção pertence; uma intenção fora de cada capacidade
  // is always offered.
  const capabilityOf = {
    'site.switch': 'site-switch', 'sites.search': 'site-switch',
    'search.query': 'search', 'search.choose': 'search',
    'favourite.toggle': 'favourites',
    'view.profile': 'menu-profiles', 'view.create': 'menu-profiles', 'view.rename': 'menu-profiles',
    'view.delete': 'menu-profiles', 'view.save': 'menu-profiles', 'view.reset': 'menu-profiles',
    'preference.theme': 'preferences', 'preference.language': 'preferences', 'preference.compact': 'preferences',
    'notifications.load': 'notifications', 'notifications.read': 'notifications',
    'session.sign-out': 'sign-out',
    'activity.load': 'activity', 'activity.retry': 'activity', 'activity.cancel': 'activity',
  };

  return {
    port: 'simai.admin-navigation-port',
    version: '1.0.0',
    capabilities: [...offered].sort(),
    /** O que o componente leria no connect. */
    navigation: () => navigation(),
    async raise(intent, payload = {}) {
      if (scenario === 'unavailable') return unavailable();
      const handler = handlers[intent];
      if (!handler) return refused(`A aplicação não atende à solicitação “${intent}”.`);
      const capability = capabilityOf[intent];
      if (capability && !offered.has(capability)) {
        return unavailable(`This host does not offer ${capability}.`);
      }
      return handler(payload);
    },
  };
}

const DATA = {"schema":"ui-admin.navigation.v1","summary":"Demo data of the site examples: a server panel with three servers, as the admin menu showcase the owner approved draws it. Not a product contract; a real page answers from its own server.","roots":[{"key":"sites","kind":"page","label":"Sites","icon":"language","href":"#/sites","level":"site"},{"key":"db","kind":"page","label":"Bancos de dados","icon":"database","href":"#/db","level":"site"},{"key":"history","kind":"page","label":"Histórico","icon":"history","href":"#/history","level":"site"},{"key":"users","kind":"page","label":"Usuários","icon":"group","href":"#/users","level":"install"},{"key":"server","kind":"root","level":"install","label":"Servidor","icon":"dns","rows":"server_rows"},{"key":"panel","kind":"root","level":"install","label":"Configurações do painel","icon":"settings","rows":"panel_rows"}],"rows":{"server_rows":[{"key":"srv.overview","kind":"page","label":"Visão geral","icon":"monitoring","href":"#/srv.overview"},{"key":"srv.dns","kind":"page","label":"DNS-zonas","icon":"lan","href":"#/srv.dns"},{"key":"srv.security","kind":"page","label":"Segurança","icon":"shield","href":"#/srv.security"},{"key":"srv.services","kind":"page","label":"Serviços","icon":"settings_applications","href":"#/srv.services"},{"key":"srv.firewall","kind":"page","label":"Firewall","icon":"local_fire_department","href":"#/srv.firewall"},{"key":"srv.software","kind":"page","label":"Programas e atualizações","icon":"system_update","href":"#/srv.software","attention":{"tone":"info","label":"3"}},{"key":"srv.backups","kind":"page","label":"Armazenamento de backups","icon":"backup","href":"#/srv.backups"},{"key":"srv.php","kind":"page","label":"PHP","icon":"code","href":"#/srv.php"}],"panel_rows":[{"key":"panel.general","kind":"page","label":"Geral","icon":"tune","href":"#/panel.general"},{"key":"panel.access","kind":"page","label":"Acesso","icon":"key","href":"#/panel.access"},{"key":"panel.notify","kind":"page","label":"Notificações","icon":"notifications","href":"#/panel.notify"},{"key":"panel.license","kind":"page","label":"Licença","icon":"verified","href":"#/panel.license"}]},"sites":[{"key":"srv1.larena.cloud","label":"srv1.larena.cloud","caption":"Servidor · São Paulo","mark":"L","storages":[],"favourites":[]},{"key":"srv2.larena.cloud","label":"srv2.larena.cloud","caption":"Servidor · Frankfurt","mark":"F","storages":[],"favourites":[]},{"key":"stage.larena.cloud","label":"stage.larena.cloud","caption":"Servidor de teste","mark":null,"storages":[],"favourites":[]}],"current_site":"srv1.larena.cloud","manage_sites_href":"#/servers","install_favourites":["srv.firewall","panel.notify"],"profiles":[{"key":"everyone","label":"Para todos","kind":"shared"},{"key":"ops","label":"Operadores","kind":"shared"},{"key":"personal","label":"Pessoal","kind":"personal"}],"current_profile":"personal","layouts":{"everyone":{"schema_version":1,"items":{},"own":[]},"ops":{"schema_version":1,"items":{"history":{"parent":null,"order":2,"hidden":true,"label":null,"icon":null}},"own":[]},"personal":{"schema_version":1,"items":{},"own":[]}},"person":{"name":"Super User","email":"admin@example.com","role":"Administrador","avatar":null,"links":[{"key":"profile","label":"Perfil","icon":"badge","href":"#/profile.profile"},{"key":"security","label":"Segurança de acesso","icon":"shield_lock","href":"#/profile.security"},{"key":"sessions","label":"Sessões ativas","icon":"devices","href":"#/profile.sessions"},{"key":"shortcuts","label":"Atalhos de teclado","icon":"keyboard","href":"#/profile.shortcuts"},{"key":"help","label":"Ajuda","icon":"help","href":"https://docs.simai.ru/"}],"theme":"system","language":"pt-BR","compact":true,"languages":[{"code":"pt-BR","native":"Português (Brasil)","english":"Brazilian Portuguese"},{"code":"en","native":"English","english":"English"},{"code":"zh","native":"中文","english":"Chinese"},{"code":"es","native":"Español","english":"Spanish"},{"code":"pt","native":"Português","english":"Portuguese"},{"code":"de","native":"Deutsch","english":"German"},{"code":"fr","native":"Français","english":"French"},{"code":"it","native":"Italiano","english":"Italian"},{"code":"ja","native":"日本語","english":"Japanese"},{"code":"ko","native":"한국어","english":"Korean"},{"code":"ar","native":"العربية","english":"Arabic"}]},"notification_groups":[{"key":"today","label":"Hoje"},{"key":"yesterday","label":"Ontem"}],"notifications":[{"key":"n1","group":"today","level":"warning","object":"srv1.larena.cloud","title":"O certificado vence em 7 dias","body":"Renove em Segurança.","when":"10:42","unread":true,"icon":"verified_user","href":"#/srv.security"},{"key":"n2","group":"today","level":"error","object":"stage.larena.cloud","title":"Falha no backup: o armazenamento não respondeu","body":null,"when":"03:10","unread":true,"icon":"backup","href":"#/srv.backups"},{"key":"n3","group":"today","level":"info","object":"srv1.larena.cloud","title":"Atualização disponível PHP 8.4","body":null,"when":"09:15","unread":true,"icon":"system_update","href":"#/srv.software"},{"key":"n4","group":"today","level":"success","object":"simai.ru","title":"Backup concluído, 1,2 GB","body":null,"when":"03:00","unread":false,"icon":"backup","href":"#/srv.backups"},{"key":"n5","group":"today","level":"info","object":"srv1.larena.cloud","title":"Serviço de e-mail reiniciado","body":null,"when":"02:40","unread":false,"icon":"settings_applications","href":"#/srv.services"},{"key":"n6","group":"yesterday","level":"error","object":"srv2.larena.cloud","title":"O servidor não respondeu","resolved":"voltou a responder às 09:11, interrupção de 9 minutos","body":null,"when":"09:02","unread":false,"icon":"dns","href":"#/srv.overview"},{"key":"n7","group":"yesterday","level":"info","object":"Usuários","title":"Acesso em um novo dispositivo: Chrome, macOS","body":null,"when":"18:20","unread":false,"icon":"shield","href":"#/profile.sessions"}],"notifications_settings_href":"#/panel.notify","search":{"recent":["srv.services","srv.firewall","sites","db"],"actions":[{"key":"site.create","label":"Criar site…","caption":"neste servidor","icon":"add"},{"key":"theme.toggle","label":"Alterar tema","caption":"Claro / escuro","icon":"dark_mode"},{"key":"site.choose","label":"Trocar de servidor…","caption":null,"icon":"swap_horiz"}]}};

// O lado de demonstração dos exemplos ao vivo do site, como window.AdminDemo. Uma página real
// responde aos mesmos pedidos de seu próprio servidor; aqui um host mantido na memória
// (createNavigationHost acima, o próprio host de demonstração do repositório).
//
//   AdminDemo.host({current, context, capabilities})  um objeto de porta: {port, version, capabilities, raise}
//   AdminDemo.serve(host) entrega o porta a cada componente definido que o pede
//   AdminDemo.notices() as notificações de demonstração como itens (para uma lista sem porta)
//   AdminDemo.runs(kind)     background runs: 'two', 'failed', 'done-failed', 'none'
//   AdminDemo.log(text) escreve uma linha no elemento [data-log] do exemplo
// Copy() vem do host acima.

const log = (text) => {
  const line = document.querySelector('[data-log]');
  if (line) line.textContent = text;
};

// Cada link dos dados de demonstração é um fragmento (#/srv.dns). Em um exemplo
// um fragmento resolve contra o endereço base do quadro e carrega
// outra página no quadro, então um clique em um permanece aqui e é dito em
// Em vez disso, a linha de log do exemplo. Um componente que lida com um clique em si
// já o fez: este corre por último, na janela.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node instanceof Element && node.tagName === 'A');
  const href = link?.getAttribute('href') ?? '';
  if (!href.startsWith('#')) return;
  event.preventDefault();
  if (href.length > 1) log(`Navegação: ${href.slice(1)}`);
});

// Menu do objeto exibido em uma página (porta 1.1.0, campo `context`): a
// Página do painel do servidor de um servidor.
const SERVER_CONTEXT = {
  title: 'srv1.larena.cloud',
  subtitle: 'São Paulo · Ubuntu 24.04',
  status: {text: 'Em funcionamento', status: 'success'},
  back: {label: 'Todos os servidores', href: '#/servers'},
  groups: [
    {label: null, items: [
      {key: 'srv1.overview', label: 'Visão geral', href: '#/srv1/overview', icon: 'monitoring'},
      {key: 'srv1.sites', label: 'Sites', href: '#/srv1/sites', icon: 'language'},
      {key: 'srv1.backups', label: 'Backups', href: '#/srv1/backups', icon: 'backup', badge: {text: '1', status: 'error'}},
    ]},
    {label: 'Mais opções', items: [
      {key: 'srv1.php', label: 'PHP e servidor web', href: '#/srv1/php', icon: 'code'},
      {key: 'srv1.firewall', label: 'Firewall', href: '#/srv1/firewall', icon: 'local_fire_department'},
    ]},
  ],
  current: 'srv1.overview',
};

const host = ({current = null, context = false, capabilities} = {}) => {
  const inner = createNavigationHost({data: copy(DATA), current, ...(capabilities ? {capabilities} : {})});
  return {
    port: inner.port,
    version: '1.1.0',
    capabilities: inner.capabilities,
    async raise(intent, payload = {}) {
      const answer = await inner.raise(intent, payload);
      if (intent === 'navigation.load' && context && answer.answer === 'applied') {
        return {...answer, context: copy(SERVER_CONTEXT)};
      }
      return answer;
    },
  };
};

const OWNERS = new Set(['admin-menu', 'admin-notifications']);
const serve = (port) => {
  addEventListener('sf-host-port-request', (event) => {
    const detail = event.detail;
    if (!detail?.component || !OWNERS.has(detail.context?.owner)) return;
    (detail.component.connectPort ?? detail.component.setHostPort)?.call(detail.component, {port});
  });
  const hand = (selector, tag) => customElements.whenDefined(tag).then(() => {
    for (const element of document.querySelectorAll(selector)) element.connectPort?.({port});
  });
  hand('sf-admin-menu', 'sf-admin-menu');
  hand('sf-admin-notifications', 'sf-admin-notifications');
  return port;
};

const notices = () => DATA.notifications.map(({group, ...item}) => ({
  ...item,
  group,
  'group-label': DATA.notification_groups.find((one) => one.key === group)?.label ?? group,
}));

const RUNS = {
  two: [
    {id: 'r1', label: 'Backup srv1.larena.cloud', state: 'running', value: 42, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: 'Atualização PHP em stage', state: 'running', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  failed: [
    {id: 'r1', label: 'Backup srv1.larena.cloud', state: 'running', value: 42, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: 'Atualização PHP em stage', state: 'failed', text: 'O repositório de pacotes não respondeu.', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  'done-failed': [
    {id: 'r1', label: 'Backup srv1.larena.cloud', state: 'done', value: 100, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: 'Atualização PHP em stage', state: 'failed', text: 'O repositório de pacotes não respondeu.', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  none: [],
};
const runs = (kind = 'two') => copy(RUNS[kind] ?? RUNS.two);

window.AdminDemo = {host, serve, notices, runs, log, data: () => copy(DATA)};
})();
