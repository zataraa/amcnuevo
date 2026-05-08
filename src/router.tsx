import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
  MouseEvent,
} from 'react';

// ─── Context ────────────────────────────────────────────────────────────────

type RouterCtx = {
  pathname: string;
  basename: string;
  navigate: (to: string) => void;
};

const Ctx = createContext<RouterCtx>({ pathname: '/', basename: '', navigate: () => {} });

// ─── BrowserRouter ───────────────────────────────────────────────────────────

type BrowserRouterProps = { children: ReactNode; basename?: string };

export function BrowserRouter({ children, basename = '' }: BrowserRouterProps) {
  // Normalise basename: strip trailing slash, ensure no trailing slash
  const base = basename === '/' ? '' : basename.replace(/\/$/, '');

  const getPathname = useCallback(() => {
    const full = window.location.pathname || '/';
    // Strip base prefix so internal routes are always relative
    if (base && full.startsWith(base)) {
      return full.slice(base.length) || '/';
    }
    return full;
  }, [base]);

  const [pathname, setPathname] = useState(getPathname);

  const navigate = useCallback((to: string) => {
    const url = base + to;
    window.history.pushState(null, '', url);
    setPathname(to);
    window.scrollTo(0, 0);
  }, [base]);

  useEffect(() => {
    const onPop = () => setPathname(getPathname());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [getPathname]);

  return <Ctx.Provider value={{ pathname, basename: base, navigate }}>{children}</Ctx.Provider>;
}

// ─── Routes / Route ──────────────────────────────────────────────────────────

type RouteProps = { path: string; element: ReactNode };

export function Routes({ children }: { children: ReactNode }) {
  const { pathname } = useContext(Ctx);

  // Collect all <Route> elements and find first match
  const routes: RouteProps[] = [];
  collectRoutes(children, routes);

  for (const r of routes) {
    if (matchPath(r.path, pathname)) return <>{r.element}</>;
  }
  return null;
}

export function Route(_props: RouteProps) {
  // Route is only used as a data node inside Routes; never rendered directly.
  return null;
}

function collectRoutes(node: ReactNode, acc: RouteProps[]) {
  if (!node) return;
  if (Array.isArray(node)) { node.forEach((n) => collectRoutes(n, acc)); return; }
  const el = node as React.ReactElement<RouteProps>;
  if (el && el.props && 'path' in el.props && 'element' in el.props) {
    acc.push({ path: el.props.path, element: el.props.element });
  }
}

function matchPath(pattern: string, pathname: string): boolean {
  if (pattern === '/') return pathname === '/';
  return pathname === pattern || pathname.startsWith(pattern + '/');
}

// ─── Link ────────────────────────────────────────────────────────────────────

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & { to: string };

export function Link({ to, children, onClick, ...rest }: LinkProps) {
  const { navigate } = useContext(Ctx);

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // Let modifier-key clicks open in new tab normally
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClick?.(e);
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

// ─── useLocation ─────────────────────────────────────────────────────────────

export function useLocation() {
  const { pathname, basename } = useContext(Ctx);
  return { pathname, basename };
}
