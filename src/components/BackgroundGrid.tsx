import React, { useState } from 'react';
import { Download, Image as ImageIcon } from 'lucide-react';
import { BackgroundRecord } from '../types';

interface BackgroundGridProps {
  backgrounds: BackgroundRecord[];
  selectedBackgroundId: string | null;
  onSelectBackground: (bg: BackgroundRecord | null) => void;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(0)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export const BackgroundGrid: React.FC<BackgroundGridProps> = ({
  backgrounds,
  selectedBackgroundId,
  onSelectBackground,
}) => {
  const [failedIds, setFailedIds] = useState<Set<string>>(new Set());

  const markFailed = (id: string) => {
    setFailedIds((prev) => new Set(prev).add(id));
  };

  return (
    <section id="backgrounds" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Keyboard Backgrounds
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Apply any of the <span className="tabular-nums font-medium">{backgrounds.length}</span> PNG backdrops behind the active theme in the live keyboard preview.
          </p>
        </div>

        {selectedBackgroundId && (
          <button
            type="button"
            onClick={() => onSelectBackground(null)}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Clear Active Backdrop
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {backgrounds.map((bg) => {
          const isSelected = bg.id === selectedBackgroundId;
          const hasFailed = failedIds.has(bg.id);

          return (
            <div
              key={bg.id}
              className={`bg-white rounded-xl border overflow-hidden transition-all ${
                isSelected
                  ? 'border-slate-900 ring-2 ring-slate-900/10'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => onSelectBackground(isSelected ? null : bg)}
                className="block w-full aspect-[16/9] bg-slate-100 relative overflow-hidden cursor-pointer focus:outline-none"
              >
                {hasFailed ? (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-4">
                    <ImageIcon className="w-6 h-6 mb-1.5" />
                    <span className="text-xs font-medium">{bg.name}</span>
                  </div>
                ) : (
                  <img
                    src={bg.path}
                    alt={bg.name}
                    referrerPolicy="no-referrer"
                    onError={() => markFailed(bg.id)}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                )}
              </button>

              <div className="p-3.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 truncate">
                    {bg.name}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-0.5 truncate">
                    <span className="font-mono truncate">{bg.filename}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums shrink-0">
                      {formatBytes(bg.bytes)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectBackground(isSelected ? null : bg)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {isSelected ? 'Applied' : 'Preview'}
                  </button>
                  <a
                    href={bg.path}
                    download={bg.filename}
                    aria-label={`Download ${bg.filename}`}
                    className="p-1.5 text-slate-500 hover:text-slate-900 rounded-md hover:bg-slate-100 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
