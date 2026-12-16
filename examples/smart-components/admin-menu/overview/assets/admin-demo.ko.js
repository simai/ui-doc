/* Written by site/scripts/build-examples.mjs from src/ports/navigation-host.mjs, site/config/demo-panel.json
   and site/scripts/example-kit/kit.js. Demo only: a real page answers these requests from its own server. */
(function () {
'use strict';
// data/navigation.json를 이용하는 simai.admin-navigation-port의 호스트입니다.
//
// Larena 관리자 화면의 응답을 메모리에 보관한
// 예제입니다. 관리자의 현재 사이트, 메뉴 프로필,
// 프로필별 배치와 리비전, 사이트별 및 설치
// 전체의 즐겨찾기, 테마, 언어, 읽은 알림을 관리합니다.
// 컴포넌트가 상태를 저장하지 않으며 호스트가 상태를 유지합니다.
// 적합성 검증 세트는 scripts/check-polygon.mjs로 이 호스트를 사용합니다.
//
// 검증 세트는 시나리오에 따라 호스트를 구성합니다.
// default는 모든 프로필을 변경할 수 있는 관리자입니다.
// editor는 개인 프로필만 저장하고 공용 프로필을 변경할
// 수 없습니다. unavailable에서는 호스트가 응답하지 않습니다. one-shared에서는
// 공용 프로필이 하나만 있어 제거할 수 없습니다.
//
// 백그라운드 작업(포트 1.2.0, 기능 `activity`의
// activity.load, activity.retry, activity.cancel)에는 scripts/check-polygon.mjs처럼 기능을
// 켠 호스트의 data.activity.runs로 응답합니다. 기본 기능에는
// 이를 포함하지 않습니다. 테스트 페이지는 작업
// 표시기를 그리지 않으므로 메뉴에 포트 1.0.0을
// 선언한 호스트로 이전과 같은 조건을 검증합니다.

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
    profiles = profiles.map((profile) => (profile.key === 'regular' ? { ...profile, key: 'only', label: '일반적인' } : profile));
  }
  const layouts = new Map(Object.entries(copy(data.layouts)));
  if (scenario === 'one-shared') layouts.set('only', layouts.get('regular'));
  const revisions = new Map(profiles.map((profile) => [profile.key, `${profile.key[0]}1`]));

  const state = {
    site: data.current_site,
    profile: scenario === 'one-shared' ? 'only' : data.current_profile,
    // 페이지 헤더 어디에서든 별표를 누를 수 있으며 레코드나 검색 목록은
    // 메뉴 행이 아닐 수 있으므로, 호스트는 즐겨찾기 위치를 객체로 보관합니다.
    favourites: new Map(),
    installFavourites: null,
    theme: data.person.theme,
    language: data.person.language,
    compact: data.person.compact,
    read: new Set(data.notifications.filter((item) => !item.unread).map((item) => item.key)),
    runs: copy(data.activity?.runs ?? []),
    nextProfile: 1,
    // 현재 화면의 페이지가 속한 행입니다. 현재 페이지는 호스트가 알고 있습니다.
    current,
  };

  // ─── 사이트 메뉴를 구성하는 트리 ───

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

  // 패키지의 트리 위에 프로필 배치를 적용합니다. 행의 위치와
  // 순서, 숨김 여부, 사용자가 지정한 이름과 자체 행을 반영합니다.
  const treeFor = (siteKey, profileKey) => {
    const site = sites.get(siteKey);
    const layout = layouts.get(profileKey) ?? { items: {}, own: [] };
    // 루트에도 배치를 적용합니다. 순서, 숨김 여부,
    // 사용자가 지정한 이름과 추가한 루트를 반영합니다.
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

  // 즐겨찾기에 추가된 행은 현재 정보를 표시합니다. 행이
  // 없는 페이지를 즐겨찾기에 추가했다면 당시의 표시 정보를 유지합니다.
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
  // 사이트 전용 항목을 먼저, 모든 사이트의 공통 항목을 다음에 둡니다(디자인 시안 v5).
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

  // ─── 처리할 의도 ───

  const handlers = {
    'navigation.load': ({ site, sequence = null }) => {
      if (site !== null && site !== undefined) {
        if (!sites.has(site)) return refused(`No site «${site}» is within this person's reach.`);
        state.site = site;
      }
      return { answer: 'applied', ...navigation(sequence) };
    },

    'item.open': ({ key }) => {
      const row = findRow(key);
      if (!row) return refused('That row is no longer in the menu.');
      state.current = key;
      return { answer: 'applied', href: row.href };
    },

    'site.switch': ({ site, sequence = null }) => {
      if (!sites.has(site)) return refused(`No site «${site}» is within this person's reach.`);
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
        groups.push({ key: 'recent', label: '최근의', items: recent.map(result) });
      } else {
        const go = rows.filter((row) => row.label.toLowerCase().includes(needle));
        if (go.length) {
          groups.push({
            key: 'go', label: '지나가는', items: go.slice(0, 5).map(result),
            // 그룹에 남은 항목이 있으면 이어서 표시합니다.
            more: go.length > 5 ? { label: '모든 결과', href: `/admin/search?q=${encodeURIComponent(query)}` } : null,
          });
        }
      }
      const actions = data.search.actions.filter((action) => !needle || action.label.toLowerCase().includes(needle));
      if (actions.length) {
        groups.push({
          key: 'actions', label: '작업',
          items: actions.map((action) => ({ key: action.key, kind: 'action', label: action.label, caption: action.caption, icon: action.icon, href: null })),
        });
      }
      return { answer: 'applied', echo: { query, scope: `(없음) ${site.label}`, sequence }, groups };
    },

    'search.choose': ({ group, key }) => {
      if (group === 'actions') {
        const action = data.search.actions.find((entry) => entry.key === key);
        if (!action) return refused('That action is not offered here.');
        return { answer: 'applied', href: null, action: action.key };
      }
      const row = findRow(key);
      if (!row) return refused('That result is no longer there.');
      return { answer: 'applied', href: row.href };
    },

    'favourite.toggle': ({ key, on, label, icon = null, href }) => {
      const row = findRow(key);
      let place = row ? asFavourite(row) : null;
      if (!place) {
        // 메뉴 행이 아닌 페이지는 표시할 데이터를 함께 전달해야
        // 합니다. 데이터가 없으면 호스트가 이를 저장할 수 없습니다.
        const already = allFavourites().find((entry) => entry.key === key);
        if (!on && already) place = already;
        else if (label && href) place = { key, label, icon, href, level: 'site' };
        else return refused('That place is neither a menu row nor a page given with its label and address.');
      }
      const list = place.level === 'install' ? installFavourites() : siteFavourites(state.site);
      const at = list.findIndex((entry) => entry.key === key);
      if (on && at < 0) list.push(place);
      if (!on && at >= 0) list.splice(at, 1);
      return { answer: 'applied', favourites: allFavourites() };
    },

    'view.profile': ({ profile }) => {
      if (!profiles.some((entry) => entry.key === profile)) return refused(`There is no profile «${profile}».`);
      state.profile = profile;
      return { answer: 'applied', navigation: navigation() };
    },

    'view.create': ({ label, shared, from }) => {
      if (shared && !rights.create_shared) return refused('Shared profiles are made by an administrator.');
      if (!shared && profiles.some((entry) => entry.kind === 'personal')) {
        return refused('A person has one personal profile.');
      }
      if (!layouts.has(from)) return refused(`There is no profile «${from}» to start from.`);
      const key = `profile-${state.nextProfile++}`;
      profiles.push({ key, label, kind: shared ? 'shared' : 'personal' });
      layouts.set(key, copy(layouts.get(from)));
      revisions.set(key, `${key}-1`);
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() } };
    },

    'view.rename': ({ profile, label }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`There is no profile «${profile}».`);
      if (!mayEdit(found)) return refused('This profile is not yours to rename.');
      found.label = label;
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() } };
    },

    'view.delete': ({ profile }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`There is no profile «${profile}».`);
      if (!mayEdit(found)) return refused('This profile is not yours to remove.');
      if (found.kind === 'shared' && sharedCount() === 1) {
        return refused('The last shared profile stays: a site with none has nothing for a person who has made none of their own.');
      }
      profiles = profiles.filter((entry) => entry.key !== profile);
      layouts.delete(profile);
      if (state.profile === profile) state.profile = profiles.find((entry) => entry.kind === 'shared').key;
      return { answer: 'applied', profiles: { current: state.profile, list: profileList() }, navigation: navigation() };
    },

    'view.save': ({ profile, revision, layout }) => {
      const found = profiles.find((entry) => entry.key === profile);
      if (!found) return refused(`There is no profile «${profile}».`);
      if (!mayEdit(found)) return refused('Shared profiles are changed by an administrator.');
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
      if (!found) return refused(`There is no profile «${profile}».`);
      if (!mayEdit(found)) return refused('Shared profiles are changed by an administrator.');
      if (revision !== revisions.get(profile)) {
        return { answer: 'conflict', revision: revisions.get(profile), layout: copy(layouts.get(profile)) };
      }
      layouts.set(profile, { schema_version: 1, items: {}, own: [] });
      const next = `${profile[0]}${Number(String(revision).replace(/\D/gu, '') || 1) + 1}`;
      revisions.set(profile, next);
      return { answer: 'applied', revision: next, navigation: navigation() };
    },

    'preference.theme': ({ theme }) => {
      if (!['light', 'dark', 'system'].includes(theme)) return refused(`«${theme}» is not a theme.`);
      state.theme = theme;
      return { answer: 'applied', theme };
    },

    'preference.language': ({ language }) => {
      if (!data.person.languages.some((entry) => entry.code === language)) {
        return refused(`The admin is not offered in «${language}».`);
      }
      state.language = language;
      // 이 호스트는 서버에서 렌더링하지 않으므로 다시 로드할 콘텐츠가
      // 없습니다. 서버에서 렌더링한 텍스트가 있는 호스트는 true를 반환합니다.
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
        // 여기서는 전체 항목을 한 페이지에 담습니다. 결과가 더 많은 호스트는 커서를 반환합니다.
        next_cursor: null,
      };
    },

    'notifications.read': ({ keys = [], all }) => {
      const known = new Set(data.notifications.map((item) => item.key));
      const unknown = keys.filter((key) => !known.has(key));
      if (unknown.length) return refused(`No notification «${unknown[0]}».`);
      for (const item of data.notifications) if (all || keys.includes(item.key)) state.read.add(item.key);
      return { answer: 'applied', unread: unread() };
    },

    'session.sign-out': () => ({ answer: 'applied', href: '/admin/login' }),

    // 백그라운드 작업을 상태와 함께 표시합니다. 실행 중인 작업을 먼저 배치합니다.
    'activity.load': () => ({ answer: 'applied', runs: activityPage() }),

    // 실패 또는 취소된 작업에서 ‘다시
    // 시도’를 누르면 호스트가 처음부터 실행합니다.
    'activity.retry': ({ id }) => {
      const run = state.runs.find((item) => item.id === id);
      if (!run) return refused(`No run «${id}».`);
      if (!['failed', 'cancelled'].includes(run.state) || !run.retryable) {
        return refused(`«${run.label}» cannot be started again now.`);
      }
      Object.assign(run, { state: 'running', value: run.total ? 0 : null, text: null });
      return { answer: 'applied', runs: activityPage() };
    },

    // 실행 중인 작업을 사용자가 취소하면 호스트가 작업을 중단합니다.
    'activity.cancel': ({ id }) => {
      const run = state.runs.find((item) => item.id === id);
      if (!run) return refused(`No run «${id}».`);
      if (run.state !== 'running' || !run.cancelable) return refused(`«${run.label}» cannot be stopped now.`);
      Object.assign(run, { state: 'cancelled', text: null });
      return { answer: 'applied', runs: activityPage() };
    },
  };

  // 각 의도가 속한 기능을 지정합니다. 특정
  // 기능에 속하지 않는 의도는 항상 제공합니다.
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
    /** What the component would read on connect. */
    navigation: () => navigation(),
    async raise(intent, payload = {}) {
      if (scenario === 'unavailable') return unavailable();
      const handler = handlers[intent];
      if (!handler) return refused(`This host does not answer «${intent}».`);
      const capability = capabilityOf[intent];
      if (capability && !offered.has(capability)) {
        return unavailable(`This host does not offer ${capability}.`);
      }
      return handler(payload);
    },
  };
}

const DATA = {"schema":"ui-admin.navigation.v1","summary":"Demo data of the site examples: a server panel with three servers, as the admin menu showcase the owner approved draws it. Not a product contract; a real page answers from its own server.","roots":[{"key":"sites","kind":"page","label":"사이트","icon":"language","href":"#/sites","level":"site"},{"key":"db","kind":"page","label":"데이터베이스","icon":"database","href":"#/db","level":"site"},{"key":"history","kind":"page","label":"기록","icon":"history","href":"#/history","level":"site"},{"key":"users","kind":"page","label":"사용자","icon":"group","href":"#/users","level":"install"},{"key":"server","kind":"root","level":"install","label":"서버","icon":"dns","rows":"server_rows"},{"key":"panel","kind":"root","level":"install","label":"패널 설정","icon":"settings","rows":"panel_rows"}],"rows":{"server_rows":[{"key":"srv.overview","kind":"page","label":"개요","icon":"monitoring","href":"#/srv.overview"},{"key":"srv.dns","kind":"page","label":"DNS-지역","icon":"lan","href":"#/srv.dns"},{"key":"srv.security","kind":"page","label":"안전성","icon":"shield","href":"#/srv.security"},{"key":"srv.services","kind":"page","label":"서비스","icon":"settings_applications","href":"#/srv.services"},{"key":"srv.firewall","kind":"page","label":"화재","icon":"local_fire_department","href":"#/srv.firewall"},{"key":"srv.software","kind":"page","label":"프로그램 및 업데이트","icon":"system_update","href":"#/srv.software","attention":{"tone":"info","label":"3"}},{"key":"srv.backups","kind":"page","label":"복사본 저장소","icon":"backup","href":"#/srv.backups"},{"key":"srv.php","kind":"page","label":"PHP","icon":"code","href":"#/srv.php"}],"panel_rows":[{"key":"panel.general","kind":"page","label":"일반적인","icon":"tune","href":"#/panel.general"},{"key":"panel.access","kind":"page","label":"접근 권한","icon":"key","href":"#/panel.access"},{"key":"panel.notify","kind":"page","label":"알림","icon":"notifications","href":"#/panel.notify"},{"key":"panel.license","kind":"page","label":"라이선스","icon":"verified","href":"#/panel.license"}]},"sites":[{"key":"srv1.larena.cloud","label":"srv1.larena.cloud","caption":"서버 · 모스크바","mark":"L","storages":[],"favourites":[]},{"key":"srv2.larena.cloud","label":"srv2.larena.cloud","caption":"서버 · 프랑크푸르트","mark":"F","storages":[],"favourites":[]},{"key":"stage.larena.cloud","label":"stage.larena.cloud","caption":"테스트 서버","mark":null,"storages":[],"favourites":[]}],"current_site":"srv1.larena.cloud","manage_sites_href":"#/servers","install_favourites":["srv.firewall","panel.notify"],"profiles":[{"key":"everyone","label":"모든 사람을 위한","kind":"shared"},{"key":"ops","label":"운영자","kind":"shared"},{"key":"personal","label":"개인적으로","kind":"personal"}],"current_profile":"personal","layouts":{"everyone":{"schema_version":1,"items":{},"own":[]},"ops":{"schema_version":1,"items":{"history":{"parent":null,"order":2,"hidden":true,"label":null,"icon":null}},"own":[]},"personal":{"schema_version":1,"items":{},"own":[]}},"person":{"name":"Super User","email":"admin@example.com","role":"관리자","avatar":null,"links":[{"key":"profile","label":"프로필","icon":"badge","href":"#/profile.profile"},{"key":"security","label":"안전 입구","icon":"shield_lock","href":"#/profile.security"},{"key":"sessions","label":"활발한 세션","icon":"devices","href":"#/profile.sessions"},{"key":"shortcuts","label":"뜨거운 키","icon":"keyboard","href":"#/profile.shortcuts"},{"key":"help","label":"도움말","icon":"help","href":"https://docs.simai.ru/"}],"theme":"system","language":"ko","compact":true,"languages":[{"code":"ru","native":"러시아어","english":"Russian"},{"code":"en","native":"English","english":"English"},{"code":"zh","native":"中文","english":"Chinese"},{"code":"es","native":"Español","english":"Spanish"},{"code":"pt","native":"Português","english":"Portuguese"},{"code":"de","native":"Deutsch","english":"German"},{"code":"fr","native":"Français","english":"French"},{"code":"it","native":"Italiano","english":"Italian"},{"code":"ja","native":"日本語","english":"Japanese"},{"code":"ko","native":"한국어","english":"Korean"},{"code":"ar","native":"العربية","english":"Arabic"}]},"notification_groups":[{"key":"today","label":"오늘"},{"key":"yesterday","label":"어제"}],"notifications":[{"key":"n1","group":"today","level":"warning","object":"srv1.larena.cloud","title":"인증서 만료까지 7 일","body":"‘안전’에 해당되는 글 1건».","when":"10:42","unread":true,"icon":"verified_user","href":"#/srv.security"},{"key":"n2","group":"today","level":"error","object":"stage.larena.cloud","title":"복사본이 없음: 저장소가 응답하지 않았습니다.","body":null,"when":"03:10","unread":true,"icon":"backup","href":"#/srv.backups"},{"key":"n3","group":"today","level":"info","object":"srv1.larena.cloud","title":"업데이트가 이용 가능 PHP 8.4","body":null,"when":"09:15","unread":true,"icon":"system_update","href":"#/srv.software"},{"key":"n4","group":"today","level":"success","object":"simai.ru","title":"복사본 준비, 1,2 기가바이트","body":null,"when":"03:00","unread":false,"icon":"backup","href":"#/srv.backups"},{"key":"n5","group":"today","level":"info","object":"srv1.larena.cloud","title":"우편 서비스 재개","body":null,"when":"02:40","unread":false,"icon":"settings_applications","href":"#/srv.services"},{"key":"n6","group":"yesterday","level":"error","object":"srv2.larena.cloud","title":"서버가 응답하지 않았다.","resolved":"다시 응답을 하다 09:11, 휴식 9 분","body":null,"when":"09:02","unread":false,"icon":"dns","href":"#/srv.overview"},{"key":"n7","group":"yesterday","level":"info","object":"사용자","title":"새로운 장치에서 입장: Chrome, macOS","body":null,"when":"18:20","unread":false,"icon":"shield","href":"#/profile.sessions"}],"notifications_settings_href":"#/panel.notify","search":{"recent":["srv.services","srv.firewall","sites","db"],"actions":[{"key":"site.create","label":"사이트 만들기…","caption":"이 서버에서","icon":"add"},{"key":"theme.toggle","label":"주제를 변경","caption":"라이트 / 어둡게","icon":"dark_mode"},{"key":"site.choose","label":"서버를 바꾸기…","caption":null,"icon":"swap_horiz"}]}};

// window.AdminDemo는 사이트의 실행 예제용입니다. 실제 페이지에서는
// 서버가 같은 요청에 응답합니다. 여기서는 위
// createNavigationHost에서 만든 저장소의 예제 호스트가 메모리에서 응답합니다.
//
// AdminDemo.host({current, context, capabilities})는 포트 객체 {port, version,
// capabilities, raise}를 반환합니다. AdminDemo.serve(host)는 요청한 모든 세트
// 컴포넌트에 포트를 전달합니다. AdminDemo.notices()는 포트가 없는 목록에
// 사용할 예제 알림을 반환합니다. AdminDemo.runs(kind)는 ‘two’, ‘failed’, ‘done-failed’,
// ‘none’ 상태의 백그라운드 작업을 반환합니다. AdminDemo.log(text)는 예제의 [data-log]
// 요소에 한 줄을 씁니다. copy()는 위 호스트에서 제공합니다.

const log = (text) => {
  const line = document.querySelector('[data-log]');
  if (line) line.textContent = text;
};

// 예제 데이터의 링크는 모두 프래그먼트(‘#/srv.dns’)입니다. 예제 프레임에서는
// 기본 주소를 기준으로 해석되어 다른 페이지가 프레임 안에
// 열릴 수 있습니다. 따라서 클릭 시 현재 페이지를
// 유지하고 예제 로그에 동작을 표시합니다. 컴포넌트가 자체적으로 처리하는
// 클릭은 먼저 처리하고 이 핸들러는 window에서 마지막으로 실행됩니다.
addEventListener('click', (event) => {
  const link = event.composedPath().find((node) => node instanceof Element && node.tagName === 'A');
  const href = link?.getAttribute('href') ?? '';
  if (!href.startsWith('#')) return;
  event.preventDefault();
  if (href.length > 1) log(`이동: ${href.slice(1)}`);
});

// 페이지가 보여 주는 객체의 메뉴입니다(포트 1.1.0의 `context` 필드).
// 이 예제에서는 서버 패널에서 한 서버의 페이지를 표시합니다.
const SERVER_CONTEXT = {
  title: 'srv1.larena.cloud',
  subtitle: '모스크바 · Ubuntu 24.04',
  status: {text: '작동 중', status: 'success'},
  back: {label: '모든 서버', href: '#/servers'},
  groups: [
    {label: null, items: [
      {key: 'srv1.overview', label: '개요', href: '#/srv1/overview', icon: 'monitoring'},
      {key: 'srv1.sites', label: '사이트', href: '#/srv1/sites', icon: 'language'},
      {key: 'srv1.backups', label: '백업', href: '#/srv1/backups', icon: 'backup', badge: {text: '1', status: 'error'}},
    ]},
    {label: '추가로', items: [
      {key: 'srv1.php', label: 'PHP 그리고 웹 서버', href: '#/srv1/php', icon: 'code'},
      {key: 'srv1.firewall', label: '화재', href: '#/srv1/firewall', icon: 'local_fire_department'},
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
    {id: 'r1', label: '복사본 srv1.larena.cloud', state: 'running', value: 42, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: '업데이트 PHP 대상 stage', state: 'running', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  failed: [
    {id: 'r1', label: '복사본 srv1.larena.cloud', state: 'running', value: 42, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: '업데이트 PHP 대상 stage', state: 'failed', text: '패키지 보관소는 응답하지 않았다..', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  'done-failed': [
    {id: 'r1', label: '복사본 srv1.larena.cloud', state: 'done', value: 100, total: 100, unit: '%', href: '#/srv.backups'},
    {id: 'r2', label: '업데이트 PHP 대상 stage', state: 'failed', text: '패키지 보관소는 응답하지 않았다..', href: '#/srv.software', object: 'stage.larena.cloud'},
  ],
  none: [],
};
const runs = (kind = 'two') => copy(RUNS[kind] ?? RUNS.two);

window.AdminDemo = {host, serve, notices, runs, log, data: () => copy(DATA)};
})();
