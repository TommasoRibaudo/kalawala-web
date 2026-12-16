import { routeKeyForPath } from '../routes.config';

/**
 * Route key of the page the reader is on ("blogBushours"), for analytics on
 * components shared by many articles. Falls back to the raw path when the
 * route is unknown, so a click is never dropped for want of a name.
 */
export function currentArticleKey(): string {
  if (typeof window === 'undefined') return '';
  const { pathname } = window.location;
  return routeKeyForPath(pathname)?.key ?? pathname;
}
