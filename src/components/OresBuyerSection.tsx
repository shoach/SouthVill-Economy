import React, { useMemo, useState } from 'react';
import { SELLABLE_ITEMS, SellableItem } from '../data/economyData';
import { ItemArtwork } from './ItemArtwork';

export const OresBuyerSection: React.FC = () => {
  const [marketMode, setMarketMode] = useState<'snapshot' | 'custom'>('snapshot');
  const [customPercent, setCustomPercent] = useState<number>(0);
  const [quantities, setQuantities] = useState<Record<string, number>>({
    diamond: 1,
    gold: 2,
    silver: 4,
    iron: 10,
    log1: 5,
  });

  const oreItems = useMemo(
    () => SELLABLE_ITEMS.filter((item) => item.group === 'Ores'),
    []
  );
  const woodItems = useMemo(
    () => SELLABLE_ITEMS.filter((item) => item.group === 'Lumberjack'),
    []
  );

  const totalPayout = useMemo(() => {
    return SELLABLE_ITEMS.reduce((acc, item) => {
      const qty = quantities[item.id] ?? 0;
      const pct = marketMode === 'snapshot' ? item.currentPercent : customPercent;
      const unitPrice = item.basePrice * (1 + pct / 100);
      return acc + qty * unitPrice;
    }, 0);
  }, [quantities, marketMode, customPercent]);

  const updateQty = (id: string, val: string) => {
    const parsed = Math.max(0, Math.min(9999, Number(val) || 0));
    setQuantities((prev) => ({ ...prev, [id]: parsed }));
  };

  return (
    <section id="ores-buyer" className="scroll-mt-24 pt-12 sm:pt-16 border-t border-slate-200">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-wider uppercase text-amber-800">
          Bagian 02
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-slate-900">
          Harga Jual Hasil Tambang dan Kayu (Ores Buyer)
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Penjual harus berada maksimal <strong className="font-semibold text-slate-900">25 studs</strong> dari
          NPC Ores Buyer. Harga dasar dikalikan persentase pasar (lihat Bagian 03):{' '}
          <span className="font-mono text-sm text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded">
            Harga Jual = Harga Dasar × (1 + Persen / 100)
          </span>
          . Kolom &ldquo;Harga Sekarang&rdquo; adalah hasil perhitungan saat laporan dibuat (7 Des 2026, 19:15 WIB, periode update 19:00 WIB).
        </p>
      </div>

      <div className="mt-6 space-y-6">
        <SellableGroupTable
          title="Hasil Tambang (Ores)"
          subtitle="Hasil leburan Rock dan CrystalRock"
          items={oreItems}
        />

        <SellableGroupTable
          title="Kayu (Lumberjack)"
          subtitle="Didapat dari pohon yang ditebang"
          items={woodItems}
        />
      </div>

      <p className="mt-4 text-sm text-slate-500">
        Rock dan CrystalRock (bahan mentah) tidak punya harga jual. Di UI keduanya tampil{' '}
        <span className="font-mono text-slate-700">&ldquo;NO PRICE&rdquo;</span> dan harus dilebur dulu di Smelter.
      </p>

      {/* Interactive Market Calculator */}
      <div className="mt-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 no-print">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">
              Simulasi Pendapatan Jual ke Ores Buyer
            </h3>
            <p className="text-sm text-slate-600 mt-0.5">
              Hitung perkiraan total pendapatan ($) berdasarkan jumlah hasil tambang/kayu dan kondisi persentase pasar.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setMarketMode('snapshot')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                marketMode === 'snapshot'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Snapshot 19:00 WIB
            </button>
            <button
              type="button"
              onClick={() => {
                setMarketMode('custom');
                setCustomPercent(-30);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                marketMode === 'custom' && customPercent === -30
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Terendah (-30%)
            </button>
            <button
              type="button"
              onClick={() => {
                setMarketMode('custom');
                setCustomPercent(0);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                marketMode === 'custom' && customPercent === 0
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Normal (0%)
            </button>
            <button
              type="button"
              onClick={() => {
                setMarketMode('custom');
                setCustomPercent(60);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                marketMode === 'custom' && customPercent === 60
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tertinggi (+60%)
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {SELLABLE_ITEMS.map((item) => {
              const qty = quantities[item.id] ?? 0;
              const activePct =
                marketMode === 'snapshot' ? item.currentPercent : customPercent;
              const unitPrice = item.basePrice * (1 + activePct / 100);
              const subtotal = qty * unitPrice;

              return (
                <div
                  key={item.id}
                  className="bg-slate-50 border border-slate-200 rounded-lg p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <ItemArtwork icon={item.icon} className="w-6 h-6 shrink-0" />
                      <span className="text-sm font-semibold text-slate-900 truncate">
                        {item.name}
                      </span>
                    </div>
                    <span
                      className={`text-xs font-mono font-medium tabular-nums shrink-0 ${
                        activePct >= 0 ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {activePct >= 0 ? `+${activePct}%` : `${activePct}%`}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <label
                      htmlFor={`qty-${item.id}`}
                      className="text-xs text-slate-500"
                    >
                      Jumlah
                    </label>
                    <input
                      id={`qty-${item.id}`}
                      type="number"
                      min={0}
                      max={9999}
                      value={qty}
                      onChange={(e) => updateQty(item.id, e.target.value)}
                      className="w-20 px-2.5 py-1 text-right text-sm font-mono tabular-nums bg-white border border-slate-200 rounded-md text-slate-900 focus:outline-none focus:border-slate-900"
                    />
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-slate-200 flex items-center justify-between text-xs font-mono tabular-nums">
                    <span className="text-slate-500">
                      @${unitPrice.toFixed(2)}
                    </span>
                    <span className="font-semibold text-slate-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="lg:col-span-4 bg-slate-900 text-white rounded-xl p-5 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs text-slate-300">
                {marketMode === 'snapshot'
                  ? 'Menggunakan persentase per item saat 7 Des 19:00 WIB'
                  : `Simulasi serentak semua item (${customPercent >= 0 ? `+${customPercent}%` : `${customPercent}%`})`}
              </p>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                  <label htmlFor="market-slider">Ubah Persen Pasar Manual</label>
                  <span className="font-mono font-semibold text-amber-300 tabular-nums">
                    {marketMode === 'snapshot'
                      ? 'Per Item'
                      : customPercent >= 0
                        ? `+${customPercent}%`
                        : `${customPercent}%`}
                  </span>
                </div>
                <input
                  id="market-slider"
                  type="range"
                  min={-30}
                  max={60}
                  step={1}
                  value={marketMode === 'snapshot' ? 0 : customPercent}
                  onChange={(e) => {
                    setMarketMode('custom');
                    setCustomPercent(Number(e.target.value));
                  }}
                  className="w-full accent-amber-400 cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400 tabular-nums mt-1">
                  <span>-30%</span>
                  <span>0%</span>
                  <span>+60%</span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-700/80">
              <div className="text-xs text-slate-300">Estimasi Total Penjualan</div>
              <div className="mt-1 text-3xl font-mono font-bold tracking-tight tabular-nums text-white">
                ${totalPayout.toFixed(2)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface SellableGroupTableProps {
  title: string;
  subtitle: string;
  items: SellableItem[];
}

const SellableGroupTable: React.FC<SellableGroupTableProps> = ({
  title,
  subtitle,
  items,
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="bg-amber-50/70 border-b border-amber-200/80 px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h3 className="text-sm sm:text-base font-semibold text-slate-900">{title}</h3>
        <span className="text-xs sm:text-sm text-slate-600">{subtitle}</span>
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0F172A] text-white text-xs font-semibold">
              <th className="py-3 px-6 w-20">Gambar</th>
              <th className="py-3 px-4">Item</th>
              <th className="py-3 px-4">Kategori</th>
              <th className="py-3 px-4 text-right">Harga Dasar</th>
              <th className="py-3 px-4 text-right">Terendah (-30%)</th>
              <th className="py-3 px-4 text-right">Tertinggi (+60%)</th>
              <th className="py-3 px-4 text-right">Persen Kini</th>
              <th className="py-3 px-6 text-right">Harga Sekarang</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {items.map((item) => {
              const isPos = item.currentPercent >= 0;
              return (
                <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-6">
                    <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                      <ItemArtwork icon={item.icon} className="w-7 h-7" />
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-slate-900">
                    {item.name}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600">{item.category}</td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-800">
                    ${item.basePrice}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600">
                    ${item.minPrice.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600">
                    ${item.maxPrice.toFixed(2)}
                  </td>
                  <td
                    className={`py-3.5 px-4 text-right font-mono tabular-nums font-medium ${
                      isPos ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isPos
                      ? `+${item.currentPercent.toFixed(1)}%`
                      : `${item.currentPercent.toFixed(1)}%`}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono tabular-nums font-semibold text-slate-900">
                    ${item.currentPrice.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <ul className="md:hidden divide-y divide-slate-200">
        {items.map((item) => {
          const isPos = item.currentPercent >= 0;
          return (
            <li key={item.id} className="p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    <ItemArtwork icon={item.icon} className="w-7 h-7" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-slate-500">{item.category}</div>
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums shrink-0">
                  <div className="text-sm font-semibold text-slate-900">
                    ${item.currentPrice.toFixed(2)}
                  </div>
                  <div
                    className={`text-xs font-medium ${
                      isPos ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isPos
                      ? `+${item.currentPercent.toFixed(1)}%`
                      : `${item.currentPercent.toFixed(1)}%`}
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs font-mono tabular-nums">
                <div>
                  <span className="block font-sans text-slate-500">Dasar</span>
                  <span className="font-medium text-slate-800">${item.basePrice}</span>
                </div>
                <div>
                  <span className="block font-sans text-slate-500">Min (-30%)</span>
                  <span className="font-medium text-slate-700">
                    ${item.minPrice.toFixed(2)}
                  </span>
                </div>
                <div className="text-right">
                  <span className="block font-sans text-slate-500">Maks (+60%)</span>
                  <span className="font-medium text-slate-700">
                    ${item.maxPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
