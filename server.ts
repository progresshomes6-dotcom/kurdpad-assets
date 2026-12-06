import express from 'express';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const HOST = '0.0.0.0';

interface ThemeTokens {
  background: string;
  keyBg: string;
  keyPressed: string;
  actionKeyBg: string;
  text: string;
  subText: string;
  accent: string;
  border: string;
  look?: string;
  anim?: string;
}

interface ThemeRecord {
  id: string;
  name: string;
  category: 'Cultural' | 'Gaming & Neon' | 'iOS & Material' | 'Dark' | 'Light';
  isDark: boolean;
  look: string;
  path: string;
  tokens: ThemeTokens;
}

interface BackgroundRecord {
  id: string;
  filename: string;
  name: string;
  path: string;
  bytes: number;
}

interface StickerRecord {
  filename: string;
  name: string;
  category: 'Kurd' | 'Newroz' | 'Eid' | 'Family' | 'Greetings' | 'Football';
  path: string;
}

function hexLuminance(hex: string): number {
  const cleaned = hex.replace('#', '').trim();
  const full =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((c) => c + c)
          .join('')
      : cleaned.length === 8
        ? cleaned.slice(2)
        : cleaned;
  const num = Number.parseInt(full, 16);
  if (Number.isNaN(num)) return 0.5;
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function toTitleCase(slug: string): string {
  const acronyms = new Map<string, string>([
    ['ios', 'iOS'],
    ['rgb', 'RGB'],
    ['amoled', 'AMOLED'],
    ['tod', 'Time of Day'],
    ['qwerty', 'QWERTY'],
    ['kurdpad', 'Kurd Pad'],
  ]);
  return slug
    .replace(/\.(json|png)$/i, '')
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (acronyms.has(lower)) return acronyms.get(lower)!;
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(' ');
}

const CULTURAL_IDS = new Set([
  'citadel-gold',
  'hawler-gold',
  'hawraman-spring',
  'kilim',
  'kurdistan',
  'kurdistan-flag',
  'kurdistan-night',
  'kurdpad-glow',
  'newroz-fire',
  'peshmerga',
  'qandil',
  'slemani-blue',
  'zagros-aurora',
]);

function classifyTheme(
  id: string,
  tokens: ThemeTokens
): { category: ThemeRecord['category']; isDark: boolean } {
  const isDark = hexLuminance(tokens.background || '#000000') < 0.45;
  if (CULTURAL_IDS.has(id)) {
    return { category: 'Cultural', isDark };
  }
  if (
    id.startsWith('gamer-') ||
    id.startsWith('neon') ||
    id.startsWith('pulse-') ||
    id === 'cyber-lime' ||
    tokens.look === 'glow' ||
    tokens.look === 'neon'
  ) {
    return { category: 'Gaming & Neon', isDark };
  }
  if (
    id.startsWith('ios-') ||
    id.startsWith('iphone-') ||
    id.startsWith('material-') ||
    id.startsWith('liquid-glass') ||
    id === 'holo'
  ) {
    return { category: 'iOS & Material', isDark };
  }
  return { category: isDark ? 'Dark' : 'Light', isDark };
}

function classifySticker(filename: string): StickerRecord['category'] {
  if (filename.startsWith('occasion_newroz_')) return 'Newroz';
  if (filename.startsWith('occasion_eid_')) return 'Eid';
  if (filename.startsWith('occasion_family_')) return 'Family';
  if (filename.startsWith('occasion_greet_')) return 'Greetings';
  if (filename.startsWith('occasion_football_')) return 'Football';
  return 'Kurd';
}

async function buildCatalog() {
  const themesDir = path.join(__dirname, 'themes');
  const backgroundsDir = path.join(__dirname, 'backgrounds');
  const stickersJsonPath = path.join(__dirname, 'stickers.json');
  const stickersDir = path.join(__dirname, 'stickers');

  const themeFiles = (await fs.readdir(themesDir))
    .filter((f) => f.endsWith('.json'))
    .sort();

  const themes: ThemeRecord[] = await Promise.all(
    themeFiles.map(async (file) => {
      const id = file.replace(/\.json$/, '');
      const raw = await fs.readFile(path.join(themesDir, file), 'utf-8');
      const tokens = JSON.parse(raw) as ThemeTokens;
      const { category, isDark } = classifyTheme(id, tokens);
      return {
        id,
        name: toTitleCase(id),
        category,
        isDark,
        look: tokens.look || 'standard',
        path: `/themes/${file}`,
        tokens: {
          background: tokens.background,
          keyBg: tokens.keyBg,
          keyPressed: tokens.keyPressed,
          actionKeyBg: tokens.actionKeyBg,
          text: tokens.text,
          subText: tokens.subText,
          accent: tokens.accent,
          border: tokens.border,
          look: tokens.look ?? '',
          anim: tokens.anim ?? '',
        },
      };
    })
  );

  const bgFiles = (await fs.readdir(backgroundsDir))
    .filter((f) => /\.(png|jpg|jpeg|webp)$/i.test(f))
    .sort();

  const backgrounds: BackgroundRecord[] = await Promise.all(
    bgFiles.map(async (filename) => {
      const stat = await fs.stat(path.join(backgroundsDir, filename));
      return {
        id: filename.replace(/\.[^.]+$/, ''),
        filename,
        name: toTitleCase(filename),
        path: `/backgrounds/${filename}`,
        bytes: stat.size,
      };
    })
  );

  const stickersManifest = JSON.parse(
    await fs.readFile(stickersJsonPath, 'utf-8')
  ) as { version: number; stickers: string[] };

  const existingStickers = new Set(await fs.readdir(stickersDir));
  const stickers: StickerRecord[] = stickersManifest.stickers
    .filter((filename) => existingStickers.has(filename))
    .map((filename) => ({
      filename,
      name: toTitleCase(filename),
      category: classifySticker(filename),
      path: `/stickers/${filename}`,
    }));

  return {
    version: stickersManifest.version,
    counts: {
      themes: themes.length,
      backgrounds: backgrounds.length,
      stickers: stickers.length,
    },
    themes,
    backgrounds,
    stickers,
  };
}

async function startServer() {
  const app = express();

  // Serve raw Kurd Pad asset endpoints with public CORS headers
  const corsStatic = (dir: string) => [
    (_req: express.Request, res: express.Response, next: express.NextFunction) => {
      res.setHeader('Access-Control-Allow-Origin', '*');
      next();
    },
    express.static(dir),
  ];

  app.use('/themes', ...corsStatic(path.join(__dirname, 'themes')));
  app.use('/backgrounds', ...corsStatic(path.join(__dirname, 'backgrounds')));
  app.use('/stickers', ...corsStatic(path.join(__dirname, 'stickers')));

  app.get('/stickers.json', async (_req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.sendFile(path.join(__dirname, 'stickers.json'));
  });

  app.get('/api/catalog', async (_req, res) => {
    try {
      const catalog = await buildCatalog();
      res.json(catalog);
    } catch (err) {
      console.error('Failed to build asset catalog:', err);
      res.status(500).json({ error: 'Unable to load Kurd Pad asset catalog' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.join(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Kurd Pad Assets studio listening on http://${HOST}:${PORT}`);
  });
}

startServer();
