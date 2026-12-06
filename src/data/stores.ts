export type StoreOffer = {
  text: string
  sourceLabel: string
  sourceUrl: string
  note?: string
}

export type StoreInfo = {
  name: string
  hours?: string
  hoursNote?: string
  offer?: StoreOffer
  collection?: { text: string; sourceLabel: string; sourceUrl: string }
}

export const mallHours = 'Daily, 10:00–22:00'
export const checkedDate = '3 Dec 2026'

export const mallRewards: StoreOffer = {
  text: 'Iulius Fidelity advertises up to 10% cashback on scanned same-day receipts of at least 20 lei; terms apply.',
  sourceLabel: 'Fidelity by Iulius Mall',
  sourceUrl: 'https://cluj.iuliusmall.com/ro/promotii/fidelity-by-iulius-mall',
}

export const seasonalMallEvents = [
  {
    text: 'Winter Ice rink: 26 Nov 2026–15 Feb 2027.',
    sourceLabel: 'Winter Ice at Iulius Mall',
    sourceUrl: 'https://cluj.iuliusmall.com/ro/noutati/winter-ice-patinoar',
  },
  {
    text: 'Santa parade: 5–6, 12–13 and 18–20 Dec, 18:00–20:00.',
    sourceLabel: 'Santa Parade 2026',
    sourceUrl: 'https://cluj.iuliusmall.com/ro/evenimente/parada-lui-mos-craciun-2026',
  },
]


export const stores: Record<string, StoreInfo> = {
  store_jysk: {
    name: 'JYSK',
    offer: {
      text: 'JYSK currently advertises up to 60% off selected Christmas accessories and decorations. Stock and terms apply.',
      sourceLabel: 'JYSK Christmas offers',
      sourceUrl: 'https://jysk.ro/promotii-craciun',
    },
    collection: { text: 'Christmas home decorations and gift items are featured.', sourceLabel: 'JYSK Christmas offers', sourceUrl: 'https://jysk.ro/promotii-craciun' },
  },
  store_lc_waikiki: { name: 'LC Waikiki' },
  store_zara: { name: 'Zara' },
  store_info_center: { name: 'Info Center', hours: mallHours },
  store_buzz: { name: 'Buzz' },
  store_cinema_palace: { name: 'Cinema Palace'},
  store_pandora: {
    name: 'Pandora',
    offer: { text: 'Christmas offer: buy two selected products and get a third selected product for 0.01 lei, 1–13 Dec 2026. Exclusions and terms apply.', sourceLabel: 'Pandora Christmas offer terms', sourceUrl: 'https://ro.pandora.net/ro/termeni-si-conditii-ai-promotiei-oferta-de-craciun/xmas_promo_ro.html' },
    collection: { text: 'Pandora is featuring festive gift sets and seasonal jewelry.', sourceLabel: 'Pandora Christmas offers', sourceUrl: 'https://ro.pandora.net/' },
  },
  store_bershka: { name: 'Bershka' },
  store_swarovski: { name: 'Swarovski' },
  'store_pull&bear': { name: 'Pull&Bear' },
  store_benvenuti: { name: 'Benvenuti' },
  store_starbucks: { name: 'Starbucks' },
  store_jd: { name: 'JD Sports' },
  store_primark: { name: 'Primark' },
  store_sinsay: {
    name: 'Sinsay',
    offer: { text: 'Sinsay’s current homepage shows selected items with a 30% GIFT30 code. The offer is shown online; in-store eligibility is not confirmed.', sourceLabel: 'Sinsay current offers', sourceUrl: 'https://www.sinsay.com/ro/ro/' },
    collection: { text: 'The Sinsay site is featuring its Christmas collection, including festive clothing and home decorations. Online selection may differ from stores.', sourceLabel: 'Sinsay Christmas collection', sourceUrl: 'https://www.sinsay.com/ro/ro/femei/colectiile/festive-time' },
  },
  store_newYorker: { name: 'New Yorker' },
  store_deichmann: { name: 'Deichmann' },
  store_douglas: {
    name: 'Douglas',
    offer: { text: 'Up to 30% off selected products, 1–31 Dec 2026; listed for online and in-store purchases.', sourceLabel: 'Douglas Christmas offers', sourceUrl: 'https://www.douglas.ro/ro/c/craciun/24' },
    collection: { text: 'Douglas is featuring Christmas gifts and seasonal beauty offers.', sourceLabel: 'Douglas Christmas offers', sourceUrl: 'https://www.douglas.ro/ro/c/craciun/24' },
  },
  store_orsay: { name: 'Orsay' },
  store_kfc: { name: 'KFC' },
  store_oysho: { name: 'Oysho' },
  store_optiblu: { name: 'Optiblu' },
  store_animax: { name: 'Animax' },
  store_magnolia: { name: 'Florăria Magnolia' },
  store_magicTours: { name: 'Magic Tours'},
  store_cupio: { name: 'Cupio' },
  store_dm: { name: 'dm' },
  store_black_wolf: { name: 'Black Wolf' },
  store_carturesti: { name: 'Cărturești' },
  store_hervis: { name: 'Hervis' },
  store_auchan: {
    name: 'Auchan',
    hours: 'Daily, 07:30-21:30',
    hoursNote: 'Hours shown as requested. Iulius Mall official listing currently says Auchan is open daily 07:00-23:00.',
    offer: {
      text: 'Iulius Mall lists Auchan as its hypermarket. Check the store for current offers and seasonal collections.',
      sourceLabel: 'Auchan at Iulius Mall Cluj',
      sourceUrl: 'https://cluj.iuliusmall.com/en/shopping/auchan',
    },
  },
  store_media_galaxy: { name: 'Media Galaxy'},
  'store_c&a': { name: 'C&A' },
  'store_h&m': {
    name: 'H&M',
    collection: { text: 'H&M currently features a Christmas collection and winter party outfits. Product selection and stock can vary by store.', sourceLabel: 'H&M Christmas collection', sourceUrl: 'https://www2.hm.com/ro_ro/casa/trendy-de-sezon/holiday-preview.html' },
  },
  store_nike: { name: 'Nike' },
  store_arena: { name: 'Arena' },
  store_raiffeisen: { name: 'Raiffeisen', hours: '08:00-16:00'},
  store_pepco: { name: 'Pepco' },
  store_stradivarius: { name: 'Stradivarius' },
  store_digi: { name: 'Digi' },
  store_bt: { name: 'Banca Transilvania', hours: '08:00-16:00' },
  store_puma: { name: 'Puma' },
}




export const zaraWinterProducts = [
  {
    name: 'Jacheta matlasata cu curea ZW Collection',
    price: '299,90 lei',
    image: 'https://static.zara.net/assets/public/6dd7/69b2/0042462c994b/ea8640639fd5/03918245800-p/03918245800-p.jpg?f=auto&ts=1795618497560&w=560',
    url: 'https://www.zara.com/ro/ro/jacheta-matlasata-cu-curea-zw-collection-p03918245.html',
  },
  {
    name: 'Anorak scurt cu esarfa si gluga detasabila',
    price: '249,90 lei',
    image: 'https://static.zara.net/assets/public/ccd7/8871/922b46c496a0/cab3a0d1c944/04749728507-p/04749728507-p.jpg?f=auto&ts=1793027966166&w=560',
    url: 'https://www.zara.com/ro/ro/anorak-scurt-cu-esarfa-si-gluga-detasabila-p04749708.html',
  },
  {
    name: 'Geaca aviator din lana cu guler cu efect de blana ZW Collection',
    price: '399,90 lei',
    image: 'https://static.zara.net/assets/public/7ad4/5d46/47f843258a75/56fc68146d3c/07522278737-p/07522278737-p.jpg?f=auto&ts=1795618546918&w=560',
    url: 'https://www.zara.com/ro/ro/geaca-aviator-din-lana-cu-guler-cu-aspect-de-blana-zw-collection-p07522278.html',
  },
  {
    name: 'Anorak matlasat cu rever cu aspect de blana',
    price: '319,90 lei',
    image: 'https://static.zara.net/assets/public/395f/20fb/31b8486d9a3e/533befa86f29/03046030800-p/03046030800-p.jpg?f=auto&ts=1795705726546&w=560',
    url: 'https://www.zara.com/ro/ro/anorak-matlasat-cu-rever-efect-blana-water-repellent-windproof-p03046030.html',
  },
  {
    name: 'Jacheta combinata cu efect de blana',
    price: '191,94 lei (reducere de la 319,90 lei)',
    image: 'https://static.zara.net/assets/public/833b/99cb/2ad7496a835f/516e2735e1e0/04499733800-p/04499733800-p.jpg?f=auto&ts=1793366251799&w=560',
    url: 'https://www.zara.com/ro/ro/jacheta-combinata-cu-efect-de-blana-p04499733.html',
  },
  {
    name: 'Anorak matlasat 70% puf, 30% pene, cu manusi',
    price: '559,00 lei',
    image: 'https://static.zara.net/assets/public/5cd5/3dad/2f20462d9be0/966b2f53b322/04749815800-p/04749815800-p.jpg?f=auto&ts=1764861613128&w=560',
    url: 'https://www.zara.com/ro/ro/anorak-matlasat-70-puf-30-pene-cu-gluga-si-manusi-water-repellent-p04749815.html',
  },
  {
    name: 'Jacheta cu efect de blana ZW Collection',
    price: '299,90 lei',
    image: 'https://static.zara.net/assets/public/be98/79e8/9d314597b10f/298ccbeabc78/04369243250-p/04369243250-p.jpg?f=auto&ts=1793797119319&w=560',
    url: 'https://www.zara.com/ro/ro/jacheta-cu-efect-de-blana-zw-collection-p04369243.html',
  },
  {
    name: 'Jacheta cu efect de piele intoarsa si curea',
    price: '249,90 lei',
    image: 'https://static.zara.net/assets/public/df95/0ce9/ba774b1e93ad/04edfae94474/04344650716-p/04344650716-p.jpg?f=auto&ts=1795531603878&w=560',
    url: 'https://www.zara.com/ro/ro/jacheta-cu-efect-de-piele-de-caprioara-si-curea-p04344650.html',
  },
]
