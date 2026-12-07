import React, { useMemo, useState } from 'react';
import { Search, RotateCcw } from 'lucide-react';
import {
  SHOP_CATEGORIES,
  SHOP_ITEMS,
  ShopCategoryKey,
  ShopItem,
} from '../data/economyData';
import { ItemArtwork } from './ItemArtwork';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'id-asc';

export const ShopSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ShopCategoryKey>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = SHOP_ITEMS.filter((item) => {
      const matchesCat = activeCategory === 'ALL' || item.category === activeCategory;
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        String(item.id).includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.buyPrice - b.buyPrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.buyPrice - a.buyPrice);
    }
    if (sortBy === 'id-asc') {
      return [...list].sort((a, b) => a.id - b.id);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const groupedItems = useMemo(() => {
    if (sortBy !== 'default') {
      return [
        {
          key: 'SORTED',
          title: 'Hasil Urutan Item Shop',
          subtitle: `${filteredItems.length} item ditampilkan`,
          items: filteredItems,
        },
      ];
    }

    return SHOP_CATEGORIES.map((cat) => ({
      ...cat,
      items: filteredItems.filter((item) => item.category === cat.key),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems, sortBy]);

  const resetFilters = () => {
    setActiveCategory('ALL');
    setSearchQuery('');
    setSortBy('default');
  };

  return (
    <section id="item-shop" className="scroll-mt-24 pt-12 sm:pt-16 border-t border-slate-200">
      <div className="max-w-3xl">
        <p className="text-xs font-medium tracking-wider uppercase text-amber-800">
          Bagian 01
        </p>
        <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-slate-900">
          Harga Beli di Item Shop
        </h2>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Harga per 1 item. Batas kepemilikan tidak diatur (tanpa batas). Catatan di
          config: harga ini ditandai sebagai <em className="text-slate-800">harga contoh</em> oleh pembuatnya.
        </p>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-6 bg-white border border-slate-200 rounded-xl p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 no-print">
        <div
          className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
          role="tablist"
          aria-label="Filter kategori Item Shop"
        >
          <button
            type="button"
            onClick={() => setActiveCategory('ALL')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'ALL'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Semua ({SHOP_ITEMS.length})
          </button>
          {SHOP_CATEGORIES.map((cat) => {
            const count = SHOP_ITEMS.filter((i) => i.category === cat.key).length;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat.key
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat.key} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama atau ID..."
              aria-label="Cari item di Item Shop"
              className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:bg-white transition-colors"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Urutkan Item Shop"
            className="px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-slate-900 focus:bg-white cursor-pointer"
          >
            <option value="default">Urutan Kategori</option>
            <option value="price-asc">Harga Termurah</option>
            <option value="price-desc">Harga Termahal</option>
            <option value="id-asc">ID Item (Terkecil)</option>
          </select>
        </div>
      </div>

      {/* Empty State */}
      {groupedItems.length === 0 ? (
        <div className="mt-6 bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-base font-medium text-slate-900">
            Tidak ada item yang cocok dengan pencarian &ldquo;{searchQuery}&rdquo;.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Coba kata kunci lain atau tampilkan semua kategori.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {groupedItems.map((group) => (
            <ShopCategoryTable key={group.key} group={group} />
          ))}
        </div>
      )}

      <p className="mt-5 text-sm text-slate-500">
        Catatan: <span className="font-medium text-slate-700">Rock</span> dan{' '}
        <span className="font-medium text-slate-700">CrystalRock</span> (kategori Mines)
        tidak dijual di toko. Keduanya hanya didapat dari menambang.
      </p>
    </section>
  );
};

interface ShopCategoryTableProps {
  group: {
    key: string;
    title: string;
    subtitle: string;
    items: ShopItem[];
  };
}

const ShopCategoryTable: React.FC<ShopCategoryTableProps> = ({ group }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="bg-amber-50/70 border-b border-amber-200/80 px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
        <h3 className="text-sm sm:text-base font-semibold text-slate-900">
          {group.title}
        </h3>
        <span className="text-xs sm:text-sm text-slate-600">{group.subtitle}</span>
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0F172A] text-white text-xs font-semibold">
              <th className="py-3 px-6 w-20">Gambar</th>
              <th className="py-3 px-4 w-48">Nama Item</th>
              <th className="py-3 px-4 w-24 text-right">ID</th>
              <th className="py-3 px-4 w-32 text-right">Harga Beli</th>
              <th className="py-3 px-6">Keterangan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {group.items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="py-3.5 px-6">
                  <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center">
                    <ItemArtwork icon={item.icon} className="w-7 h-7" />
                  </div>
                </td>
                <td className="py-3.5 px-4 font-semibold text-slate-900">
                  {item.name}
                </td>
                <td className="py-3.5 px-4 text-right font-mono tabular-nums text-slate-600">
                  {item.id}
                </td>
                <td className="py-3.5 px-4 text-right font-mono tabular-nums font-semibold text-slate-900">
                  ${item.buyPrice}
                </td>
                <td className="py-3.5 px-6 text-slate-600">{item.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <ul className="md:hidden divide-y divide-slate-200">
        {group.items.map((item) => (
          <li key={item.id} className="p-4 flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
              <ItemArtwork icon={item.icon} className="w-7 h-7" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <h4 className="text-sm font-semibold text-slate-900 truncate">
                  {item.name}
                </h4>
                <span className="text-sm font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                  ${item.buyPrice}
                </span>
              </div>
              <div className="mt-0.5 text-xs font-mono text-slate-500 tabular-nums">
                ID {item.id}
              </div>
              <p className="mt-1.5 text-sm text-slate-600 leading-snug">
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
