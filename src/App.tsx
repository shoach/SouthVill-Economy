import React, { useState } from 'react';
import { FileDown, Menu, Printer, X } from 'lucide-react';
import { REPORT_META, SUMMARY_KPIS } from './data/economyData';
import { ShopSection } from './components/ShopSection';
import { OresBuyerSection } from './components/OresBuyerSection';
import { GoldLinesSection } from './components/GoldLinesSection';
import { MiningAndFindingsSection } from './components/MiningAndFindingsSection';

const NAV_LINKS = [
  { href: '#ringkasan', label: 'Ringkasan' },
  { href: '#item-shop', label: 'Item Shop' },
  { href: '#ores-buyer', label: 'Ores Buyer' },
  { href: '#goldlines', label: 'GoldLines' },
  { href: '#tambang', label: 'Tambang & Temuan' },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Title */}
          <a
            href="#ringkasan"
            className="font-serif text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            South Village
          </a>

          {/* Zone 2: Nav Links */}
          <nav
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
            aria-label="Navigasi utama"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" aria-hidden="true" />
              Cetak Laporan
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
            <nav className="flex flex-col" aria-label="Navigasi mobile">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2.5 px-2 text-sm font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-50 rounded-lg"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="pt-3 mt-2 border-t border-slate-200 flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handlePrint();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F172A] rounded-lg hover:bg-slate-800 cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                Cetak Laporan
              </button>
              <a
                href={REPORT_META.pdfPath}
                download="Laporan_Ekonomi_South_Village.pdf"
                onClick={() => setMobileMenuOpen(false)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 rounded-lg hover:bg-slate-200"
              >
                <FileDown className="w-4 h-4" aria-hidden="true" />
                Unduh PDF
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Institutional Report Banner Strip */}
      <div className="bg-[#0F172A] text-white border-b-4 border-amber-500">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs">
          <span className="font-semibold tracking-wide uppercase text-slate-100">
            SOUTH VILLAGE | LAPORAN SISTEM EKONOMI
          </span>
          <span className="text-slate-300 font-mono tabular-nums">
            Dibuat {REPORT_META.createdDate}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Hero / Ringkasan Sistem Ekonomi */}
        <section id="ringkasan" className="scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
                <span>Place ID {REPORT_META.placeId}</span>
                <span aria-hidden="true">·</span>
                <span>{REPORT_META.platform}</span>
                <span aria-hidden="true">·</span>
                <span>Snapshot {REPORT_META.snapshotTime}</span>
              </div>

              <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
                Ringkasan Sistem Ekonomi
              </h1>

              <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-prose">
                Laporan ini disusun dari pemeriksaan langsung place{' '}
                <strong className="font-semibold text-slate-900">South Village</strong>{' '}
                (Place ID <span className="font-mono text-slate-800">{REPORT_META.placeId}</span>) di
                Roblox Studio. Mata uang yang dipakai di UI jual-beli adalah{' '}
                <strong className="font-semibold text-slate-900">$</strong>. Ada dua arah transaksi:
                pemain <strong className="font-semibold text-slate-900">membeli</strong> perlengkapan
                di Item Shop, dan <strong className="font-semibold text-slate-900">menjual</strong>{' '}
                hasil tambang serta kayu ke Ores Buyer. Harga jual hasil tambang/kayu berubah
                otomatis tiap 3 jam.
              </p>
            </div>

            <div className="shrink-0 no-print">
              <a
                href={REPORT_META.pdfPath}
                download="Laporan_Ekonomi_South_Village.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 transition-colors whitespace-nowrap shrink-0"
              >
                <FileDown className="w-4 h-4 text-slate-700" aria-hidden="true" />
                Unduh PDF Asli
              </a>
            </div>
          </div>

          {/* 4-Column KPI Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {SUMMARY_KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5"
              >
                <div className="text-xs font-medium text-slate-500">{kpi.label}</div>
                <div className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900 font-mono tabular-nums">
                  {kpi.value}
                </div>
                <div className="mt-1 text-xs text-slate-600">{kpi.subtext}</div>
              </div>
            ))}
          </div>
        </section>

        <ShopSection />
        <OresBuyerSection />
        <GoldLinesSection />
        <MiningAndFindingsSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4 text-xs text-slate-500">
          <div>
            <span className="font-medium text-slate-700">Sumber config Roblox Studio:</span>{' '}
            <span className="font-mono">{REPORT_META.sources.join(', ')}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#ringkasan"
              className="text-slate-600 hover:text-slate-900 hover:underline underline-offset-4"
            >
              Kembali ke atas
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={REPORT_META.pdfPath}
              download="Laporan_Ekonomi_South_Village.pdf"
              className="text-slate-600 hover:text-slate-900 hover:underline underline-offset-4"
            >
              Unduh PDF
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
