import { useEffect, useSyncExternalStore } from 'react';
import { CatalogProperty, getPropertyCatalog } from './BookingApi.service';
import { isPrerender } from '../utils/isPrerender';

/*
 * Which homes can be booked right now, according to the booking engine.
 *
 * The engine's catalog follows Smoobu: when the owner deletes a listing there,
 * `GET /api/properties` keeps the home but reports `bookable: false` (see
 * booking-server docs/multi-client/listing-lifecycle-plan.md, 2.6). The site
 * keeps its hard-coded pages, photos and copy; this store only answers "may we
 * offer a Book button for this home?".
 *
 * It fails open. Until the catalog has loaded, if the request fails, or for a
 * slug the catalog does not know, every home is bookable — exactly what the
 * site did before this file existed. The engine still refuses a deleted home
 * when a hold is created, and those refusals (409 on holds, 404 on the
 * calendar) are fed back in through `markNotBookable`.
 *
 * Fetched at most once per page load and kept in memory; the endpoint itself is
 * cached for 60 s, so a reload is as fresh as it gets.
 */

export type CatalogStatus = 'idle' | 'loading' | 'loaded' | 'failed';

export interface PropertyCatalogSnapshot {
  status: CatalogStatus;
  /** The engine's homes in display order. Empty until loaded. */
  properties: CatalogProperty[];
  /** False only when the engine says so; true for anything unknown. */
  isBookable: (id: string) => boolean;
}

/**
 * The site names homes several ways: route slugs ("Geco", "villamar"),
 * Spanish page ids ("GecoES"), and snippet display names ("Villa Mar",
 * "Villa CoralES"). All of them reduce to the engine slug by dropping the
 * Spanish suffix and whitespace; matching is case-insensitive because route
 * keys are lowercase. The `ES` suffix is case-sensitive, matching
 * `pathForLegacyId`, so no real slug ending in lowercase "es" is cut.
 */
export function catalogKey(id: string): string {
  const trimmed = id.trim();
  const base = trimmed.endsWith('ES') ? trimmed.slice(0, -2) : trimmed;
  return slugKey(base);
}

function slugKey(slug: string): string {
  return slug.replace(/\s/g, '').toLowerCase();
}

/**
 * The engine's verdict for a site identifier, or undefined if it does not know
 * the home. The identifier is tried as-is first, so a future engine slug that
 * happens to end in "ES" still matches before the suffix is stripped.
 */
function lookup<T>(byKey: Map<string, T>, id: string): T | undefined {
  return byKey.get(slugKey(id)) ?? byKey.get(catalogKey(id));
}

let status: CatalogStatus = 'idle';
let properties: CatalogProperty[] = [];
let bookableByKey = new Map<string, boolean>();
/** Homes the engine refused on this page (409 hold / 404 calendar). */
const refusedKeys = new Set<string>();
let snapshot: PropertyCatalogSnapshot;
const listeners = new Set<() => void>();

/**
 * Jest renders many pages per file and most tests mock `fetch` call by call,
 * so a background catalog request would eat their mocked responses. Tests opt
 * in with `configurePropertyCatalog({ autoLoad: true })` or seed the store.
 */
let autoLoad = process.env.NODE_ENV !== 'test';

function buildSnapshot(): PropertyCatalogSnapshot {
  const bookable = bookableByKey;
  const refused = new Set(refusedKeys);
  return {
    status,
    properties,
    isBookable: (id: string) => {
      if (refused.has(slugKey(id)) || refused.has(catalogKey(id))) return false;
      return lookup(bookable, id) ?? true;
    },
  };
}

/** What every visitor sees before the catalog arrives: everything bookable. */
const FAIL_OPEN_SNAPSHOT: PropertyCatalogSnapshot = {
  status: 'idle',
  properties: [],
  isBookable: () => true,
};

snapshot = buildSnapshot();

function emit() {
  snapshot = buildSnapshot();
  listeners.forEach((listener) => listener());
}

function isCatalogProperty(value: unknown): value is CatalogProperty {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<CatalogProperty>;
  return typeof candidate.slug === 'string' && candidate.slug.length > 0 && typeof candidate.bookable === 'boolean';
}

let inFlight: Promise<void> | null = null;

/** Starts the one catalog request for this page load, if it has not started. */
export function loadPropertyCatalog(): Promise<void> {
  if (inFlight) return inFlight;
  if (typeof fetch !== 'function') {
    status = 'failed';
    emit();
    return Promise.resolve();
  }

  status = 'loading';
  emit();
  inFlight = getPropertyCatalog()
    .then((response) => {
      const list = Array.isArray(response?.properties) ? response.properties : null;
      if (!list) throw new Error('Malformed property catalog');
      properties = list.filter(isCatalogProperty);
      bookableByKey = new Map(properties.map((p) => [slugKey(p.slug), p.bookable]));
      status = 'loaded';
    })
    .catch(() => {
      // Fail open: keep treating every home as bookable.
      status = 'failed';
    })
    .finally(() => emit());
  return inFlight;
}

function ensureLoaded() {
  if (!autoLoad || inFlight || isPrerender()) return;
  void loadPropertyCatalog();
}

/**
 * Records that the engine refused this home (`property_not_bookable`), so
 * every grid and page on screen updates without waiting for a reload.
 */
export function markNotBookable(id: string) {
  const key = catalogKey(id);
  if (!key || refusedKeys.has(key)) return;
  refusedKeys.add(key);
  emit();
}

/** Non-hook read, for code outside React. */
export function isBookable(id: string): boolean {
  return snapshot.isBookable(id);
}

export function getPropertyCatalogSnapshot(): PropertyCatalogSnapshot {
  return snapshot;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/**
 * The catalog, re-rendering when it loads or a refusal comes in.
 *
 * Hydration uses the fail-open snapshot (react-snap prerendered every page
 * with all homes bookable), so the first client render always matches the
 * static HTML; React then re-renders with the live answer.
 */
export function usePropertyCatalog(): PropertyCatalogSnapshot {
  useEffect(() => {
    ensureLoaded();
  }, []);
  return useSyncExternalStore(subscribe, getPropertyCatalogSnapshot, () => FAIL_OPEN_SNAPSHOT);
}

export function useIsBookable(id: string): boolean {
  return usePropertyCatalog().isBookable(id);
}

/** Keeps only the items whose home is bookable; order is untouched. */
export function filterBookable<T>(items: T[], idOf: (item: T) => string, catalog: PropertyCatalogSnapshot): T[] {
  const kept = items.filter((item) => catalog.isBookable(idOf(item)));
  // Same array when nothing was hidden, so memoised consumers do not re-run.
  return kept.length === items.length ? items : kept;
}

// ---------------------------------------------------------------------------
// Test hooks
// ---------------------------------------------------------------------------

export function configurePropertyCatalog(options: { autoLoad: boolean }) {
  autoLoad = options.autoLoad;
}

/** Seeds the store as if the endpoint had answered with `list`. */
export function primePropertyCatalog(list: CatalogProperty[]) {
  properties = list;
  bookableByKey = new Map(list.map((p) => [slugKey(p.slug), p.bookable]));
  status = 'loaded';
  inFlight = Promise.resolve();
  emit();
}

export function resetPropertyCatalog() {
  status = 'idle';
  properties = [];
  bookableByKey = new Map();
  refusedKeys.clear();
  inFlight = null;
  autoLoad = process.env.NODE_ENV !== 'test';
  emit();
}
