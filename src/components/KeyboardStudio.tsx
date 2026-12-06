import React, { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ImageOff,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  BackgroundRecord,
  KeyboardLayoutId,
  StickerRecord,
  SuggestionStyleDef,
  SuggestionStyleId,
  ThemeRecord,
} from '../types';
import { getRowsForLayout, KEYBOARD_LAYOUTS, KeyDef } from '../keyboardLayouts';

interface KeyboardStudioProps {
  theme: ThemeRecord;
  background: BackgroundRecord | null;
  attachedStickers: StickerRecord[];
  onClearBackground: () => void;
  onRemoveSticker: (index: number) => void;
}

const SAMPLE_PROMPTS: Record<KeyboardLayoutId, string> = {
  sorani: 'سڵاو! ئەمە تێستی کیبۆردی کورد پادە.',
  kurmanji: 'Silav! Ev ceribandina klavyeya Kurd Pad e.',
  english: 'Hello! Previewing Kurd Pad keyboard themes.',
};

const TOKEN_FIELDS: Array<{ key: keyof ThemeRecord['tokens']; label: string }> = [
  { key: 'background', label: 'Background' },
  { key: 'keyBg', label: 'Key Surface' },
  { key: 'keyPressed', label: 'Key Pressed' },
  { key: 'actionKeyBg', label: 'Action Key' },
  { key: 'text', label: 'Primary Text' },
  { key: 'subText', label: 'Sub Label' },
  { key: 'accent', label: 'Accent' },
  { key: 'border', label: 'Key Border' },
];

export const SUGGESTION_STYLES: SuggestionStyleDef[] = [
  { id: 'default', kuName: 'ئاسایی (بنەڕەت)', enName: 'Default' },
  { id: 'first-colored', kuName: 'یەکەمیان ڕەنگاوڕەنگ', enName: 'First Colored' },
  { id: 'gradient', kuName: 'گرادیەنتی ڕەنگاوڕەنگ', enName: 'Gradient' },
  { id: 'outlined', kuName: 'چوارچێوەی ڕەنگاوڕەنگ', enName: 'Outlined' },
  { id: 'underline', kuName: 'هێڵی ژێرەوە', enName: 'Underline' },
  { id: 'kurdistan-ribbon', kuName: 'شریتی کوردستان', enName: 'Kurdistan Ribbon', isSpecial: true },
  { id: 'floating-cards', kuName: 'کارتی سەرئاوکەوتوو', enName: 'Floating Cards', isSpecial: true },
  { id: 'neon-glow', kuName: 'ڕووناکی نیۆن', enName: 'Neon Glow', isSpecial: true },
  { id: 'split-pill', kuName: 'دوو ڕەنگی جیاواز', enName: 'Dual-Tone Split', isSpecial: true },
  { id: 'minimal-dot', kuName: 'خاڵی سەرەکی', enName: 'Accent Dot', isSpecial: true },
  { id: 'glass-blur', kuName: 'شووشەیی شەفاف', enName: 'Frosted Glass', isSpecial: true },
  { id: 'citadel-gold', kuName: 'زێڕینی قەڵا', enName: 'Citadel Gold', isSpecial: true },
];

export const KeyboardStudio: React.FC<KeyboardStudioProps> = ({
  theme,
  background,
  attachedStickers,
  onClearBackground,
  onRemoveSticker,
}) => {
  const [layoutId, setLayoutId] = useState<KeyboardLayoutId>('sorani');
  const [suggestionStyle, setSuggestionStyle] =
    useState<SuggestionStyleId>('kurdistan-ribbon');
  const [shifted, setShifted] = useState(false);
  const [symbols, setSymbols] = useState(false);
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [message, setMessage] = useState<string>(SAMPLE_PROMPTS.sorani);
  const [bgOpacity, setBgOpacity] = useState<number>(65);
  const [copiedJson, setCopiedJson] = useState(false);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const layout = KEYBOARD_LAYOUTS[layoutId];
  const rows = getRowsForLayout(layoutId, shifted, symbols);
  const { tokens } = theme;
  const isGlow = tokens.look === 'glow' || tokens.look === 'neon';
  const isGlossy = tokens.look === 'glossy';
  const isClassic = tokens.look === 'classic';

  const cycleLanguage = () => {
    const order: KeyboardLayoutId[] = ['sorani', 'kurmanji', 'english'];
    const next = order[(order.indexOf(layoutId) + 1) % order.length];
    setLayoutId(next);
    setShifted(false);
    setSymbols(false);
  };

  const handleLayoutChange = (next: KeyboardLayoutId) => {
    setLayoutId(next);
    setShifted(false);
    setSymbols(false);
    if (
      message === SAMPLE_PROMPTS.sorani ||
      message === SAMPLE_PROMPTS.kurmanji ||
      message === SAMPLE_PROMPTS.english
    ) {
      setMessage(SAMPLE_PROMPTS[next]);
    }
  };

  const handleKeyPress = (key: KeyDef, rowIndex: number, keyIndex: number) => {
    const id = `${rowIndex}-${keyIndex}`;
    setPressedKey(id);
    window.setTimeout(() => {
      setPressedKey((prev) => (prev === id ? null : prev));
    }, 150);

    if (key.action === 'shift') {
      setShifted((prev) => !prev);
      return;
    }
    if (key.action === 'symbols') {
      setSymbols((prev) => !prev);
      setShifted(false);
      return;
    }
    if (key.action === 'lang') {
      cycleLanguage();
      return;
    }
    if (key.action === 'backspace') {
      setMessage((prev) => prev.slice(0, -1));
      return;
    }
    if (key.action === 'enter') {
      setMessage((prev) => `${prev}\n`);
      return;
    }
    setMessage((prev) => prev + key.value);
    if (shifted && !symbols) {
      setShifted(false);
    }
  };

  const handleCopyJson = async () => {
    const payload = JSON.stringify(
      { ...theme.tokens, suggestionStyle },
      null,
      2
    );
    await navigator.clipboard.writeText(payload);
    setCopiedJson(true);
    window.setTimeout(() => setCopiedJson(false), 1800);
  };

  const handleCopyHex = async (hex: string) => {
    await navigator.clipboard.writeText(hex);
    setCopiedToken(hex);
    window.setTimeout(() => setCopiedToken(null), 1200);
  };

  const suggestions =
    layoutId === 'sorani'
      ? ['سڵاو', 'سڵاوتان لێبێت', 'سپاس']
      : layoutId === 'kurmanji'
        ? ['Silav', 'Spas dikim', 'Kurdistan']
        : ['Hello', 'Kurd Pad', 'Thanks'];

  const renderSuggestionChip = (word: string, index: number) => {
    const isPrimary = index === 0;
    const baseStyle: React.CSSProperties = {
      color: tokens.text,
      backgroundColor: tokens.keyBg,
      borderColor: 'transparent',
    };

    if (suggestionStyle === 'default') {
      return {
        className: 'px-3.5 py-1.5 rounded-full text-xs font-medium',
        style: {
          ...baseStyle,
          backgroundColor: `${tokens.keyBg}CC`,
        },
      };
    }

    if (suggestionStyle === 'first-colored') {
      return {
        className: 'px-3.5 py-1.5 rounded-full text-xs font-semibold',
        style: isPrimary
          ? {
              backgroundColor: tokens.accent,
              color: theme.isDark ? '#0F172A' : '#FFFFFF',
            }
          : baseStyle,
      };
    }

    if (suggestionStyle === 'gradient') {
      return {
        className: 'px-3.5 py-1.5 rounded-full text-xs font-semibold',
        style: isPrimary
          ? {
              backgroundImage: `linear-gradient(135deg, ${tokens.accent}, #0EA5E9)`,
              color: '#FFFFFF',
            }
          : baseStyle,
      };
    }

    if (suggestionStyle === 'outlined') {
      return {
        className: 'px-3.5 py-1.5 rounded-full text-xs font-medium border',
        style: {
          backgroundColor: 'transparent',
          color: tokens.text,
          borderColor: tokens.accent,
        },
      };
    }

    if (suggestionStyle === 'underline') {
      return {
        className: 'px-2.5 py-1 text-xs font-medium border-b-2 rounded-none',
        style: {
          backgroundColor: 'transparent',
          color: tokens.text,
          borderBottomColor: isPrimary ? tokens.accent : tokens.border,
        },
      };
    }

    if (suggestionStyle === 'kurdistan-ribbon') {
      return {
        className:
          'relative px-3.5 py-1.5 rounded-lg text-xs font-semibold border overflow-hidden',
        style: isPrimary
          ? {
              backgroundColor: tokens.keyBg,
              color: '#FEDD00',
              borderColor: '#FEDD00',
              backgroundImage:
                'linear-gradient(90deg, rgba(220,38,38,0.22) 0%, rgba(254,221,0,0.18) 50%, rgba(22,163,74,0.22) 100%)',
            }
          : {
              backgroundColor: `${tokens.keyBg}B3`,
              color: tokens.text,
              borderColor: `${tokens.border}80`,
            },
      };
    }

    if (suggestionStyle === 'floating-cards') {
      return {
        className:
          'px-3.5 py-1.5 rounded-xl text-xs font-medium border shadow-md',
        style: {
          backgroundColor: tokens.keyBg,
          color: isPrimary ? tokens.accent : tokens.text,
          borderColor: `${tokens.border}AA`,
          boxShadow: '0 4px 10px -2px rgba(0,0,0,0.28)',
        },
      };
    }

    if (suggestionStyle === 'neon-glow') {
      return {
        className: 'px-3.5 py-1.5 rounded-full text-xs font-semibold border',
        style: isPrimary
          ? {
              backgroundColor: `${tokens.accent}22`,
              color: tokens.accent,
              borderColor: tokens.accent,
              boxShadow: `0 0 12px ${tokens.accent}66`,
            }
          : {
              backgroundColor: 'transparent',
              color: tokens.subText,
              borderColor: `${tokens.border}66`,
            },
      };
    }

    if (suggestionStyle === 'split-pill') {
      return {
        className: 'px-3.5 py-1.5 rounded-lg text-xs font-semibold',
        style: isPrimary
          ? {
              backgroundColor: tokens.accent,
              color: theme.isDark ? '#0F172A' : '#FFFFFF',
            }
          : {
              backgroundColor: 'transparent',
              color: tokens.text,
            },
      };
    }

    if (suggestionStyle === 'minimal-dot') {
      return {
        className: 'px-2.5 py-1 text-xs font-medium flex items-center gap-1.5',
        style: {
          backgroundColor: 'transparent',
          color: isPrimary ? tokens.accent : tokens.text,
        },
      };
    }

    if (suggestionStyle === 'glass-blur') {
      return {
        className:
          'px-3.5 py-1.5 rounded-xl text-xs font-medium border backdrop-blur-md',
        style: {
          backgroundColor: 'rgba(255,255,255,0.12)',
          color: tokens.text,
          borderColor: isPrimary
            ? 'rgba(255,255,255,0.45)'
            : 'rgba(255,255,255,0.16)',
        },
      };
    }

    // citadel-gold
    return {
      className: 'px-3.5 py-1.5 rounded-md text-xs font-semibold border',
      style: isPrimary
        ? {
            backgroundColor: '#1E1B18',
            color: '#F5C451',
            borderColor: '#D4A017',
          }
        : {
            backgroundColor: tokens.keyBg,
            color: tokens.text,
            borderColor: `${tokens.border}88`,
          },
    };
  };

  return (
    <section
      aria-label="Interactive Keyboard Preview"
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
    >
      {/* Left 7 cols: Live Mobile Keyboard Simulator */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                {theme.name}
              </h2>
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                <span>{theme.category}</span>
                <span aria-hidden="true">·</span>
                <span>{theme.isDark ? 'Dark surface' : 'Light surface'}</span>
                <span aria-hidden="true">·</span>
                <span className="capitalize">{theme.look} finish</span>
                {background && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Bg: {background.name}</span>
                  </>
                )}
              </div>
            </div>

            {/* Layout Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['sorani', 'kurmanji', 'english'] as KeyboardLayoutId[]).map(
                (id) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleLayoutChange(id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      layoutId === id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {KEYBOARD_LAYOUTS[id].name}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Message Compose Box */}
          <div className="mb-4 bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-slate-500">
                Live Input Preview
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setMessage(SAMPLE_PROMPTS[layoutId])}
                  className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Sample
                </button>
                <button
                  type="button"
                  onClick={() => setMessage('')}
                  className="inline-flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear
                </button>
              </div>
            </div>

            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              dir={layout.rtl ? 'rtl' : 'ltr'}
              rows={2}
              aria-label="Keyboard test input"
              placeholder="Tap keys below or type here..."
              className="w-full bg-transparent text-slate-900 text-base leading-relaxed resize-none focus:outline-none"
            />

            {attachedStickers.length > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-200 flex flex-wrap items-center gap-2">
                {attachedStickers.map((st, idx) => (
                  <button
                    key={`${st.filename}-${idx}`}
                    type="button"
                    onClick={() => onRemoveSticker(idx)}
                    title={`Remove ${st.name}`}
                    className="group relative w-14 h-14 rounded-lg bg-white border border-slate-200 p-1 hover:border-slate-400 transition-colors cursor-pointer"
                  >
                    <img
                      src={st.path}
                      alt={st.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Simulated Kurd Pad Keyboard Surface */}
        <div
          className="relative overflow-hidden rounded-xl border transition-colors duration-200 select-none"
          style={{
            backgroundColor: tokens.background,
            borderColor: tokens.border,
            boxShadow: isGlow
              ? `0 0 24px -6px ${tokens.accent}55`
              : '0 6px 20px -8px rgba(15, 23, 42, 0.25)',
          }}
        >
          {background && (
            <img
              src={background.path}
              alt={background.name}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              style={{ opacity: bgOpacity / 100 }}
            />
          )}
          {background && (
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                backgroundColor: tokens.background,
                opacity: 0.35,
              }}
            />
          )}

          {/* Suggestion Bar Strip */}
          <div
            className="relative z-10 flex items-center justify-between gap-2 px-3 py-2 border-b"
            style={{
              borderColor: `${tokens.border}55`,
              color: tokens.subText,
            }}
          >
            <div
              dir={layout.rtl ? 'rtl' : 'ltr'}
              className="flex items-center justify-center gap-2 flex-1 overflow-x-auto"
            >
              {suggestions.map((word, index) => {
                const chip = renderSuggestionChip(word, index);
                return (
                  <button
                    key={word}
                    type="button"
                    onClick={() =>
                      setMessage((prev) =>
                        prev.length === 0 || prev.endsWith(' ')
                          ? `${prev}${word} `
                          : `${prev} ${word} `
                      )
                    }
                    className={`${chip.className} transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0 leading-normal`}
                    style={chip.style}
                  >
                    {suggestionStyle === 'minimal-dot' && index === 0 && (
                      <span
                        className="w-1.5 h-1.5 rounded-full inline-block"
                        style={{ backgroundColor: tokens.accent }}
                      />
                    )}
                    {word}
                  </button>
                );
              })}
            </div>
            <span
              className="text-xs font-medium whitespace-nowrap shrink-0"
              style={{ color: tokens.accent }}
            >
              {layout.nativeLabel}
            </span>
          </div>

          {/* Keys Grid */}
          <div className="relative z-10 p-2 sm:p-2.5 space-y-1.5">
            {rows.map((row, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-1 sm:gap-1.5">
                {row.map((keyDef, keyIndex) => {
                  const id = `${rowIndex}-${keyIndex}`;
                  const isPressed = pressedKey === id;
                  const isAction = keyDef.width === 'action';
                  const isEnter = keyDef.action === 'enter';
                  const isSpace = keyDef.width === 'space';

                  let flexClass = 'flex-1';
                  if (isAction) flexClass = 'flex-[1.35]';
                  if (isSpace) flexClass = 'flex-[4]';

                  const bg = isPressed
                    ? tokens.keyPressed
                    : isEnter
                      ? tokens.accent
                      : isAction
                        ? tokens.actionKeyBg
                        : tokens.keyBg;

                  const fg = isEnter
                    ? theme.isDark
                      ? '#0F172A'
                      : '#FFFFFF'
                    : tokens.text;

                  const keyShadow = isGlow
                    ? `0 0 8px -2px ${tokens.accent}66`
                    : isClassic
                      ? `0 2px 0 ${tokens.border}`
                      : '0 1px 1px rgba(0,0,0,0.18)';

                  return (
                    <button
                      key={`${id}-${keyDef.label}`}
                      type="button"
                      onClick={() => handleKeyPress(keyDef, rowIndex, keyIndex)}
                      className={`${flexClass} relative h-10 sm:h-11 rounded-md border flex items-center justify-center transition-transform duration-100 active:scale-95 cursor-pointer`}
                      style={{
                        backgroundColor: background ? `${bg}E6` : bg,
                        color: fg,
                        borderColor: isGlow ? tokens.accent : tokens.border,
                        boxShadow: keyShadow,
                        backgroundImage: isGlossy
                          ? 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 55%)'
                          : undefined,
                      }}
                    >
                      {keyDef.subLabel && (
                        <span
                          className="absolute top-0.5 right-1 text-[9px] leading-none pointer-events-none"
                          style={{ color: tokens.subText }}
                        >
                          {keyDef.subLabel}
                        </span>
                      )}
                      <span
                        className={`font-medium leading-none ${
                          isSpace ? 'text-xs' : 'text-sm sm:text-base'
                        }`}
                      >
                        {isSpace ? theme.name : keyDef.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Suggestion Style Selector (شێوازی پێشنیارەکان) */}
        <div className="mt-4 pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-semibold text-slate-800" dir="rtl">
              شێوازی پێشنیارەکان ({SUGGESTION_STYLES.length})
            </span>
            <span className="text-xs text-slate-500">
              {SUGGESTION_STYLES.find((s) => s.id === suggestionStyle)?.enName}
            </span>
          </div>
          <div
            dir="rtl"
            className="grid grid-cols-2 sm:grid-cols-3 gap-1.5"
          >
            {SUGGESTION_STYLES.map((st) => {
              const active = st.id === suggestionStyle;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setSuggestionStyle(st.id)}
                  className={`px-2.5 py-2 rounded-lg text-xs text-right border transition-colors cursor-pointer leading-normal ${
                    active
                      ? 'bg-slate-900 text-white border-slate-900 font-semibold'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="truncate">{st.kuName}</div>
                  <div
                    className={`text-[10px] mt-0.5 ${
                      active ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {st.isSpecial ? 'تایبەت · جیاواز' : 'ستاندارد'}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Background Blend Controls */}
        {background && (
          <div className="mt-4 pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 min-w-[200px]">
              <label
                htmlFor="bg-opacity-range"
                className="text-xs font-medium text-slate-600 whitespace-nowrap"
              >
                Background Opacity
              </label>
              <input
                id="bg-opacity-range"
                type="range"
                min={15}
                max={100}
                value={bgOpacity}
                onChange={(e) => setBgOpacity(Number(e.target.value))}
                className="w-full accent-slate-900 cursor-pointer"
              />
              <span className="text-xs font-mono tabular-nums text-slate-600 w-9 text-right">
                {bgOpacity}%
              </span>
            </div>
            <button
              type="button"
              onClick={onClearBackground}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ImageOff className="w-3.5 h-3.5" />
              Remove Background
            </button>
          </div>
        )}
      </div>

      {/* Right 5 cols: Color Tokens & Raw JSON Inspector */}
      <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Theme Tokens
              </h3>
              <p className="text-xs font-mono text-slate-500 mt-0.5">
                {theme.path}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyJson}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedJson ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy JSON
                  </>
                )}
              </button>
              <a
                href={theme.path}
                download={`${theme.id}.json`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {TOKEN_FIELDS.map(({ key, label }) => {
              const hex = tokens[key] || '#000000';
              const isCopied = copiedToken === hex;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCopyHex(hex)}
                  className="flex items-center gap-2.5 p-2 rounded-lg border border-slate-200 hover:border-slate-300 bg-slate-50/70 text-left transition-colors cursor-pointer"
                >
                  <span
                    className="w-7 h-7 rounded-md border border-slate-300/70 shrink-0"
                    style={{ backgroundColor: hex }}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-slate-700 truncate">
                      {label}
                    </div>
                    <div className="text-xs font-mono tabular-nums text-slate-500 truncate">
                      {isCopied ? 'Copied' : hex}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
            <span>Raw JSON Payload</span>
            <span className="font-mono">
              suggestionStyle: &quot;{suggestionStyle}&quot;
            </span>
          </div>
          <pre className="p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono leading-relaxed overflow-x-auto">
            {JSON.stringify({ ...tokens, suggestionStyle }, null, 2)}
          </pre>
        </div>
      </div>
    </section>
  );
};
