import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { ThemeCategory, ThemeRecord } from '../types';

interface ThemeGridProps {
  themes: ThemeRecord[];
  selectedThemeId: string;
  onSelectTheme: (theme: ThemeRecord) => void;
}

const CATEGORIES: ThemeCategory[] = [
  'All',
  'Cultural',
  'Gaming & Neon',
  'iOS & Material',
  'Dark',
  'Light',
];

export const ThemeGrid: React.FC<ThemeGridProps> = ({
  themes,
  selectedThemeId,
  onSelectTheme,
}) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ThemeCategory>('All');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return themes.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.tokens.accent.toLowerCase().includes(q)
      );
    });
  }, [themes, query, category]);

  return (
    <section id="themes" className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Keyboard Themes
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Select any of the <span className="tabular-nums font-medium">{themes.length}</span> theme presets to preview live on the keyboard above.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search themes or hex..."
            aria-label="Search themes"
            className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear theme search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <span className="text-xs text-slate-500 tabular-nums">
          Showing {filtered.length} of {themes.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            No matching themes found
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Try clearing your search query or switching theme categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-4 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((theme) => {
            const isSelected = theme.id === selectedThemeId;
            const { tokens } = theme;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => onSelectTheme(theme)}
                className={`group text-left bg-white rounded-xl border p-3.5 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-slate-900 ring-2 ring-slate-900/10'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Miniature Keyboard Swatch */}
                <div
                  className="rounded-lg p-2.5 border mb-3"
                  style={{
                    backgroundColor: tokens.background,
                    borderColor: tokens.border,
                  }}
                >
                  <div className="grid grid-cols-6 gap-1 mb-1">
                    {['ق', 'و', 'ە', 'ر', 'ت', 'ی'].map((glyph) => (
                      <span
                        key={glyph}
                        className="h-5 rounded flex items-center justify-center text-[11px] font-medium border"
                        style={{
                          backgroundColor: tokens.keyBg,
                          color: tokens.text,
                          borderColor: tokens.border,
                        }}
                      >
                        {glyph}
                      </span>
                    ))}
                  </div>
                  <div className="grid grid-cols-6 gap-1">
                    <span
                      className="h-4 rounded border"
                      style={{
                        backgroundColor: tokens.actionKeyBg,
                        borderColor: tokens.border,
                      }}
                    />
                    <span
                      className="col-span-4 h-4 rounded border"
                      style={{
                        backgroundColor: tokens.keyBg,
                        borderColor: tokens.border,
                      }}
                    />
                    <span
                      className="h-4 rounded"
                      style={{ backgroundColor: tokens.accent }}
                    />
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 truncate">
                      {theme.name}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5 truncate">
                      <span>{theme.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono uppercase tabular-nums">
                        {tokens.accent}
                      </span>
                    </div>
                  </div>
                  {isSelected && (
                    <span className="text-xs font-medium text-slate-900 shrink-0">
                      Active
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
