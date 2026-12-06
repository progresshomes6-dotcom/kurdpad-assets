import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Copy,
  Download,
  Plus,
  Redo2,
  Trash2,
  Undo2,
} from 'lucide-react';
import { ThemeRecord } from '../types';

type BuilderLang = 'sorani' | 'kurmanji-badini' | 'arabic' | 'english';
type BuilderLayer = 'base' | 'shift';
type KeyWidthMode = 'narrow' | 'normal' | 'wide';

interface BuilderKey {
  id: string;
  label: string;
  corner: string;
  holdChars: string;
  width: KeyWidthMode;
  heightPct: number;
}

interface CustomBuilderProps {
  theme: ThemeRecord;
}

const INITIAL_ROWS: Record<BuilderLang, BuilderKey[][]> = {
  sorani: [
    [
      { id: 's1', label: 'ق', corner: '١', holdChars: '١ غ', width: 'normal', heightPct: 100 },
      { id: 's2', label: 'و', corner: 'وو', holdChars: 'وو ۆ ٢', width: 'normal', heightPct: 100 },
      { id: 's3', label: 'ە', corner: '٣', holdChars: 'ع ٣', width: 'normal', heightPct: 100 },
      { id: 's4', label: 'ر', corner: 'ڕ', holdChars: 'ڕ ٤', width: 'normal', heightPct: 100 },
      { id: 's5', label: 'ت', corner: '٥', holdChars: 'ط ٥', width: 'normal', heightPct: 100 },
      { id: 's6', label: 'ی', corner: 'ێ', holdChars: 'ێ ٦', width: 'normal', heightPct: 100 },
      { id: 's7', label: 'ئ', corner: '٧', holdChars: 'ء ٧', width: 'normal', heightPct: 100 },
      { id: 's8', label: 'ح', corner: '٨', holdChars: 'ه ٨', width: 'normal', heightPct: 100 },
      { id: 's9', label: 'ۆ', corner: '٩', holdChars: '٩', width: 'normal', heightPct: 100 },
      { id: 's10', label: 'پ', corner: '٠', holdChars: '٠', width: 'normal', heightPct: 100 },
    ],
    [
      { id: 's11', label: 'ا', corner: '', holdChars: 'آ أ إ', width: 'normal', heightPct: 100 },
      { id: 's12', label: 'س', corner: '', holdChars: 'ش', width: 'normal', heightPct: 100 },
      { id: 's13', label: 'د', corner: '', holdChars: 'ذ', width: 'normal', heightPct: 100 },
      { id: 's14', label: 'ف', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's15', label: 'گ', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's16', label: 'ه', corner: '', holdChars: 'ھ', width: 'normal', heightPct: 100 },
      { id: 's17', label: 'ژ', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's18', label: 'ک', corner: '', holdChars: 'ك', width: 'normal', heightPct: 100 },
      { id: 's19', label: 'ل', corner: 'ڵ', holdChars: 'ڵ', width: 'normal', heightPct: 100 },
    ],
    [
      { id: 's20', label: 'ز', corner: '', holdChars: 'ض', width: 'normal', heightPct: 100 },
      { id: 's21', label: 'خ', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's22', label: 'ج', corner: '', holdChars: 'چ', width: 'normal', heightPct: 100 },
      { id: 's23', label: 'ڤ', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's24', label: 'ب', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's25', label: 'ن', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's26', label: 'م', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 's27', label: 'چ', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
    ],
  ],
  'kurmanji-badini': [
    [
      { id: 'k1', label: 'q', corner: '1', holdChars: '1', width: 'normal', heightPct: 100 },
      { id: 'k2', label: 'w', corner: '2', holdChars: '2', width: 'normal', heightPct: 100 },
      { id: 'k3', label: 'e', corner: 'ê', holdChars: 'ê 3', width: 'normal', heightPct: 100 },
      { id: 'k4', label: 'r', corner: '4', holdChars: '4', width: 'normal', heightPct: 100 },
      { id: 'k5', label: 't', corner: '5', holdChars: '5', width: 'normal', heightPct: 100 },
      { id: 'k6', label: 'y', corner: '6', holdChars: '6', width: 'normal', heightPct: 100 },
      { id: 'k7', label: 'u', corner: 'û', holdChars: 'û 7', width: 'normal', heightPct: 100 },
      { id: 'k8', label: 'i', corner: 'î', holdChars: 'î 8', width: 'normal', heightPct: 100 },
      { id: 'k9', label: 'o', corner: '9', holdChars: '9', width: 'normal', heightPct: 100 },
      { id: 'k10', label: 'p', corner: '0', holdChars: '0', width: 'normal', heightPct: 100 },
    ],
    [
      { id: 'k11', label: 'a', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k12', label: 's', corner: 'ş', holdChars: 'ş', width: 'normal', heightPct: 100 },
      { id: 'k13', label: 'd', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k14', label: 'f', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k15', label: 'g', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k16', label: 'h', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k17', label: 'j', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k18', label: 'k', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k19', label: 'l', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
      { id: 'k20', label: 'ş', corner: '', holdChars: '', width: 'normal', heightPct: 100 },
    ],
  ],
  arabic: [
    [
      { id: 'a1', label: 'ض', corner: '١', holdChars: '١', width: 'normal', heightPct: 100 },
      { id: 'a2', label: 'ص', corner: '٢', holdChars: '٢', width: 'normal', heightPct: 100 },
      { id: 'a3', label: 'ث', corner: '٣', holdChars: '٣', width: 'normal', heightPct: 100 },
      { id: 'a4', label: 'ق', corner: '٤', holdChars: '٤', width: 'normal', heightPct: 100 },
      { id: 'a5', label: 'ف', corner: '٥', holdChars: '٥', width: 'normal', heightPct: 100 },
      { id: 'a6', label: 'غ', corner: '٦', holdChars: '٦', width: 'normal', heightPct: 100 },
      { id: 'a7', label: 'ع', corner: '٧', holdChars: '٧', width: 'normal', heightPct: 100 },
      { id: 'a8', label: 'ه', corner: '٨', holdChars: '٨', width: 'normal', heightPct: 100 },
      { id: 'a9', label: 'خ', corner: '٩', holdChars: '٩', width: 'normal', heightPct: 100 },
      { id: 'a10', label: 'ح', corner: '٠', holdChars: '٠', width: 'normal', heightPct: 100 },
    ],
  ],
  english: [
    [
      { id: 'e1', label: 'q', corner: '1', holdChars: '1', width: 'normal', heightPct: 100 },
      { id: 'e2', label: 'w', corner: '2', holdChars: '2', width: 'normal', heightPct: 100 },
      { id: 'e3', label: 'e', corner: '3', holdChars: '3', width: 'normal', heightPct: 100 },
      { id: 'e4', label: 'r', corner: '4', holdChars: '4', width: 'normal', heightPct: 100 },
      { id: 'e5', label: 't', corner: '5', holdChars: '5', width: 'normal', heightPct: 100 },
      { id: 'e6', label: 'y', corner: '6', holdChars: '6', width: 'normal', heightPct: 100 },
      { id: 'e7', label: 'u', corner: '7', holdChars: '7', width: 'normal', heightPct: 100 },
      { id: 'e8', label: 'i', corner: '8', holdChars: '8', width: 'normal', heightPct: 100 },
      { id: 'e9', label: 'o', corner: '9', holdChars: '9', width: 'normal', heightPct: 100 },
      { id: 'e10', label: 'p', corner: '0', holdChars: '0', width: 'normal', heightPct: 100 },
    ],
  ],
};

const LANG_TABS: Array<{ id: BuilderLang; label: string }> = [
  { id: 'sorani', label: 'کوردی سۆرانی' },
  { id: 'english', label: 'ئینگلیزی' },
  { id: 'arabic', label: 'عەرەبی' },
  { id: 'kurmanji-badini', label: 'کورمانجی (بادینی)' },
];

export const CustomBuilder: React.FC<CustomBuilderProps> = ({ theme }) => {
  const [lang, setLang] = useState<BuilderLang>('sorani');
  const [layer, setLayer] = useState<BuilderLayer>('base');
  const [rows, setRows] = useState<BuilderKey[][]>(INITIAL_ROWS.sorani);
  const [history, setHistory] = useState<BuilderKey[][][]>([]);
  const [future, setFuture] = useState<BuilderKey[][][]>([]);
  const [selectedCoord, setSelectedCoord] = useState<{
    row: number;
    col: number;
  }>({ row: 0, col: 0 });
  const [copiedLayout, setCopiedLayout] = useState(false);

  const selectedKey = rows[selectedCoord.row]?.[selectedCoord.col] ?? null;

  const commitRows = (nextRows: BuilderKey[][]) => {
    setHistory((prev) => [...prev.slice(-24), rows]);
    setFuture([]);
    setRows(nextRows);
  };

  const handleLangSwitch = (nextLang: BuilderLang) => {
    setLang(nextLang);
    setRows(INITIAL_ROWS[nextLang]);
    setHistory([]);
    setFuture([]);
    setSelectedCoord({ row: 0, col: 0 });
  };

  const handleUndo = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [rows, ...f]);
    setRows(prev);
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setHistory((h) => [...h, rows]);
    setRows(next);
  };

  const updateSelectedKey = (patch: Partial<BuilderKey>) => {
    if (!selectedKey) return;
    const next = rows.map((r, rIdx) =>
      rIdx === selectedCoord.row
        ? r.map((k, cIdx) =>
            cIdx === selectedCoord.col ? { ...k, ...patch } : k
          )
        : r
    );
    commitRows(next);
  };

  const moveKey = (direction: 'left' | 'right' | 'up' | 'down') => {
    if (!selectedKey) return;
    const { row, col } = selectedCoord;
    const next = rows.map((r) => [...r]);

    if (direction === 'left') {
      const targetCol = col - 1;
      if (targetCol < 0) return;
      [next[row][col], next[row][targetCol]] = [
        next[row][targetCol],
        next[row][col],
      ];
      commitRows(next);
      setSelectedCoord({ row, col: targetCol });
    } else if (direction === 'right') {
      const targetCol = col + 1;
      if (targetCol >= next[row].length) return;
      [next[row][col], next[row][targetCol]] = [
        next[row][targetCol],
        next[row][col],
      ];
      commitRows(next);
      setSelectedCoord({ row, col: targetCol });
    } else if (direction === 'up') {
      if (row <= 0) return;
      const [item] = next[row].splice(col, 1);
      const targetCol = Math.min(col, next[row - 1].length);
      next[row - 1].splice(targetCol, 0, item);
      commitRows(next);
      setSelectedCoord({ row: row - 1, col: targetCol });
    } else if (direction === 'down') {
      if (row >= next.length - 1) return;
      const [item] = next[row].splice(col, 1);
      const targetCol = Math.min(col, next[row + 1].length);
      next[row + 1].splice(targetCol, 0, item);
      commitRows(next);
      setSelectedCoord({ row: row + 1, col: targetCol });
    }
  };

  const duplicateSelectedKey = () => {
    if (!selectedKey) return;
    const { row, col } = selectedCoord;
    const clone: BuilderKey = {
      ...selectedKey,
      id: `${selectedKey.id}-copy-${Date.now()}`,
    };
    const next = rows.map((r, rIdx) =>
      rIdx === row ? [...r.slice(0, col + 1), clone, ...r.slice(col + 1)] : r
    );
    commitRows(next);
    setSelectedCoord({ row, col: col + 1 });
  };

  const deleteSelectedKey = () => {
    if (!selectedKey) return;
    const { row, col } = selectedCoord;
    if (rows[row].length <= 1 && rows.length <= 1) return;
    const next = rows
      .map((r, rIdx) => (rIdx === row ? r.filter((_, cIdx) => cIdx !== col) : r))
      .filter((r) => r.length > 0);
    commitRows(next);
    const nextRow = Math.min(row, next.length - 1);
    const nextCol = Math.min(col, next[nextRow].length - 1);
    setSelectedCoord({ row: nextRow, col: nextCol });
  };

  const appendHoldPreset = (preset: string) => {
    if (!selectedKey) return;
    const existing = selectedKey.holdChars.trim();
    updateSelectedKey({
      holdChars: existing ? `${existing} ${preset}` : preset,
    });
  };

  const addQuickKey = (label: string) => {
    const newKey: BuilderKey = {
      id: `custom-${Date.now()}`,
      label,
      corner: '',
      holdChars: '',
      width: 'normal',
      heightPct: 100,
    };
    const targetRow = selectedCoord.row;
    const next = rows.map((r, rIdx) =>
      rIdx === targetRow ? [...r, newKey] : r
    );
    commitRows(next);
    setSelectedCoord({ row: targetRow, col: next[targetRow].length - 1 });
  };

  const handleExportLayout = async () => {
    const payload = JSON.stringify({ lang, layer, rows }, null, 2);
    await navigator.clipboard.writeText(payload);
    setCopiedLayout(true);
    window.setTimeout(() => setCopiedLayout(false), 1600);
  };

  const { tokens } = theme;

  return (
    <section id="builder" className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            Custom Keyboard Builder
          </h2>
          <p className="text-sm text-slate-600 mt-1" dir="rtl">
            دروستکردنی کیبۆردی تایبەت — هەموو دوگمەکانی چەپ، ڕاست، سەر، خوار، کۆپی و سڕین بە تەواوی و بەبێ بڕینی نوسین کاردەکەن.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0}
            aria-label="Undo"
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={future.length === 0}
            aria-label="Redo"
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
          >
            <Redo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleExportLayout}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-normal"
          >
            {copiedLayout ? (
              <>
                <Check className="w-3.5 h-3.5" />
                پاشەکەوتکرا
              </>
            ) : (
              <>
                <Download className="w-3.5 h-3.5" />
                پاشەکەوتکردن
              </>
            )}
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        {/* Language & Layer Selectors — full labels with zero truncation */}
        <div
          dir="rtl"
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-3"
        >
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-lg">
            {LANG_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleLangSwitch(tab.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-normal ${
                  lang === tab.id
                    ? 'bg-emerald-700 text-white shadow-sm'
                    : 'text-slate-700 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setLayer('base')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-normal ${
                layer === 'base'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              پەڕەی ئاسایی
            </button>
            <button
              type="button"
              onClick={() => setLayer('shift')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer leading-normal ${
                layer === 'shift'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-slate-700 hover:text-slate-900'
              }`}
            >
              پەڕەی Shift
            </button>
          </div>
        </div>

        {/* Interactive Layout Canvas */}
        <div
          className="rounded-xl p-3 border space-y-2"
          style={{
            backgroundColor: tokens.background,
            borderColor: tokens.border,
          }}
        >
          {rows.map((row, rIdx) => (
            <div key={rIdx} className="flex items-center gap-1.5">
              {row.map((keyItem, cIdx) => {
                const isSelected =
                  selectedCoord.row === rIdx && selectedCoord.col === cIdx;
                const widthFlex =
                  keyItem.width === 'wide'
                    ? 'flex-[1.5]'
                    : keyItem.width === 'narrow'
                      ? 'flex-[0.75]'
                      : 'flex-1';
                const heightPx = Math.round((44 * keyItem.heightPct) / 100);

                return (
                  <button
                    key={keyItem.id}
                    type="button"
                    onClick={() => setSelectedCoord({ row: rIdx, col: cIdx })}
                    className={`${widthFlex} relative rounded-md border flex items-center justify-center transition-all cursor-pointer`}
                    style={{
                      height: `${heightPx}px`,
                      backgroundColor: tokens.keyBg,
                      color: tokens.text,
                      borderColor: isSelected ? '#10B981' : tokens.border,
                      boxShadow: isSelected
                        ? '0 0 0 2px #10B981'
                        : undefined,
                    }}
                  >
                    {keyItem.corner && (
                      <span
                        className="absolute top-0.5 right-1 text-[10px] leading-none"
                        style={{ color: tokens.subText }}
                      >
                        {keyItem.corner}
                      </span>
                    )}
                    <span className="text-sm font-medium leading-normal">
                      {layer === 'shift'
                        ? keyItem.label.toUpperCase()
                        : keyItem.label}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        {/* Key Editor Controls */}
        {selectedKey && (
          <div dir="rtl" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  ناوی سەر دوگمە (ئارەزوومەندانە)
                </label>
                <input
                  type="text"
                  value={selectedKey.label}
                  onChange={(e) =>
                    updateSelectedKey({ label: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  نیشانەی گۆشە
                </label>
                <input
                  type="text"
                  value={selectedKey.corner}
                  onChange={(e) =>
                    updateSelectedKey({ corner: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">
                  پیتی ڕاگرتن (بە بۆشایی جیایان بکەوە)
                </label>
                <input
                  type="text"
                  value={selectedKey.holdChars}
                  onChange={(e) =>
                    updateSelectedKey({ holdChars: e.target.value })
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg bg-slate-50 focus:bg-white focus:outline-none focus:border-emerald-700"
                />
                <div className="flex flex-wrap items-center gap-1.5 mt-2">
                  <button
                    type="button"
                    onClick={() => appendHoldPreset('١ ٢ ٣')}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-emerald-700/40 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 cursor-pointer leading-normal"
                  >
                    + ١..٣
                  </button>
                  <button
                    type="button"
                    onClick={() => appendHoldPreset('٠ ١ ٢ ٣ ٤ ٥ ٦ ٧ ٨ ٩')}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-emerald-700/40 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 cursor-pointer leading-normal"
                  >
                    + ٠..٩
                  </button>
                  <button
                    type="button"
                    onClick={() => appendHoldPreset('؟ ! ، ؛')}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-emerald-700/40 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 cursor-pointer leading-normal"
                  >
                    + نیشانە
                  </button>
                  <button
                    type="button"
                    onClick={() => appendHoldPreset('َ ُ ِ ّ ْ')}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-emerald-700/40 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 cursor-pointer leading-normal"
                  >
                    + حەرەکە
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSelectedKey({ holdChars: '' })}
                    className="px-2.5 py-1.5 text-xs rounded-md border border-slate-300 text-slate-700 bg-white hover:bg-slate-50 cursor-pointer leading-normal"
                  >
                    پاککردنەوەی لاوەکی
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {/* Width Selector (پانی دوگمە) */}
              <div>
                <div className="text-xs font-medium text-slate-700 mb-1.5">
                  پانی دوگمە
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'wide', label: 'پان' },
                      { id: 'normal', label: 'ئاسایی' },
                      { id: 'narrow', label: 'باریک' },
                    ] as Array<{ id: KeyWidthMode; label: string }>
                  ).map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => updateSelectedKey({ width: w.id })}
                      className={`py-2 px-3 rounded-lg text-xs font-medium border transition-colors cursor-pointer leading-normal ${
                        selectedKey.width === w.id
                          ? 'bg-emerald-700 text-white border-emerald-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {w.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Height Selector (بەرزی دوگمە) */}
              <div>
                <div className="text-xs font-medium text-slate-700 mb-1.5">
                  بەرزی دوگمە
                </div>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      updateSelectedKey({
                        heightPct: Math.max(70, selectedKey.heightPct - 10),
                      })
                    }
                    className="px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-semibold cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-sm font-mono tabular-nums text-slate-800">
                    {selectedKey.heightPct}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateSelectedKey({
                        heightPct: Math.min(140, selectedKey.heightPct + 10),
                      })
                    }
                    className="px-4 py-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-sm font-semibold cursor-pointer"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSelectedKey({ heightPct: 100 })}
                    className="px-4 py-2 rounded-lg border border-emerald-700/40 text-emerald-800 bg-white hover:bg-emerald-50 text-xs font-medium cursor-pointer leading-normal"
                  >
                    ئاسایی
                  </button>
                </div>
              </div>

              {/* Quick Add Key */}
              <div>
                <div className="text-xs font-medium text-slate-700 mb-1.5">
                  پێداویستی و دوگمە خێراکان
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {['ڵ', 'ڕ', 'ێ', 'ۆ', 'ڤ', 'گ', 'چ', 'ژ'].map((ch) => (
                    <button
                      key={ch}
                      type="button"
                      onClick={() => addQuickKey(ch)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-800 cursor-pointer leading-normal"
                    >
                      <Plus className="w-3 h-3" />
                      {ch}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Action Toolbar — Fixed generous height & line-height so چەپ / ڕاست / سەر / خوار / کۆپی / سڕین never clip */}
        <div
          dir="rtl"
          className="pt-4 border-t border-slate-200 grid grid-cols-3 sm:grid-cols-6 gap-2.5"
        >
          <button
            type="button"
            onClick={() => moveKey('right')}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              ڕاست
            </span>
          </button>

          <button
            type="button"
            onClick={() => moveKey('left')}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              چەپ
            </span>
          </button>

          <button
            type="button"
            onClick={() => moveKey('up')}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              سەر
            </span>
          </button>

          <button
            type="button"
            onClick={() => moveKey('down')}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
          >
            <ArrowDown className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              خوار
            </span>
          </button>

          <button
            type="button"
            onClick={duplicateSelectedKey}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 flex flex-col items-center justify-center gap-1.5 text-slate-800 transition-colors cursor-pointer"
          >
            <Copy className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              کۆپی
            </span>
          </button>

          <button
            type="button"
            onClick={deleteSelectedKey}
            className="min-h-[68px] py-2.5 px-2 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 flex flex-col items-center justify-center gap-1.5 text-rose-700 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4 shrink-0" />
            <span className="text-xs font-medium leading-[1.4] whitespace-nowrap">
              سڕین
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
