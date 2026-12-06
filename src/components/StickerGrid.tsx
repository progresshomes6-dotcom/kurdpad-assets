import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Search, Smile, X } from 'lucide-react';
import { StickerCategory, StickerRecord } from '../types';

interface StickerGridProps {
  stickers: StickerRecord[];
  onAttachSticker: (sticker: StickerRecord) => void;
}

const STICKER_CATEGORIES: StickerCategory[] = [
  'All',
  'Kurd',
  'Newroz',
  'Eid',
  'Family',
  'Greetings',
  'Football',
];

export const StickerGrid: React.FC<StickerGridProps> = ({
  stickers,
  onAttachSticker,
}) => {
  const [category, setCategory] = useState<StickerCategory>('All');
  const [query, setQuery] = useState('');
  const [copiedPath, setCopiedPath] = useState<string | null>(null);
  const [failedSet, setFailedSet] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return stickers.filter((s) => {
      if (category !== 'All' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.filename.toLowerCase().includes(q)
      );
    });
  }, [stickers, category, query]);

  const copyPath = async (stickerPath: string) => {
    await navigator.clipboard.writeText(stickerPath);
    setCopiedPath(stickerPath);
    window.setTimeout(() => setCopiedPath(null), 1200);
  };

  return (
    <section id="stickers" className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Sticker Packs
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Browse all <span className="tabular-nums font-medium">{stickers.length}</span> stickers indexed in <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">stickers.json</code>. Click any sticker to test it in the message strip.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter stickers by name..."
            aria-label="Filter stickers"
            className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear sticker search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {STICKER_CATEGORIES.map((cat) => (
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
          Showing {filtered.length} of {stickers.length}
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-sm font-medium text-slate-900">
            No stickers match your filter
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-3 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            Show All Stickers
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {filtered.map((sticker) => {
            const isFailed = failedSet.has(sticker.filename);
            const isCopied = copiedPath === sticker.path;
            return (
              <div
                key={sticker.filename}
                className="group bg-white border border-slate-200 hover:border-slate-300 rounded-xl p-2.5 flex flex-col justify-between transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onAttachSticker(sticker)}
                  title={`Attach ${sticker.name} to message preview`}
                  className="aspect-square w-full rounded-lg bg-slate-50 flex items-center justify-center p-2 overflow-hidden cursor-pointer"
                >
                  {isFailed ? (
                    <div className="flex flex-col items-center text-slate-400">
                      <Smile className="w-5 h-5 mb-1" />
                      <span className="text-[10px] truncate max-w-full">
                        {sticker.filename}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={sticker.path}
                      alt={sticker.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedSet((prev) =>
                          new Set(prev).add(sticker.filename)
                        )
                      }
                      className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-105"
                    />
                  )}
                </button>

                <div className="mt-2 flex items-center justify-between gap-1">
                  <span className="text-[11px] font-mono text-slate-500 truncate">
                    {sticker.filename.replace('.png', '')}
                  </span>
                  <div className="flex items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => copyPath(sticker.path)}
                      aria-label={`Copy path for ${sticker.filename}`}
                      className="p-1 text-slate-400 hover:text-slate-800 rounded cursor-pointer"
                    >
                      {isCopied ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3" />
                      )}
                    </button>
                    <a
                      href={sticker.path}
                      download={sticker.filename}
                      aria-label={`Download ${sticker.filename}`}
                      className="p-1 text-slate-400 hover:text-slate-800 rounded"
                    >
                      <Download className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
