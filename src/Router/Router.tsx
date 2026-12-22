import React from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { CookieConsentService } from '../services/CookieConsent.service';
import * as PostHog from '../services/PostHog.service';
import { recordPageview } from '../services/SiteMetrics.service';
import MessageTipContainer from '../components/MessageTip/MessageTipContainer.component';
import PortalGuard from '../components/PortalGuard/PortalGuard.component';
import { useLocale, RELEASED_LOCALES } from '../i18n';
import LocaleHtmlAttrs from '../components/LocaleHtmlAttrs/LocaleHtmlAttrs.component';
import { ROUTES, pathForKey, RouteKey } from '../routes.config';
import { RouteLoader } from '../routeLoader';
import { syncCoastalBot } from '../services/CoastalBot.service';
import ChatLauncher from '../components/ChatLauncher/ChatLauncher.component';
import { isPrerender } from '../utils/isPrerender';

/*
 * Every routed page is declared once in src/routes.config.ts — key,
 * loadable module, webpackChunkName, and its slug in each locale — and this
 * file turns that table into the actual <Route> tree, one element per
 * (key, released locale) pair.
 *
 * No React.lazy()/<Suspense> anywhere in this file (or the rest of the
 * app) — see routeLoader.tsx's header comment for why: react-snap's
 * marker-less prerendered output can't hydrate cleanly against a Suspense
 * boundary, regardless of whether its child actually suspends on a given
 * render. <RouteLoader> is a plain promise-based loader instead;
 * index.tsx pre-warms the current page's entry before the first render so
 * <RouteLoader> takes its synchronous cache-hit branch on that render.
 *
 * The webpackChunkName comments living in routes.config.ts are still
 * load-bearing: scripts/inject-route-preloads.js recomputes those names
 * after build and fails if one goes missing from asset-manifest.json.
 *
 * SECURITY — applies to every navigate(), <Link to>, <Navigate to> and
 * redirect in the app, not just this file:
 *
 * DO NOT pass a value an outsider controls (a URL query parameter, a hash,
 * an API response, anything a guest typed) as a navigation target. This
 * app is on react-router 6, which has open-redirect advisories that are
 * only fixed in version 7 (a target such as `/\evil.example` or one
 * containing a tab is treated as a path here but as another site by the
 * browser). A link like /en/portal?next=... wired straight into navigate()
 * would let anyone send our guests from our own domain to a phishing page.
 *
 * Navigation targets must be built from pathForKey() / the helpers in
 * routes.config.ts. When an outside value has to appear in one (a
 * reservation id, a property slug), it goes through encodeURIComponent()
 * or a lookup such as routeKeyForSlug() first, never in raw. Today every
 * call site follows this; keep it that way until the upgrade to 7.
 */
const ROUTE_ELEMENTS: React.ReactNode[] = (Object.keys(ROUTES) as RouteKey[]).flatMap((key) => {
  return RELEASED_LOCALES.map((locale) => {
    const path = pathForKey(key, locale);
    const element = key === 'portalDetail'
      ? <PortalGuard><RouteLoader routeKey={key} /></PortalGuard>
      : <RouteLoader routeKey={key} />;
    return <Route key={`${key}-${locale}`} path={path} element={element} />;
  });
});

// Captures a PostHog pageview on every route change and switches PostHog
// between cookieless and normal tracking when the visitor makes a choice.
//
// GA4 route-change page_views are NOT sent from here: the GA4 web stream has
// enhanced measurement's "page changes based on browser history events" on,
// so gtag.js already sends one for every pushState. A manual gtag page_view
// here (added in e04cde3) double-counted every client-side navigation.
const PostHogPageView = () => {
  const location = useLocation();

  // Opt in only when the visitor actually accepts; this is the one place
  // PostHog's $opt_in is sent. Declining keeps (or returns to) cookieless.
  React.useEffect(() => {
    const cleanup = CookieConsentService.onConsentChange((state) => {
      if (state.preferences.analytics) {
        PostHog.optIn();
      } else {
        PostHog.optOut();
      }
    });
    return cleanup;
  }, []);

  // Every visitor: PostHog sends it cookieless unless analytics was accepted.
  React.useEffect(() => {
    if (isPrerender()) return;
    PostHog.capture('$pageview');
  }, [location]);

  return null;
};

// Records an anonymous, consent-exempt pageview count on every route change.
// Deliberately does NOT check CookieConsentService anywhere in this
// component — see SiteMetrics.service.ts for why this one beacon is allowed
// to run for every visitor regardless of consent state.
const SiteMetricsPageView = () => {
  const location = useLocation();
  const locale = useLocale();

  React.useEffect(() => {
    recordPageview(location.pathname, locale);
  }, [location.pathname, locale]);

  return null;
};

// Loads, shows or hides the coastal-bot chat widget for the current route and
// consent state. Lives in the router, not index.tsx, because the widget must be
// hidden on the booking and portal routes even when it was loaded elsewhere —
// see CoastalBot.service.ts.
const CoastalBotGate = () => {
  const location = useLocation();

  React.useEffect(() => {
    if (isPrerender()) return;
    syncCoastalBot(location.pathname);
  }, [location.pathname]);

  return null;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <LocaleHtmlAttrs />
      <PostHogPageView />
      <SiteMetricsPageView />
      <CoastalBotGate />
      <ChatLauncher />
      <Routes>
        {ROUTE_ELEMENTS}

        {/*
          English keeps the bare root ('/') as its canonical home — see
          pathForKey() in routes.config.ts. '/en' and '/en/' would otherwise
          be a second, duplicate-content copy of the same page, so both
          redirect client-side. Phase 5 adds the equivalent server-level
          301 in public/.htaccess for crawlers and direct hits that never
          load the SPA; this covers in-app navigation and dev.
        */}
        <Route path="/en" element={<Navigate to="/" replace />} />
        <Route path="/en/" element={<Navigate to="/" replace />} />

        {/*
          A dedicated route, separate from the "*" catch-all below, so
          react-snap (which navigates to explicit paths, not wildcards — see
          package.json's reactSnap.include) can prerender a static 404.html.
          scripts/generate-404.js copies the resulting build/404/index.html
          to build/404.html, and .htaccess serves it with a real HTTP 404
          status via ErrorDocument, instead of the soft-404 (200 + blank/
          generic page) unknown URLs used to get.
        */}
        <Route path="/404" element={<RouteLoader routeKey="notFound" />} />
        <Route path="*" element={<RouteLoader routeKey="notFound" />} />
      </Routes>
      <MessageTipContainer />
    </BrowserRouter>
  );
};

export default AppRouter;
