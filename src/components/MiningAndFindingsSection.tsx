import React, { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AUDIT_FINDINGS,
  AVERAGE_ESTIMATES,
  MINE_DROPS,
  SMELTER_OUTCOMES,
} from '../data/economyData';
import { ItemArtwork } from './ItemArtwork';

export const MiningAndFindingsSection: React.FC = () => {
  const [hits, setHits] = useState<number>(100);

  const rockOutcomes = useMemo(
    () => SMELTER_OUTCOMES.filter((o) => o.input === 'Rock'),
    []
  );
  const crystalOutcomes = useMemo(
    () => SMELTER_OUTCOMES.filter((o) => o.input === 'CrystalRock'),
    []
  );

  const expectedYield = useMemo(() => {
    const safeHits = Math.max(1, Math.min(100000, hits || 0));
    const expectedRock = safeHits * 0.8;
    const expectedCrystal = safeHits * 0.01;
    const expectedNothing = safeHits * 0.19;

    const expectedGold = expectedRock * 0.05;
    const expectedSilver = expectedRock * 0.13;
    const expectedIron = expectedRock * 0.3;
    const expectedDiamond = expectedCrystal * 0.01;
    const expectedValue = safeHits * 7.22;

    return {
      safeHits,
      expectedRock,
      expectedCrystal,
      expectedNothing,
      expectedGold,
      expectedSilver,
      expectedIron,
      expectedDiamond,
      expectedValue,
    };
  }, [hits]);

  return (
    <>
      <section
        id="tambang"
        className="scroll-mt-24 pt-12 sm:pt-16 border-t border-slate-200"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider uppercase text-amber-800">
            Bagian 04
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Sumber Barang: Menambang dan Melebur
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Hasil tambang tidak langsung bisa dijual. Alurnya: menambang Rock /
            CrystalRock, lalu melebur di Smelter menjadi ore, lalu menjual ke Ores
            Buyer.
          </p>
        </div>

        {/* 3-Step Production Flow */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500">Langkah 01</div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                Menambang Bahan Mentah
              </div>
              <div className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Rock (80%) atau CrystalRock (1%)
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 hidden md:block shrink-0" aria-hidden="true" />
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-slate-500">Langkah 02</div>
              <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
                Melebur di Smelter
              </div>
              <div className="mt-0.5 text-xs sm:text-sm text-slate-600">
                Menjadi Gold, Silver, Iron, atau Diamond
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 hidden md:block shrink-0" aria-hidden="true" />
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5">
            <div className="text-xs font-mono text-slate-500">Langkah 03</div>
            <div className="mt-1 text-sm sm:text-base font-semibold text-slate-900">
              Menjual ke Ores Buyer
            </div>
            <div className="mt-0.5 text-xs sm:text-sm text-slate-600">
              Harga dasar × persentase pasar GoldLines
            </div>
          </div>
        </div>

        {/* Peluang Drop Saat Menambang */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Peluang Drop Saat Menambang
          </h3>
          <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                    <th className="py-3 px-6 w-20">Gambar</th>
                    <th className="py-3 px-4 w-44">Hasil</th>
                    <th className="py-3 px-4 w-36 text-right">Peluang</th>
                    <th className="py-3 px-6">Keterangan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {MINE_DROPS.map((drop) => (
                    <tr key={drop.result} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-6">
                        <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                          <ItemArtwork icon={drop.icon} className="w-7 h-7" />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-900">
                        {drop.result}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                        {drop.chance}%
                      </td>
                      <td className="py-3.5 px-6 text-slate-600">{drop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <ul className="md:hidden divide-y divide-slate-200">
              {MINE_DROPS.map((drop) => (
                <li key={drop.result} className="p-4 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                    <ItemArtwork icon={drop.icon} className="w-7 h-7" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {drop.result}
                      </span>
                      <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums">
                        {drop.chance}%
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-slate-600 leading-snug">
                      {drop.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Peluang Hasil Leburan di Smelter */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-slate-900 mb-3">
            Peluang Hasil Leburan di Smelter
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Rock Smelter Card */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="bg-amber-50/70 border-b border-amber-200/80 px-4 sm:px-5 py-3 flex items-center gap-3">
                <ItemArtwork icon="rock" className="w-7 h-7 shrink-0" />
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-slate-900">
                    Bahan: Rock
                  </h4>
                  <p className="text-xs text-slate-600">
                    Hasil leburan bahan mentah umum
                  </p>
                </div>
              </div>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                    <th className="py-2.5 px-4 sm:px-5">Hasil</th>
                    <th className="py-2.5 px-4 text-right">Peluang</th>
                    <th className="py-2.5 px-4 sm:px-5 text-right">Harga Dasar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {rockOutcomes.map((row) => (
                    <tr
                      key={row.result}
                      className={row.failed ? 'bg-slate-50/70 text-slate-500' : ''}
                    >
                      <td className="py-3 px-4 sm:px-5">
                        <div className="flex items-center gap-2.5">
                          {row.resultIcon ? (
                            <ItemArtwork icon={row.resultIcon} className="w-6 h-6 shrink-0" />
                          ) : (
                            <span className="w-6 h-6 flex items-center justify-center text-slate-400 font-mono text-xs shrink-0">
                              —
                            </span>
                          )}
                          <span
                            className={
                              row.failed
                                ? 'text-slate-600'
                                : 'font-semibold text-slate-900'
                            }
                          >
                            {row.result}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                        {row.chance}%
                      </td>
                      <td className="py-3 px-4 sm:px-5 text-right font-mono tabular-nums text-slate-800">
                        {row.basePrice !== null ? `$${row.basePrice}` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* CrystalRock Smelter Card */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div className="bg-amber-50/70 border-b border-amber-200/80 px-4 sm:px-5 py-3 flex items-center gap-3">
                <ItemArtwork icon="crystal-rock" className="w-7 h-7 shrink-0" />
                <div>
                  <h4 className="text-sm sm:text-base font-semibold text-slate-900">
                    Bahan: CrystalRock
                  </h4>
                  <p className="text-xs text-slate-600">
                    Hasil leburan bahan mentah langka
                  </p>
                </div>
              </div>
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                    <th className="py-2.5 px-4 sm:px-5">Hasil</th>
                    <th className="py-2.5 px-4 text-right">Peluang</th>
                    <th className="py-2.5 px-4 sm:px-5 text-right">Harga Dasar</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {crystalOutcomes.map((row) => (
                    <tr
                      key={row.result}
                      className={row.failed ? 'bg-slate-50/70 text-slate-500' : ''}
                    >
                      <td className="py-3 px-4 sm:px-5">
                        <div className="flex items-center gap-2.5">
                          {row.resultIcon ? (
                            <ItemArtwork icon={row.resultIcon} className="w-6 h-6 shrink-0" />
                          ) : (
                            <span className="w-6 h-6 flex items-center justify-center text-slate-400 font-mono text-xs shrink-0">
                              —
                            </span>
                          )}
                          <span
                            className={
                              row.failed
                                ? 'text-slate-600'
                                : 'font-semibold text-slate-900'
                            }
                          >
                            {row.result}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-mono tabular-nums font-medium text-slate-900">
                        {row.chance}%
                      </td>
                      <td className="py-3 px-4 sm:px-5 text-right font-mono tabular-nums text-slate-800">
                        {row.basePrice !== null ? `$${row.basePrice}` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Estimasi Nilai Rata-Rata + Kalkulator Pukulan Tambang */}
        <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-7">
            <h3 className="text-lg font-semibold text-slate-900 mb-3">
              Estimasi Nilai Rata-Rata (Harga Dasar)
            </h3>
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="hidden sm:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                      <th className="py-3 px-5">Skenario</th>
                      <th className="py-3 px-4">Perhitungan</th>
                      <th className="py-3 px-5 text-right">Estimasi Nilai</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {AVERAGE_ESTIMATES.map((est) => (
                      <tr key={est.scenario} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 px-5 font-semibold text-slate-900">
                          {est.scenario}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs sm:text-sm text-slate-600 tabular-nums">
                          {est.formula}
                        </td>
                        <td className="py-3.5 px-5 text-right font-mono font-semibold text-slate-900 tabular-nums">
                          {est.estimatedValue}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <ul className="sm:hidden divide-y divide-slate-200">
                {AVERAGE_ESTIMATES.map((est) => (
                  <li key={est.scenario} className="p-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {est.scenario}
                      </span>
                      <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums">
                        {est.estimatedValue}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-mono text-slate-600 tabular-nums">
                      {est.formula}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Estimasi ini hitungan rata-rata dari config, bukan angka dari game. Nilai
              riil bergantung pada persen pasar saat menjual.
            </p>
          </div>

          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-xl p-5 no-print">
            <h4 className="text-base font-semibold text-slate-900">
              Kalkulator Ekspektasi Pukulan Tambang
            </h4>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Simulasi rata-rata hasil menambang dan peleburan berdasarkan jumlah pukulan
              beliung (cooldown 1 detik/ayun).
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="pickaxe-hits"
                  className="text-xs font-medium text-slate-700"
                >
                  Jumlah pukulan:
                </label>
                <input
                  id="pickaxe-hits"
                  type="number"
                  min={1}
                  max={100000}
                  value={hits}
                  onChange={(e) => setHits(Number(e.target.value))}
                  className="w-24 px-2.5 py-1.5 text-sm font-mono tabular-nums bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:border-slate-900"
                />
              </div>

              <div className="flex items-center gap-1">
                {[50, 100, 500].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setHits(preset)}
                    className={`px-2.5 py-1 text-xs font-mono rounded-md transition-colors cursor-pointer ${
                      hits === preset
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {preset}x
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-200 grid grid-cols-2 gap-3 text-xs font-mono tabular-nums">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="font-sans text-slate-500">Drop Mentah</div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {expectedYield.expectedRock.toFixed(1)} Rock
                </div>
                <div className="text-slate-700">
                  {expectedYield.expectedCrystal.toFixed(2)} CrystalRock
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="font-sans text-slate-500">Hasil Smelter</div>
                <div className="mt-1 text-slate-900 font-semibold">
                  {expectedYield.expectedIron.toFixed(1)} Iron ·{' '}
                  {expectedYield.expectedSilver.toFixed(1)} Silver
                </div>
                <div className="text-slate-700">
                  {expectedYield.expectedGold.toFixed(2)} Gold ·{' '}
                  {expectedYield.expectedDiamond.toFixed(2)} Diamond
                </div>
              </div>
            </div>

            <div className="mt-3 bg-slate-900 text-white rounded-lg p-3.5 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-300">
                Estimasi Nilai Dasar ({expectedYield.safeHits} pukulan)
              </span>
              <span className="text-lg font-mono font-bold tabular-nums">
                ${expectedYield.expectedValue.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Bagian 5: Catatan Temuan */}
      <section
        id="temuan"
        className="scroll-mt-24 pt-12 sm:pt-16 border-t border-slate-200"
      >
        <div className="max-w-3xl">
          <p className="text-xs font-medium tracking-wider uppercase text-amber-800">
            Bagian 05
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-slate-900">
            Catatan Temuan
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Ringkasan temuan konfigurasi langsung dari skrip dan tabel config di Roblox
            Studio.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {AUDIT_FINDINGS.map((finding) => (
            <article
              key={finding.index}
              className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4"
            >
              <span className="font-mono text-sm font-semibold text-amber-800 bg-amber-50 border border-amber-200/80 rounded-lg px-2.5 py-1 tabular-nums shrink-0">
                {finding.index}
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-900">
                  {finding.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {finding.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
};
