export type StoreId = 'googlePlay' | 'appStore';

type Store = { name: string; devices: string[]; os: string[]; trademark: string } & (
  { live: true; url: string } | { live: false }
);

export const stores: Record<StoreId, Store> = {
  googlePlay: {
    name: 'Google Play',
    devices: ['Android'],
    os: ['Android'],
    trademark: 'Google Play y el logotipo de Google Play son marcas de Google LLC.',
    live: true,
    url: 'https://play.google.com/store/apps/details?id=dev.momotombo.app.volcancito',
  },
  appStore: {
    name: 'App Store',
    devices: ['iPhone', 'iPad'],
    os: ['iOS', 'iPadOS'],
    trademark:
      'Apple, el logotipo de Apple, iPhone y iPad son marcas de Apple Inc., registradas en EE. UU. y otros países. App Store es una marca de servicio de Apple Inc.',
    live: false,
  },
};

const list = (items: string[]) => new Intl.ListFormat('es').format(items);

export function describeAvailability(config: Record<StoreId, Store>) {
  const entries = Object.entries(config) as [StoreId, Store][];
  const live = entries.flatMap(([id, store]) => (store.live ? [{ id, ...store }] : []));
  const upcomingDevices = entries.flatMap(([, store]) => (store.live ? [] : store.devices));
  const comingSoon = upcomingDevices.length ? `Próximamente para ${list(upcomingDevices)}.` : null;
  const liveDevices = live.flatMap((store) => store.devices);

  return {
    live: live.map(({ id, name, url }) => ({ id, name, url })),
    comingSoon,
    operatingSystem: live.length ? live.flatMap((store) => store.os).join(', ') : null,
    devicesAnswer: [
      live.length &&
        `Funciona en ${list(liveDevices)}. Descárgala gratis en ${list(live.map((store) => store.name))}.`,
      comingSoon,
    ]
      .filter(Boolean)
      .join(' '),
    trademarks: live.map((store) => store.trademark),
  };
}

export const {
  live: availableStores,
  comingSoon: comingSoonNotice,
  operatingSystem,
  devicesAnswer,
  trademarks: storeTrademarks,
} = describeAvailability(stores);

export function installUrl(store: { id: StoreId; url: string }, campaign: string) {
  if (store.id !== 'googlePlay') return store.url;
  const url = new URL(store.url);
  url.searchParams.set(
    'referrer',
    new URLSearchParams({
      utm_source: 'volcancito.app',
      utm_medium: 'website',
      utm_campaign: campaign,
    }).toString(),
  );
  return url.toString();
}
