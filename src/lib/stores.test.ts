import { appSchema } from './schema';
import {
  availableStores,
  comingSoonNotice,
  describeAvailability,
  installUrl,
  stores,
} from './stores';

const PLAY = 'https://play.google.com/store/apps/details?id=dev.momotombo.app.volcancito';
const APP_STORE = 'https://apps.apple.com/app/id0000000000';

describe('store availability today', () => {
  it('offers Google Play and announces iPhone and iPad as coming soon', () => {
    expect(availableStores).toEqual([{ id: 'googlePlay', name: 'Google Play', url: PLAY }]);
    expect(comingSoonNotice).toBe('Próximamente para iPhone e iPad.');
  });

  it('tags install links with a referrer Play can attribute, keeping the listing id', () => {
    const link = new URL(installUrl(availableStores[0]!, 'home-hero'));
    expect(link.origin + link.pathname).toBe('https://play.google.com/store/apps/details');
    expect(link.searchParams.get('id')).toBe('dev.momotombo.app.volcancito');
    expect(Object.fromEntries(new URLSearchParams(link.searchParams.get('referrer')!))).toEqual({
      utm_source: 'volcancito.app',
      utm_medium: 'website',
      utm_campaign: 'home-hero',
    });
  });

  it('describes the app as available on Android only, with the Play listing', () => {
    const schema = appSchema();
    expect(schema.operatingSystem).toBe('Android');
    expect(schema.installUrl).toBe(PLAY);
    expect(schema.downloadUrl).toEqual([PLAY]);
    expect(schema.sameAs).toEqual([PLAY]);
  });

  it('lists the screenshots it is given as absolute URLs', () => {
    expect(appSchema(['/_astro/silabas.png']).screenshot).toEqual([
      'https://volcancito.app/_astro/silabas.png',
    ]);
    expect(appSchema()).not.toHaveProperty('screenshot');
  });
});

describe('when the App Store goes live', () => {
  const launched = describeAvailability({
    ...stores,
    appStore: { ...stores.appStore, live: true, url: APP_STORE },
  });

  it('lists both stores, drops the notice and names every system', () => {
    expect(launched.live.map((store) => store.url)).toEqual([PLAY, APP_STORE]);
    expect(launched.comingSoon).toBeNull();
    expect(launched.operatingSystem).toBe('Android, iOS, iPadOS');
    expect(launched.devicesAnswer).toBe(
      'Funciona en Android, iPhone e iPad. Descárgala gratis en Google Play y App Store.',
    );
  });

  it('leaves App Store links untouched', () => {
    expect(installUrl(launched.live[1]!, 'home-hero')).toBe(APP_STORE);
  });
});

describe('before any store is live', () => {
  const none = describeAvailability({
    googlePlay: { ...stores.googlePlay, live: false },
    appStore: stores.appStore,
  });

  it('only announces what is coming', () => {
    expect(none.live).toEqual([]);
    expect(none.operatingSystem).toBeNull();
    expect(none.devicesAnswer).toBe('Próximamente para Android, iPhone e iPad.');
  });
});
