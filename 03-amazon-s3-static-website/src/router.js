// Hash-based router. Works on S3 static website hosting with no server rules:
// everything after "#" stays in the browser, so refresh and deep links always
// load index.html and the route is resolved client-side.

export function parseHash(hash = window.location.hash) {
  const raw = hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  const segments = pathPart.split('/').filter(Boolean).map((s) => {
    try { return decodeURIComponent(s); } catch { return s; }
  });
  return { path: '/' + segments.join('/'), segments, query: new URLSearchParams(queryPart) };
}

/** Update the URL without adding a history entry or triggering a re-render. */
export function replaceQuery(path, params) {
  const qs = params.toString();
  const url = `${window.location.pathname}${window.location.search}#${path}${qs ? `?${qs}` : ''}`;
  history.replaceState(history.state, '', url);
}

export function createRouter(routes, { onNavigate } = {}) {
  let lastPath = null;

  function resolve() {
    const route = parseHash();
    if (route.path === '/') {
      // Normalise the root URL to the dashboard without leaving an extra history entry.
      history.replaceState(history.state, '', `${window.location.pathname}${window.location.search}#/dashboard`);
      return resolve();
    }
    const [head, ...rest] = route.segments;
    const handler = routes[head] || routes['*'];
    const samePage = lastPath === route.path;
    lastPath = route.path;
    handler({ ...route, params: rest });
    onNavigate?.({ ...route, head, samePage });
  }

  window.addEventListener('hashchange', resolve);
  return { start: resolve };
}
