import React from 'react';
import {
  FORECAST_DATA,
  FORECAST_PERIODS,
  GOLDLINES_PARAMS,
} from '../data/economyData';
import { ForecastChart } from './ForecastChart';
import { ItemArtwork } from './ItemArtwork';

export const GoldLinesSection: React.FC = () => {
  return (
    <section
      id="goldlines"
      className="scroll-mt-24 pt-12 sm:pt-16 border-t border-slate-200"
    >
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-wider uppercase text-amber-800">
          Bagian 03
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-slate-900">
          Keterangan Harga Jual Naik-Turun Otomatis (GoldLines)
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Sistem GoldLines mensimulasikan persentase pasar untuk tiap item yang bisa
          dijual, lalu mengirimnya ke semua pemain lewat{' '}
          <span className="font-mono text-sm text-slate-900 bg-slate-100 px-1.5 py-0.5 rounded">
            NumberValue
          </span>
          . Hasilnya <strong className="font-semibold text-slate-900">deterministik dari jam server</strong>: semua
          server menampilkan angka yang sama pada periode yang sama, dan harga tidak
          berubah saat server restart. Grafik harganya juga tampil di aplikasi GoldLines
          pada HP in-game.
        </p>
      </div>

      {/* Parameter Simulasi */}
      <div className="mt-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-3">
          Parameter Simulasi
        </h3>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                  <th className="py-3 px-6 w-52">Parameter</th>
                  <th className="py-3 px-4 w-52">Nilai</th>
                  <th className="py-3 px-6">Penjelasan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {GOLDLINES_PARAMS.map((row) => (
                  <tr key={row.parameter} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-6 font-semibold text-slate-900">
                      {row.parameter}
                    </td>
                    <td className="py-3.5 px-4 font-mono tabular-nums font-medium text-slate-800">
                      {row.value}
                    </td>
                    <td className="py-3.5 px-6 text-slate-600">{row.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="md:hidden divide-y divide-slate-200">
            {GOLDLINES_PARAMS.map((row) => (
              <li key={row.parameter} className="p-4">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-sm font-semibold text-slate-900">
                    {row.parameter}
                  </span>
                  <span className="text-xs font-mono font-semibold text-slate-800 tabular-nums text-right shrink-0">
                    {row.value}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                  {row.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Contoh Perkiraan Harga 5 Periode */}
      <div className="mt-10 space-y-5">
        <div className="max-w-3xl">
          <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
            Contoh Perkiraan Harga 5 Periode ke Depan
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Dihitung dengan algoritma yang sama seperti server. Angka akan berlaku selama
            config GoldLines tidak diubah.
          </p>
        </div>

        <ForecastChart />

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="bg-[#0F172A] text-white text-xs font-semibold">
                  <th className="py-3 px-6 w-20">Gambar</th>
                  <th className="py-3 px-4 w-32">Item</th>
                  {FORECAST_PERIODS.map((period) => (
                    <th key={period} className="py-3 px-4 text-right font-mono tabular-nums">
                      {period}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {FORECAST_DATA.map((row) => (
                  <tr key={row.itemId} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 px-6">
                      <div className="w-9 h-9 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                        <ItemArtwork icon={row.icon} className="w-6 h-6" />
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-slate-900">
                      {row.name}
                    </td>
                    {row.periods.map((pt) => {
                      const isPos = pt.percent >= 0;
                      return (
                        <td
                          key={pt.periodLabel}
                          className="py-3.5 px-4 text-right font-mono tabular-nums"
                        >
                          <div className="font-semibold text-slate-900">
                            ${pt.price.toFixed(2)}
                          </div>
                          <div
                            className={`text-xs font-medium ${
                              isPos ? 'text-emerald-700' : 'text-red-700'
                            }`}
                          >
                            {isPos
                              ? `+${pt.percent.toFixed(1)}%`
                              : `${pt.percent.toFixed(1)}%`}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-sm text-slate-500">
          Waktu dalam WIB. Hasil bisa berbeda jika nilai di{' '}
          <span className="font-mono text-slate-700">ConfigGoldLines</span> diubah.
        </p>
      </div>
    </section>
  );
};
