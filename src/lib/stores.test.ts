import { appSchema } from './schema';
import {
  availableStores,
  comingSoonNotice,
  appLink,
  describeAvailability,
  installUrl,
  storeFor,
  stores,
} from './stores';

const PLAY = 'https://play.google.com/store/apps/details?id=dev.momotombo.app.volcancito';
const APP_STORE = 'https://apps.apple.com/app/volcancito/id6839492952';

describe('store availability today', () => {
  it('offers Google Play and the App Store with no coming-soon notice', () => {
    expect(availableStores).toEqual([
      { id: 'googlePlay', name: 'Google Play', url: PLAY },
      { id: 'appStore', name: 'App Store', url: APP_STORE },
    ]);
    expect(comingSoonNotice).toBeNull();
  });

  it('tags Play links with a referrer Play can attribute, keeping the listing id', () => {
    const link = new URL(installUrl(availableStores[0]!, 'home-hero'));
    expect(link.origin + link.pathname).toBe('https://play.google.com/store/apps/details');
    expect(link.searchParams.get('id')).toBe('dev.momotombo.app.volcancito');
    expect(Object.fromEntries(new URLSearchParams(link.searchParams.get('referrer')!))).toEqual({
      utm_source: 'volcancito.app',
      utm_medium: 'website',
      utm_campaign: 'home-hero',
    });
  });

  it('leaves App Store links untouched', () => {
    expect(installUrl(availableStores[1]!, 'home-hero')).toBe(APP_STORE);
  });

  it('describes the app on every system, listing both stores', () => {
    const schema = appSchema();
    expect(schema.operatingSystem).toBe('Android, iOS, iPadOS');
    expect(schema.installUrl).toBe(PLAY);
    expect(schema.downloadUrl).toEqual([PLAY, APP_STORE]);
    expect(schema.sameAs).toEqual([PLAY, APP_STORE]);
  });

  it('lists the screenshots it is given as absolute URLs', () => {
    expect(appSchema(['/_astro/silabas.png']).screenshot).toEqual([
      'https://volcancito.app/_astro/silabas.png',
    ]);
    expect(appSchema()).not.toHaveProperty('screenshot');
  });
});

describe('when only Google Play is live', () => {
  const playOnly = describeAvailability({
    ...stores,
    appStore: {
      name: 'App Store',
      devices: ['iPhone', 'iPad'],
      os: ['iOS', 'iPadOS'],
      live: false,
    },
  });

  it('announces iPhone and iPad as coming soon', () => {
    expect(playOnly.live.map((store) => store.url)).toEqual([PLAY]);
    expect(playOnly.comingSoon).toBe('Próximamente para iPhone e iPad.');
    expect(playOnly.operatingSystem).toBe('Android');
    expect(playOnly.devicesAnswer).toBe(
      'Funciona en Android. Descárgala gratis en Google Play. Próximamente para iPhone e iPad.',
    );
  });
});

describe('before any store is live', () => {
  const none = describeAvailability({
    googlePlay: { name: 'Google Play', devices: ['Android'], os: ['Android'], live: false },
    appStore: {
      name: 'App Store',
      devices: ['iPhone', 'iPad'],
      os: ['iOS', 'iPadOS'],
      live: false,
    },
  });

  it('only announces what is coming', () => {
    expect(none.live).toEqual([]);
    expect(none.operatingSystem).toBeNull();
    expect(none.devicesAnswer).toBe('Próximamente para Android, iPhone e iPad.');
  });
});

describe('the /app link printed on QR codes', () => {
  const ANDROID =
    'Mozilla/5.0 (Linux; Android 14; SM-A146M) AppleWebKit/537.36 Chrome/131.0 Mobile';
  const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15';
  const IPAD = 'Mozilla/5.0 (iPad; CPU OS 17_6 like Mac OS X) AppleWebKit/605.1.15';
  const DESKTOP = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0';

  it('carries the campaign in a short volcancito.app URL', () => {
    expect(appLink('imprimible-vocales')).toBe('https://volcancito.app/app?c=imprimible-vocales');
  });

  it('sends Android phones to Play with the campaign as referrer', () => {
    const link = new URL(storeFor(ANDROID, 'imprimible-vocales'));
    expect(link.origin + link.pathname).toBe('https://play.google.com/store/apps/details');
    expect(new URLSearchParams(link.searchParams.get('referrer')!).get('utm_campaign')).toBe(
      'imprimible-vocales',
    );
  });

  it.each([IPHONE, IPAD])('sends Apple devices to the App Store', (userAgent) => {
    expect(storeFor(userAgent, 'imprimible-vocales')).toBe(APP_STORE);
  });

  it('sends computers and unknown devices to the home page, which shows both badges', () => {
    expect(storeFor(DESKTOP, 'imprimible-vocales')).toBe('https://volcancito.app/#descargar');
    expect(storeFor(null, 'imprimible-vocales')).toBe('https://volcancito.app/#descargar');
  });

  it('keeps only a safe campaign name', () => {
    const link = new URL(storeFor(ANDROID, '<script>alert(1)</script>'));
    expect(new URLSearchParams(link.searchParams.get('referrer')!).get('utm_campaign')).toBe('qr');
  });
});
