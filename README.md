# South Village — Laporan Sistem Ekonomi

Versi web responsif dari **Laporan Sistem Ekonomi South Village** (Place ID `114532968020712`, Roblox Studio).

## Fitur Utama
- **Ringkasan Sistem Ekonomi**: Metrik utama toko, penjualan, jadwal update 3 jam WIB, dan rentang fluktuasi.
- **Katalog Item Shop Interaktif**: Filter berdasarkan kategori (`MiningStuff`, `Axes`, `Feed`, `Pocket`), pencarian nama/ID, dan pengurutan harga.
- **Ores Buyer & Simulator Harga Pasar**: Tabel lengkap harga jual dasar, batas bawah `-30%`, batas atas `+60%`, snapshot 7 Des 2026 19:15 WIB, serta simulator kalkulator harga berdasarkan persentase pasar dan jumlah item.
- **GoldLines & Grafik Proyeksi 5 Periode**: Parameter simulasi lengkap beserta grafik interaktif proyeksi 5 periode ke depan (`7 Des 19:00` – `8 Des 07:00 WIB`).
- **Tambang, Smelter & Kalkulator Hasil**: Peluang drop menambang, peluang leburan di Smelter, estimasi nilai rata-rata, dan simulator jumlah pukulan tambang.
- **Catatan Temuan Audit**: 5 temuan konfigurasi langsung dari `ItemShopConfig`, `OresBuyerConfig`, `GoldLines`, `ConfigFeed`, dan `Mine/SmelterDropConfig`.
- **Responsif & Siap Cetak**: Mendukung layar mobile, tablet, laptop, desktop lebar, serta mode cetak/PDF.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

## Build untuk Production / GitHub Pages / Vercel / Netlify

```bash
npm run build
```

Hasil build statis berada di folder `dist/`.
