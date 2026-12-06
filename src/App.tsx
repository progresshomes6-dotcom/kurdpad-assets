import React, { useEffect, useState } from 'react';
import {
  AssetCatalog,
  BackgroundRecord,
  StickerRecord,
  ThemeRecord,
} from './types';
import { KeyboardStudio } from './components/KeyboardStudio';
import { CustomBuilder } from './components/CustomBuilder';
import { ThemeGrid } from './components/ThemeGrid';
import { BackgroundGrid } from './components/BackgroundGrid';
import { StickerGrid } from './components/StickerGrid';
import { EndpointsPanel } from './components/EndpointsPanel';

export function App() {
  const [catalog, setCatalog] = useState<AssetCatalog | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedTheme, setSelectedTheme] = useState<ThemeRecord | null>(null);
  const [selectedBackground, setSelectedBackground] =
    useState<BackgroundRecord | null>(null);
  const [attachedStickers, setAttachedStickers] = useState<StickerRecord[]>([]);

  const loadCatalog = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/catalog');
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as AssetCatalog;
      setCatalog(data);
      const preferred =
        data.themes.find((t) => t.id === 'kurdistan-flag') ??
        data.themes[0] ??
        null;
      setSelectedTheme(preferred);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load asset catalog'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCatalog();
  }, []);

  const handleAttachSticker = (sticker: StickerRecord) => {
    setAttachedStickers((prev) => [...prev.slice(-7), sticker]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRemoveSticker = (index: number) => {
    setAttachedStickers((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Kurd Pad Assets
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <a
              href="#themes"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Themes
            </a>
            <a
              href="#builder"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Builder
            </a>
            <a
              href="#backgrounds"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Backgrounds
            </a>
            <a
              href="#stickers"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Stickers
            </a>
            <a
              href="#endpoints"
              className="hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              Endpoints
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href="/stickers.json"
              download="stickers.json"
              className="inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Download Manifest
            </a>
          </div>
        </div>
      </header>

      <main
        id="top"
        className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 space-y-12"
      >
        {/* Editorial Intro & Live Counts */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="max-w-2xl">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 [text-wrap:balance]">
              Kurdish Keyboard Asset Studio
            </h1>
            <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
              Preview themes, backgrounds, and sticker packs for the Kurd Pad
              keyboard across Sorani, Kurmancî, and English layouts.
            </p>
          </div>

          {catalog && (
            <div className="flex items-center gap-4 text-sm text-slate-600 shrink-0">
              <span>
                <strong className="font-semibold text-slate-900 tabular-nums">
                  {catalog.counts.themes}
                </strong>{' '}
                Themes
              </span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span>
                <strong className="font-semibold text-slate-900 tabular-nums">
                  {catalog.counts.backgrounds}
                </strong>{' '}
                Backgrounds
              </span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span>
                <strong className="font-semibold text-slate-900 tabular-nums">
                  {catalog.counts.stickers}
                </strong>{' '}
                Stickers
              </span>
            </div>
          )}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 h-96 bg-white border border-slate-200 rounded-xl animate-pulse" />
            <div className="lg:col-span-5 h-96 bg-white border border-slate-200 rounded-xl animate-pulse" />
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
            <p className="text-base font-semibold text-slate-900">
              Failed to load Kurd Pad assets
            </p>
            <p className="text-sm text-slate-600 mt-1">{error}</p>
            <button
              type="button"
              onClick={loadCatalog}
              className="mt-4 px-4 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Populated Studio */}
        {!loading && !error && catalog && selectedTheme && (
          <>
            <KeyboardStudio
              theme={selectedTheme}
              background={selectedBackground}
              attachedStickers={attachedStickers}
              onClearBackground={() => setSelectedBackground(null)}
              onRemoveSticker={handleRemoveSticker}
            />

            <CustomBuilder theme={selectedTheme} />

            <ThemeGrid
              themes={catalog.themes}
              selectedThemeId={selectedTheme.id}
              onSelectTheme={(theme) => setSelectedTheme(theme)}
            />

            <BackgroundGrid
              backgrounds={catalog.backgrounds}
              selectedBackgroundId={selectedBackground?.id ?? null}
              onSelectBackground={(bg) => setSelectedBackground(bg)}
            />

            <StickerGrid
              stickers={catalog.stickers}
              onAttachSticker={handleAttachSticker}
            />

            <EndpointsPanel catalog={catalog} activeTheme={selectedTheme} />
          </>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <span>Kurd Pad Assets Repository</span>
          <div className="flex items-center gap-4">
            <a href="/stickers.json" className="hover:text-slate-900">
              stickers.json
            </a>
            <a href="/api/catalog" className="hover:text-slate-900">
              API Catalog
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
