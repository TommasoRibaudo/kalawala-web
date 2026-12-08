/**
 * rejectAll() must actually remove tracking cookies.
 *
 * Regression: the wildcard branch iterated Object.keys() of the split cookie
 * string — i.e. the indexes "0", "1", … — so `_ga_<container>` was never
 * matched. And every delete was scoped to `.${hostname}`, which misses GA4's
 * cookies on the registrable domain when the site runs on `www.`.
 *
 * jsdom's own cookie jar refuses a `domain=` outside its test URL, so this
 * uses a small jar that honours name + domain + expiry the way a browser does.
 */
import { CookieConsentService } from '../CookieConsent.service';

type Jar = Map<string, string>; // key: `${name}@${domain}` -> value

function installCookieJar(hostname: string, jar: Jar): void {
  Object.defineProperty(window, 'location', {
    value: { hostname, pathname: '/', search: '' },
    writable: true,
    configurable: true,
  });
  Object.defineProperty(document, 'cookie', {
    configurable: true,
    get: () => Array.from(jar.entries())
      .map(([key, value]) => `${key.split('@')[0]}=${value}`)
      .join('; '),
    set: (raw: string) => {
      const [pair, ...attrs] = raw.split(';').map((s) => s.trim());
      const [name, value] = pair.split('=');
      const attr = (k: string) =>
        attrs.find((a) => a.toLowerCase().startsWith(`${k}=`))?.split('=')[1];
      const domain = attr('domain') ?? hostname; // host-only cookie
      const expires = attr('expires');
      const key = `${name}@${domain}`;
      if (expires && new Date(expires).getTime() < Date.now()) {
        jar.delete(key);
      } else {
        jar.set(key, value);
      }
    },
  });
}

describe('CookieConsentService.rejectAll cookie clearing', () => {
  const store: Record<string, string> = {};

  beforeAll(() => {
    Object.defineProperty(window, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => store[k] ?? null,
        setItem: (k: string, v: string) => { store[k] = v; },
        removeItem: (k: string) => { delete store[k]; },
        clear: () => { Object.keys(store).forEach((k) => delete store[k]); },
      },
    });
  });

  test('removes wildcard GA4 and PostHog cookies set on the apex domain from www', () => {
    const jar: Jar = new Map([
      ['_ga@.reservaskalawala.com', 'GA1.1.123.456'],
      ['_ga_Q1LMHMNCMW@.reservaskalawala.com', 'GS1.1.789'],
      ['_gid@.reservaskalawala.com', 'GA1.1.1'],
      ['_gcl_au@.reservaskalawala.com', '1.1.1'],
      ['_fbp@.reservaskalawala.com', 'fb.1.1'],
      ['ph_phc_abc_posthog@.reservaskalawala.com', '%7B%7D'],
      ['locale@www.reservaskalawala.com', 'es'],
    ]);
    installCookieJar('www.reservaskalawala.com', jar);

    CookieConsentService.rejectAll();

    expect(Array.from(jar.keys())).toEqual(['locale@www.reservaskalawala.com']);
  });

  test('removes host-only wildcard cookies too', () => {
    const jar: Jar = new Map([
      ['_ga_ABC123@localhost', 'x'],
      ['unrelated@localhost', 'y'],
    ]);
    installCookieJar('localhost', jar);

    CookieConsentService.rejectAll();

    expect(Array.from(jar.keys())).toEqual(['unrelated@localhost']);
  });
});
