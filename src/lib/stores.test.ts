import { appSchema } from './schema';
import {
  availableStores,
  comingSoonNotice,
  describeAvailability,
  installUrl,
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
