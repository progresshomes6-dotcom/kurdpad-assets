import React, { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { AssetCatalog, ThemeRecord } from '../types';

interface EndpointsPanelProps {
  catalog: AssetCatalog;
  activeTheme: ThemeRecord;
}

export const EndpointsPanel: React.FC<EndpointsPanelProps> = ({
  catalog,
  activeTheme,
}) => {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const endpoints = [
    {
      label: 'Sticker Manifest',
      path: '/stickers.json',
      description: `Version ${catalog.version} index listing all ${catalog.counts.stickers} sticker filenames.`,
    },
    {
      label: 'Active Theme JSON',
      path: activeTheme.path,
      description: `On-demand color and look definition for ${activeTheme.name}.`,
    },
    {
      label: 'Sample Background PNG',
      path: catalog.backgrounds[0]?.path || '/backgrounds/erbil_citadel.png',
      description: 'Direct static image asset fetched when selected by the keyboard client.',
    },
    {
      label: 'Catalog Index API',
      path: '/api/catalog',
      description: `Aggregated metadata feed across ${catalog.counts.themes} themes, ${catalog.counts.backgrounds} backgrounds, and ${catalog.counts.stickers} stickers.`,
    },
  ];

  const handleCopy = async (path: string) => {
    const fullUrl = `${window.location.origin}${path}`;
    await navigator.clipboard.writeText(fullUrl);
    setCopiedUrl(path);
    window.setTimeout(() => setCopiedUrl(null), 1400);
  };

  return (
    <section id="endpoints" className="space-y-4">
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Public Asset Endpoints
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          All original repository paths remain directly accessible with CORS enabled for Kurd Pad mobile clients.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="divide-y divide-slate-200">
          {endpoints.map((ep) => {
            const isCopied = copiedUrl === ep.path;
            return (
              <div
                key={ep.path}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-medium text-slate-900">
                      {ep.label}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <code className="text-xs font-mono text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      GET {ep.path}
                    </code>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {ep.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopy(ep.path)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Copied URL
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <a
                    href={ep.path}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-300 bg-white rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
