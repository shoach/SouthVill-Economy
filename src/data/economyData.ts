export type ItemIconKey =
  | 'basic-pickaxe'
  | 'old-pickaxe'
  | 'golden-pickaxe'
  | 'angel-pickaxe'
  | 'basic-axe'
  | 'burger'
  | 'mineral-water'
  | 'bandage'
  | 'usb'
  | 'diamond'
  | 'gold'
  | 'silver'
  | 'iron'
  | 'log1'
  | 'rock'
  | 'crystal-rock'
  | 'nothing';

export type ShopCategoryKey = 'MiningStuff' | 'Axes' | 'Feed' | 'Pocket';

export interface ShopItem {
  id: number;
  name: string;
  category: ShopCategoryKey;
  categoryLabel: string;
  categorySubtitle: string;
  buyPrice: number;
  description: string;
  icon: ItemIconKey;
}

export interface SellableItem {
  id: string;
  name: string;
  group: 'Ores' | 'Lumberjack';
  groupTitle: string;
  groupNote: string;
  category: string;
  basePrice: number;
  minPrice: number;
  maxPrice: number;
  currentPercent: number;
  currentPrice: number;
  icon: ItemIconKey;
  chartColor: string;
}

export interface GoldLinesParam {
  parameter: string;
  value: string;
  description: string;
}

export interface ForecastPoint {
  periodLabel: string;
  price: number;
  percent: number;
}

export interface ItemForecast {
  itemId: string;
  name: string;
  icon: ItemIconKey;
  color: string;
  periods: ForecastPoint[];
}

export interface MineDrop {
  result: string;
  chance: number;
  description: string;
  icon: ItemIconKey;
}

export interface SmelterOutcome {
  input: 'Rock' | 'CrystalRock';
  inputIcon: ItemIconKey;
  result: string;
  resultIcon?: ItemIconKey;
  chance: number;
  basePrice: number | null;
  failed?: boolean;
}

export interface AverageEstimate {
  scenario: string;
  formula: string;
  estimatedValue: string;
  numericValue: number;
}

export interface AuditFinding {
  index: string;
  title: string;
  detail: string;
}

export const REPORT_META = {
  title: 'Laporan Sistem Ekonomi',
  placeName: 'South Village',
  placeId: '114532968020712',
  platform: 'Roblox Studio',
  createdDate: '7 Desember 2026',
  snapshotTime: '7 Des 2026, 19:15 WIB (periode update 19:00 WIB)',
  currencySymbol: '$',
  pdfPath: '/assets/aistudio/Laporan_Ekonomi_South_Village_35993f94.pdf',
  sources: [
    'ItemShopConfig',
    'OresBuyerConfig',
    'GoldLines',
    'ConfigFeed',
    'Mine/SmelterDropConfig',
  ],
};

export const SUMMARY_KPIS = [
  {
    label: 'Item di toko',
    value: '10 item, 4 kategori',
    subtext: 'Tanpa batas kepemilikan',
  },
  {
    label: 'Item bisa dijual',
    value: '5 item (4 ore + 1 kayu)',
    subtext: 'Via NPC Ores Buyer (maks. 25 studs)',
  },
  {
    label: 'Update harga jual',
    value: 'Setiap 3 jam',
    subtext: 'Selaras jam 01, 04, 07, 10, 13, 16, 19, 22 WIB',
  },
  {
    label: 'Rentang fluktuasi',
    value: '-30% s/d +60%',
    subtext: 'Deterministik dari jam server',
  },
];

export const SHOP_CATEGORIES: {
  key: ShopCategoryKey;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'MiningStuff',
    title: 'Alat Tambang (MiningStuff)',
    subtitle: 'Dipakai di area tambang',
  },
  {
    key: 'Axes',
    title: 'Alat Kayu (Axes)',
    subtitle: 'Dipakai menebang pohon',
  },
  {
    key: 'Feed',
    title: 'Makanan dan Minuman (Feed)',
    subtitle: 'Mengisi bar lapar, haus, dan HP',
  },
  {
    key: 'Pocket',
    title: 'Barang Saku (Pocket)',
    subtitle: 'Item khusus',
  },
];

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 201,
    name: 'BasicPickaxe',
    category: 'MiningStuff',
    categoryLabel: 'Alat Tambang (MiningStuff)',
    categorySubtitle: 'Dipakai di area tambang',
    buyPrice: 45,
    description: 'Beliung dasar. Cooldown ayun 1 detik.',
    icon: 'basic-pickaxe',
  },
  {
    id: 204,
    name: 'OldPickAxe',
    category: 'MiningStuff',
    categoryLabel: 'Alat Tambang (MiningStuff)',
    categorySubtitle: 'Dipakai di area tambang',
    buyPrice: 75,
    description: 'Beliung tua. Cooldown ayun 1 detik.',
    icon: 'old-pickaxe',
  },
  {
    id: 203,
    name: 'GoldenPickAxe',
    category: 'MiningStuff',
    categoryLabel: 'Alat Tambang (MiningStuff)',
    categorySubtitle: 'Dipakai di area tambang',
    buyPrice: 75,
    description: 'Beliung emas. Cooldown ayun 1 detik.',
    icon: 'golden-pickaxe',
  },
  {
    id: 202,
    name: 'AngelPickaxe',
    category: 'MiningStuff',
    categoryLabel: 'Alat Tambang (MiningStuff)',
    categorySubtitle: 'Dipakai di area tambang',
    buyPrice: 250,
    description: 'Beliung termahal. Cooldown ayun 1 detik.',
    icon: 'angel-pickaxe',
  },
  {
    id: 701,
    name: 'BasicAxe',
    category: 'Axes',
    categoryLabel: 'Alat Kayu (Axes)',
    categorySubtitle: 'Dipakai menebang pohon',
    buyPrice: 45,
    description: 'Kapak dasar. Cooldown 0,9 detik, 5 pukulan untuk menumbangkan pohon.',
    icon: 'basic-axe',
  },
  {
    id: 501,
    name: 'Burger',
    category: 'Feed',
    categoryLabel: 'Makanan dan Minuman (Feed)',
    categorySubtitle: 'Mengisi bar lapar, haus, dan HP',
    buyPrice: 14,
    description: 'Makanan. Mengisi bar lapar +30%. Waktu makan 3 detik.',
    icon: 'burger',
  },
  {
    id: 502,
    name: 'Mineral Water',
    category: 'Feed',
    categoryLabel: 'Makanan dan Minuman (Feed)',
    categorySubtitle: 'Mengisi bar lapar, haus, dan HP',
    buyPrice: 13,
    description: 'Minuman. Mengisi bar haus +30%. Waktu minum 3 detik.',
    icon: 'mineral-water',
  },
  {
    id: 601,
    name: 'Bandage',
    category: 'Feed',
    categoryLabel: 'Makanan dan Minuman (Feed)',
    categorySubtitle: 'Mengisi bar lapar, haus, dan HP',
    buyPrice: 20,
    description: 'Obat. Mengisi HP +45%. Waktu pakai 5 detik.',
    icon: 'bandage',
  },
  {
    id: 401,
    name: 'USB',
    category: 'Pocket',
    categoryLabel: 'Barang Saku (Pocket)',
    categorySubtitle: 'Item khusus',
    buyPrice: 180,
    description: 'Barang saku. Tidak ada efek khusus di config toko.',
    icon: 'usb',
  },
];

export const SELLABLE_ITEMS: SellableItem[] = [
  {
    id: 'diamond',
    name: 'Diamond',
    group: 'Ores',
    groupTitle: 'Hasil Tambang (Ores)',
    groupNote: 'Hasil leburan Rock dan CrystalRock',
    category: 'Ore langka',
    basePrice: 220,
    minPrice: 154.0,
    maxPrice: 352.0,
    currentPercent: 0.5,
    currentPrice: 221.1,
    icon: 'diamond',
    chartColor: '#0284C7',
  },
  {
    id: 'gold',
    name: 'Gold',
    group: 'Ores',
    groupTitle: 'Hasil Tambang (Ores)',
    groupNote: 'Hasil leburan Rock dan CrystalRock',
    category: 'Ore',
    basePrice: 55,
    minPrice: 38.5,
    maxPrice: 88.0,
    currentPercent: -3.6,
    currentPrice: 53.02,
    icon: 'gold',
    chartColor: '#D97706',
  },
  {
    id: 'silver',
    name: 'Silver',
    group: 'Ores',
    groupTitle: 'Hasil Tambang (Ores)',
    groupNote: 'Hasil leburan Rock dan CrystalRock',
    category: 'Ore',
    basePrice: 25,
    minPrice: 17.5,
    maxPrice: 40.0,
    currentPercent: -20.6,
    currentPrice: 19.85,
    icon: 'silver',
    chartColor: '#64748B',
  },
  {
    id: 'iron',
    name: 'Iron',
    group: 'Ores',
    groupTitle: 'Hasil Tambang (Ores)',
    groupNote: 'Hasil leburan Rock dan CrystalRock',
    category: 'Ore',
    basePrice: 10,
    minPrice: 7.0,
    maxPrice: 16.0,
    currentPercent: 10.3,
    currentPrice: 11.03,
    icon: 'iron',
    chartColor: '#334155',
  },
  {
    id: 'log1',
    name: 'Log1',
    group: 'Lumberjack',
    groupTitle: 'Kayu (Lumberjack)',
    groupNote: 'Didapat dari pohon yang ditebang',
    category: 'Kayu',
    basePrice: 7,
    minPrice: 4.9,
    maxPrice: 11.2,
    currentPercent: 1.5,
    currentPrice: 7.11,
    icon: 'log1',
    chartColor: '#92400E',
  },
];

export const GOLDLINES_PARAMS: GoldLinesParam[] = [
  {
    parameter: 'Periode update',
    value: '10.800 detik (3 jam)',
    description:
      'Persen baru dihitung tiap pergantian periode, selaras jam 01, 04, 07, 10, 13, 16, 19, 22 WIB.',
  },
  {
    parameter: 'Batas turun / naik',
    value: '-30% / +60%',
    description:
      'Harga jual tidak akan lebih rendah dari 70% atau lebih tinggi dari 160% harga dasar.',
  },
  {
    parameter: 'Volatilitas',
    value: '6',
    description: 'Gerak acak maksimum per periode (naik atau turun).',
  },
  {
    parameter: 'Kekuatan tren',
    value: '2,5',
    description: 'Dorongan arah tren yang sedang berjalan.',
  },
  {
    parameter: 'Peluang tren ganti',
    value: '35%',
    description: 'Peluang arah tren berubah di tiap periode.',
  },
  {
    parameter: 'Tarikan ke normal',
    value: '6%',
    description: 'Persen ditarik kembali ke 0% supaya harga tidak lari terlalu jauh.',
  },
  {
    parameter: 'Peluang lonjakan',
    value: '10%',
    description: 'Peluang lonjakan atau anjlok mendadak sebesar 8 sampai 18 poin.',
  },
  {
    parameter: 'Item dikecualikan',
    value: 'Tidak ada',
    description: 'Semua item di daftar harga jual ikut berfluktuasi, termasuk kayu Log1.',
  },
];

export const FORECAST_PERIODS = [
  '7 Des 19:00',
  '7 Des 22:00',
  '8 Des 01:00',
  '8 Des 04:00',
  '8 Des 07:00',
];

export const FORECAST_DATA: ItemForecast[] = [
  {
    itemId: 'diamond',
    name: 'Diamond',
    icon: 'diamond',
    color: '#0284C7',
    periods: [
      { periodLabel: '7 Des 19:00', price: 221.1, percent: 0.5 },
      { periodLabel: '7 Des 22:00', price: 209.0, percent: -5.0 },
      { periodLabel: '8 Des 01:00', price: 199.32, percent: -9.4 },
      { periodLabel: '8 Des 04:00', price: 196.46, percent: -10.7 },
      { periodLabel: '8 Des 07:00', price: 196.24, percent: -10.8 },
    ],
  },
  {
    itemId: 'gold',
    name: 'Gold',
    icon: 'gold',
    color: '#D97706',
    periods: [
      { periodLabel: '7 Des 19:00', price: 53.02, percent: -3.6 },
      { periodLabel: '7 Des 22:00', price: 52.03, percent: -5.4 },
      { periodLabel: '8 Des 01:00', price: 50.27, percent: -8.6 },
      { periodLabel: '8 Des 04:00', price: 44.99, percent: -18.2 },
      { periodLabel: '8 Des 07:00', price: 48.4, percent: -12.0 },
    ],
  },
  {
    itemId: 'silver',
    name: 'Silver',
    icon: 'silver',
    color: '#64748B',
    periods: [
      { periodLabel: '7 Des 19:00', price: 19.85, percent: -20.6 },
      { periodLabel: '7 Des 22:00', price: 21.93, percent: -12.3 },
      { periodLabel: '8 Des 01:00', price: 26.0, percent: 4.0 },
      { periodLabel: '8 Des 04:00', price: 25.75, percent: 3.0 },
      { periodLabel: '8 Des 07:00', price: 25.85, percent: 3.4 },
    ],
  },
  {
    itemId: 'iron',
    name: 'Iron',
    icon: 'iron',
    color: '#334155',
    periods: [
      { periodLabel: '7 Des 19:00', price: 11.03, percent: 10.3 },
      { periodLabel: '7 Des 22:00', price: 10.66, percent: 6.6 },
      { periodLabel: '8 Des 01:00', price: 11.1, percent: 11.0 },
      { periodLabel: '8 Des 04:00', price: 10.65, percent: 6.5 },
      { periodLabel: '8 Des 07:00', price: 10.59, percent: 5.9 },
    ],
  },
  {
    itemId: 'log1',
    name: 'Log1',
    icon: 'log1',
    color: '#92400E',
    periods: [
      { periodLabel: '7 Des 19:00', price: 7.11, percent: 1.5 },
      { periodLabel: '7 Des 22:00', price: 6.58, percent: -6.0 },
      { periodLabel: '8 Des 01:00', price: 6.57, percent: -6.2 },
      { periodLabel: '8 Des 04:00', price: 6.34, percent: -9.5 },
      { periodLabel: '8 Des 07:00', price: 6.28, percent: -10.3 },
    ],
  },
];

export const MINE_DROPS: MineDrop[] = [
  {
    result: 'Rock',
    chance: 80,
    description: 'Bahan mentah umum. Dilebur menjadi Gold, Silver, atau Iron.',
    icon: 'rock',
  },
  {
    result: 'CrystalRock',
    chance: 1,
    description: 'Bahan mentah langka. Dilebur menjadi Diamond.',
    icon: 'crystal-rock',
  },
  {
    result: 'Nothing',
    chance: 19,
    description: 'Pukulan tidak menghasilkan apa-apa.',
    icon: 'nothing',
  },
];

export const SMELTER_OUTCOMES: SmelterOutcome[] = [
  {
    input: 'Rock',
    inputIcon: 'rock',
    result: 'Gold',
    resultIcon: 'gold',
    chance: 5,
    basePrice: 55,
  },
  {
    input: 'Rock',
    inputIcon: 'rock',
    result: 'Silver',
    resultIcon: 'silver',
    chance: 13,
    basePrice: 25,
  },
  {
    input: 'Rock',
    inputIcon: 'rock',
    result: 'Iron',
    resultIcon: 'iron',
    chance: 30,
    basePrice: 10,
  },
  {
    input: 'Rock',
    inputIcon: 'rock',
    result: 'Gagal lebur (bahan hilang)',
    chance: 45,
    basePrice: null,
    failed: true,
  },
  {
    input: 'CrystalRock',
    inputIcon: 'crystal-rock',
    result: 'Diamond',
    resultIcon: 'diamond',
    chance: 1,
    basePrice: 220,
  },
  {
    input: 'CrystalRock',
    inputIcon: 'crystal-rock',
    result: 'Gagal lebur (bahan hilang)',
    chance: 99,
    basePrice: null,
    failed: true,
  },
];

export const AVERAGE_ESTIMATES: AverageEstimate[] = [
  {
    scenario: '1 Rock dilebur',
    formula: '5% × $55 + 13% × $25 + 30% × $10',
    estimatedValue: '$9,00',
    numericValue: 9.0,
  },
  {
    scenario: '1 CrystalRock dilebur',
    formula: '1% × $220',
    estimatedValue: '$2,20',
    numericValue: 2.2,
  },
  {
    scenario: '1 pukulan tambang',
    formula: '80% × $9,00 + 1% × $2,20',
    estimatedValue: '$7,22',
    numericValue: 7.22,
  },
];

export const AUDIT_FINDINGS: AuditFinding[] = [
  {
    index: '01',
    title: 'Semua beliung punya statistik sama.',
    detail:
      'Di MiningToolConfig keempat beliung berbeda harga ($45 sampai $250) tetapi cooldown semuanya 1 detik, dan peluang drop tidak bergantung jenis beliung. Beliung mahal belum memberi keuntungan nyata.',
  },
  {
    index: '02',
    title: 'Harga toko masih "contoh".',
    detail:
      'Komentar di ItemShopConfig menyebut harga makanan sebagai harga contoh, jadi mungkin masih akan disesuaikan.',
  },
  {
    index: '03',
    title: 'Bandage ada di kategori Feed.',
    detail:
      'Item ini bertipe Heal (mengisi HP) tetapi disimpan di folder Feed, sehingga muncul di tab Feed pada toko.',
  },
  {
    index: '04',
    title: 'Item toko tidak bisa dijual balik.',
    detail:
      'Ores Buyer hanya punya harga untuk Gold, Silver, Iron, Diamond, dan Log1.',
  },
  {
    index: '05',
    title: 'Kayu ikut berfluktuasi.',
    detail:
      'Log1 memakai sistem harga yang sama dengan ore, jadi bisa turun sampai 30% atau naik sampai 60% dari harga dasar.',
  },
];
