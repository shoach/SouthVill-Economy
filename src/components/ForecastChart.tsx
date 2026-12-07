import React, { useState } from 'react';
import { FORECAST_DATA, FORECAST_PERIODS } from '../data/economyData';
import { ItemArtwork } from './ItemArtwork';

export const ForecastChart: React.FC = () => {
  const [visibleItems, setVisibleItems] = useState<Record<string, boolean>>({
    diamond: true,
    gold: true,
    silver: true,
    iron: true,
    log1: true,
  });
  const [selectedPeriodIdx, setSelectedPeriodIdx] = useState<number>(0);

  const toggleItem = (itemId: string) => {
    setVisibleItems((prev) => {
      const next = { ...prev, [itemId]: !prev[itemId] };
      const activeCount = Object.values(next).filter(Boolean).length;
      if (activeCount === 0) return prev;
      return next;
    });
  };

  const width = 760;
  const height = 280;
  const padLeft = 54;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const minPct = -30;
  const maxPct = 20;
  const yTicks = [20, 10, 0, -10, -20, -30];

  const getX = (idx: number) =>
    padLeft + (idx / (FORECAST_PERIODS.length - 1)) * plotW;

  const getY = (pct: number) =>
    padTop + ((maxPct - pct) / (maxPct - minPct)) * plotH;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h4 className="text-base font-semibold text-slate-900">
            Grafik Pergerakan Persentase Pasar (5 Periode)
          </h4>
          <p className="text-sm text-slate-600 mt-0.5">
            Klik item untuk menyaring garis atau pilih periode untuk melihat rincian harga.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {FORECAST_DATA.map((series) => {
            const active = visibleItems[series.itemId];
            return (
              <button
                key={series.itemId}
                type="button"
                onClick={() => toggleItem(series.itemId)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-xs shrink-0"
                  style={{
                    backgroundColor: active ? series.color : '#CBD5E1',
                  }}
                />
                <span>{series.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mt-5 items-start">
        <div className="xl:col-span-8 w-full overflow-hidden">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none"
            role="img"
            aria-label="Grafik perkiraan persentase harga 5 periode ke depan"
          >
            {yTicks.map((tick) => {
              const y = getY(tick);
              const isZero = tick === 0;
              return (
                <g key={tick}>
                  <line
                    x1={padLeft}
                    y1={y}
                    x2={width - padRight}
                    y2={y}
                    stroke={isZero ? '#94A3B8' : '#E2E8F0'}
                    strokeWidth={isZero ? 1.25 : 1}
                    strokeDasharray={isZero ? '4 4' : undefined}
                  />
                  <text
                    x={padLeft - 10}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-slate-500 text-[11px] font-mono tabular-nums"
                  >
                    {tick > 0 ? `+${tick}%` : `${tick}%`}
                  </text>
                </g>
              );
            })}

            {/* Highlight selected period column */}
            <line
              x1={getX(selectedPeriodIdx)}
              y1={padTop}
              x2={getX(selectedPeriodIdx)}
              y2={height - padBottom}
              stroke="#0F172A"
              strokeOpacity="0.16"
              strokeWidth="1.5"
            />

            {FORECAST_DATA.map((series) => {
              if (!visibleItems[series.itemId]) return null;
              const points = series.periods
                .map((p, idx) => `${getX(idx)},${getY(p.percent)}`)
                .join(' ');
              return (
                <g key={series.itemId}>
                  <polyline
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={points}
                  />
                  {series.periods.map((p, idx) => {
                    const cx = getX(idx);
                    const cy = getY(p.percent);
                    const isSelected = idx === selectedPeriodIdx;
                    return (
                      <circle
                        key={p.periodLabel}
                        cx={cx}
                        cy={cy}
                        r={isSelected ? 5.5 : 3.75}
                        fill={isSelected ? series.color : '#FFFFFF'}
                        stroke={series.color}
                        strokeWidth="2.2"
                        className="cursor-pointer"
                        onClick={() => setSelectedPeriodIdx(idx)}
                      />
                    );
                  })}
                </g>
              );
            })}

            {FORECAST_PERIODS.map((label, idx) => {
              const x = getX(idx);
              const isSelected = idx === selectedPeriodIdx;
              return (
                <g
                  key={label}
                  className="cursor-pointer"
                  onClick={() => setSelectedPeriodIdx(idx)}
                >
                  <rect
                    x={x - 42}
                    y={padTop}
                    width={84}
                    height={plotH + 34}
                    fill="transparent"
                  />
                  <text
                    x={x}
                    y={height - 12}
                    textAnchor="middle"
                    className={`text-[11px] font-mono tabular-nums ${
                      isSelected
                        ? 'fill-slate-900 font-semibold'
                        : 'fill-slate-500'
                    }`}
                  >
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected period inspector */}
        <div className="xl:col-span-4 bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <span className="text-xs font-medium text-slate-500">
              Periode terpilih (WIB)
            </span>
            <span className="text-xs font-mono font-semibold text-slate-900 tabular-nums">
              {FORECAST_PERIODS[selectedPeriodIdx]}
            </span>
          </div>

          <div className="flex items-center gap-1 mt-3 mb-3 overflow-x-auto pb-1">
            {FORECAST_PERIODS.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedPeriodIdx(idx)}
                className={`px-2 py-1 text-[11px] font-mono rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === selectedPeriodIdx
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {label.split(' ')[2]}
              </button>
            ))}
          </div>

          <ul className="divide-y divide-slate-200">
            {FORECAST_DATA.map((series) => {
              const point = series.periods[selectedPeriodIdx];
              const isPositive = point.percent >= 0;
              return (
                <li
                  key={series.itemId}
                  className={`py-2.5 flex items-center justify-between gap-3 ${
                    visibleItems[series.itemId] ? 'opacity-100' : 'opacity-40'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ItemArtwork icon={series.icon} className="w-6 h-6 shrink-0" />
                    <span className="text-sm font-medium text-slate-900 truncate">
                      {series.name}
                    </span>
                  </div>
                  <div className="text-right font-mono tabular-nums shrink-0">
                    <div className="text-sm font-semibold text-slate-900">
                      ${point.price.toFixed(2)}
                    </div>
                    <div
                      className={`text-xs font-medium ${
                        isPositive ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {isPositive ? `+${point.percent.toFixed(1)}%` : `${point.percent.toFixed(1)}%`}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};
