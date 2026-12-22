import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const SOURCE_DIR = path.join(ROOT_DIR, 'src', 'assets');
const PUBLIC_ASSETS_DIR = path.join(ROOT_DIR, 'public', 'assets');
const OPTIMIZED_SRC_DIR = path.join(ROOT_DIR, 'src', 'assets', 'optimized');
const MANIFEST_PATH = path.join(ROOT_DIR, 'src', 'data', 'imageManifest.js');

const IMAGE_SPECS = [
  { key: 'hero', base: 'hero-wedding-moment', maxWidth: 1200, secondaryWidth: 640, isHero: true },
  { key: 'drinks', base: 'tamilnadu-drinks', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'vegBanquet', base: 'veg-banquet', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'nonVegFeast', base: 'nonveg-feast', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'buffetSpread', base: 'buffet-spread', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'liveCounter', base: 'live-counter', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'candidPhoto', base: 'candid-photo', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'preweddingShoot', base: 'prewedding-shoot', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'droneCoverage', base: 'drone-coverage', maxWidth: 640, secondaryWidth: 960, isHero: false },
  { key: 'mandapDecor', base: 'mandap-decor', maxWidth: 640, secondaryWidth: 960, isHero: false },
];

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

async function optimizeAll() {
  const force = process.argv.includes('--force');
  ensureDir(PUBLIC_ASSETS_DIR);
  ensureDir(OPTIMIZED_SRC_DIR);

  const manifestEntries = [];
  const imports = [];
  let totalSourceBytes = 0;
  let totalWebpBytes = 0;

  for (const spec of IMAGE_SPECS) {
    const srcMasterPath = path.join(SOURCE_DIR, `${spec.base}.jpg`);
    const publicFallbackSource = path.join(PUBLIC_ASSETS_DIR, `${spec.base}.jpg`);
    const inputPath = fs.existsSync(srcMasterPath) ? srcMasterPath : publicFallbackSource;

    if (!fs.existsSync(inputPath)) {
      throw new Error(`Missing source asset for ${spec.base}.jpg. Run npm run setup:assets first.`);
    }

    const inputStat = fs.statSync(inputPath);
    totalSourceBytes += inputStat.size;

    const primaryWebpName = `${spec.base}.webp`;
    const secondaryWebpName = `${spec.base}-${spec.secondaryWidth}.webp`;
    const fallbackJpgName = `${spec.base}.jpg`;

    const optPrimaryWebp = path.join(OPTIMIZED_SRC_DIR, primaryWebpName);
    const optSecondaryWebp = path.join(OPTIMIZED_SRC_DIR, secondaryWebpName);
    const optFallbackJpg = path.join(OPTIMIZED_SRC_DIR, fallbackJpgName);

    const pubPrimaryWebp = path.join(PUBLIC_ASSETS_DIR, primaryWebpName);
    const pubSecondaryWebp = path.join(PUBLIC_ASSETS_DIR, secondaryWebpName);
    const pubFallbackJpg = path.join(PUBLIC_ASSETS_DIR, fallbackJpgName);

    const needsBuild =
      force ||
      !fs.existsSync(optPrimaryWebp) ||
      !fs.existsSync(optSecondaryWebp) ||
      !fs.existsSync(optFallbackJpg) ||
      !fs.existsSync(pubPrimaryWebp) ||
      fs.statSync(optPrimaryWebp).mtimeMs < inputStat.mtimeMs;

    const imageMeta = await sharp(inputPath).metadata();
    const targetW = Math.min(spec.maxWidth, imageMeta.width || spec.maxWidth);
    const aspectH = Math.round(
      ((imageMeta.height || Math.round(targetW * 0.75)) / (imageMeta.width || targetW)) * targetW
    );

    if (needsBuild) {
      // 1. Primary WebP (1200px hero / 640px cards)
      await sharp(inputPath)
        .rotate()
        .resize({ width: spec.maxWidth, withoutEnlargement: true })
        .webp({ quality: spec.isHero ? 82 : 78, effort: 5 })
        .toFile(optPrimaryWebp);

      // 2. Secondary WebP (640px mobile hero OR 960px modal/retina cards)
      await sharp(inputPath)
        .rotate()
        .resize({ width: spec.secondaryWidth, withoutEnlargement: true })
        .webp({ quality: spec.isHero ? 78 : 80, effort: 5 })
        .toFile(optSecondaryWebp);

      // 3. Compressed progressive JPG fallback (max 1200px hero / 640px cards)
      await sharp(inputPath)
        .rotate()
        .resize({ width: spec.maxWidth, withoutEnlargement: true })
        .jpeg({ quality: spec.isHero ? 80 : 76, progressive: true, mozjpeg: true })
        .toFile(optFallbackJpg);

      fs.copyFileSync(optPrimaryWebp, pubPrimaryWebp);
      fs.copyFileSync(optSecondaryWebp, pubSecondaryWebp);
      fs.copyFileSync(optFallbackJpg, pubFallbackJpg);
    }

    // Generate tiny 24px inline blur placeholder
    const blurBuffer = await sharp(optPrimaryWebp)
      .resize({ width: 24 })
      .webp({ quality: 45 })
      .toBuffer();
    const blurDataUrl = `data:image/webp;base64,${blurBuffer.toString('base64')}`;

    const primaryStat = fs.statSync(optPrimaryWebp);
    totalWebpBytes += primaryStat.size;

    const varPrefix = spec.key;
    imports.push(
      `import ${varPrefix}Webp from '../assets/optimized/${primaryWebpName}';`,
      `import ${varPrefix}WebpAlt from '../assets/optimized/${secondaryWebpName}';`,
      `import ${varPrefix}Jpg from '../assets/optimized/${fallbackJpgName}';`
    );

    const srcSetLine = spec.isHero
      ? `\${${varPrefix}WebpAlt} ${spec.secondaryWidth}w, \${${varPrefix}Webp} ${targetW}w`
      : `\${${varPrefix}Webp} ${targetW}w, \${${varPrefix}WebpAlt} ${spec.secondaryWidth}w`;

    manifestEntries.push(`  ${spec.key}: {
    filename: '${fallbackJpgName}',
    width: ${targetW},
    height: ${aspectH},
    webp: ${varPrefix}Webp,
    webpLarge: ${spec.isHero ? `${varPrefix}Webp` : `${varPrefix}WebpAlt`},
    jpg: ${varPrefix}Jpg,
    srcSet: \`${srcSetLine}\`,
    blurDataUrl: '${blurDataUrl}',
  }`);

    console.log(
      `[optimize:images] ${spec.base}: ${(inputStat.size / 1024).toFixed(0)} KB -> ${(primaryStat.size / 1024).toFixed(1)} KB WebP (${targetW}x${aspectH})`
    );
  }

  const manifestSource = `// Auto-generated by scripts/optimize-images.mjs — static ES imports for immutable Vite asset caching
${imports.join('\n')}

export const IMAGE_MANIFEST = {
${manifestEntries.join(',\n')}
};
`;

  fs.writeFileSync(MANIFEST_PATH, manifestSource);
  console.log(
    `[optimize:images] Done. Total source: ${(totalSourceBytes / 1024 / 1024).toFixed(2)} MB -> Primary WebP set: ${(totalWebpBytes / 1024).toFixed(1)} KB`
  );
}

optimizeAll().catch((err) => {
  console.error('[optimize:images] Failed:', err);
  process.exit(1);
});
