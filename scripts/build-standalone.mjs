import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const releaseDir = path.join(rootDir, 'release');
const outHtmlPath = path.join(releaseDir, 'Dragon-Ball-Legends.html');

const ASSET_MAP = {
  titleBg: 'src/assets/images/title_bg_1798566928635.jpg',
  portraits: {
    liam: 'src/assets/images/portrait_liam_1798566929734.jpg',
    liam_baby: 'src/assets/images/liam_baby_portrait_1798574435335.jpg',
    liam_child: 'src/assets/images/liam_child_portrait_1798574416728.jpg',
    liam_teen: 'src/assets/images/liam_teen_portrait_1798574422348.jpg',
    abel: 'src/assets/images/portrait_abel_1798566928991.jpg',
    yoru: 'src/assets/images/yoru_remake_portrait_1798574404020.jpg',
    bulma: 'src/assets/images/bulma_remake_portrait_1798574417603.jpg',
    bulma_teen: 'src/assets/images/bulma_teen_portrait_1798574418442.jpg',
    vegeta: 'src/assets/images/portrait_vegeta_1798566930872.jpg',
    liam_lssj: 'src/assets/images/liam_lssj_portrait_1798576421817.jpg',
    liam_ssj4: 'src/assets/images/liam_ssj4_portrait_1798688744839.jpg',
    frieza_final: 'src/assets/images/frieza_final_portrait_1798576422665.jpg',
    kaiosama: 'src/assets/images/kaiosama_portrait_1798576433023.jpg',
    hana: 'src/assets/images/hana_portrait_1798688742714.jpg',
    trunks_kid: 'src/assets/images/trunks_portrait_1798688743610.jpg',
    goten: 'src/assets/images/goten_portrait_1798688743651.jpg',
    cell_perfect: 'src/assets/images/cell_perfect_portrait_1798688744123.jpg',
    majin_buu: 'src/assets/images/majin_buu_portrait_1798688745935.jpg',
    goku: 'src/assets/images/goku_portrait_1798843708891.jpg',
    gohan: 'src/assets/images/gohan_portrait_1798843709939.jpg',
    piccolo: 'src/assets/images/piccolo_portrait_1798843709641.jpg',
    kuririn: 'src/assets/images/kuririn_portrait_1798843710355.jpg',
    bra: 'src/assets/images/bra_portrait_1798843711429.jpg',
    liabel: 'src/assets/images/liabel_portrait_1798843711184.jpg',
  },
};

function optimizeJpegToDataUri(relPath, tempDir, opts) {
  const srcPath = path.join(rootDir, relPath);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source asset: ${relPath}`);
  }
  const origBytes = fs.statSync(srcPath).size;
  const outName = path.basename(relPath).replace(/\.jpg$/i, '.opt.jpg');
  const outPath = path.join(tempDir, outName);

  const args = [srcPath];
  if (opts.maxSize) {
    args.push('-resize', `${opts.maxSize}x${opts.maxSize}>`);
  }
  args.push(
    '-strip',
    '-interlace', 'Plane',
    '-sampling-factor', '4:2:0',
    '-quality', String(opts.quality),
    outPath
  );

  execFileSync('convert', args, { stdio: 'inherit' });
  const optBuf = fs.readFileSync(outPath);
  const optBytes = optBuf.length;
  console.log(
    `[asset] ${path.basename(relPath)}: ${(origBytes / 1024).toFixed(1)} KB -> ${(optBytes / 1024).toFixed(1)} KB (${((optBytes / origBytes) * 100).toFixed(1)}%)`
  );
  return {
    dataUri: `data:image/jpeg;base64,${optBuf.toString('base64')}`,
    origBytes,
    optBytes,
  };
}

function escapeInlineScript(js) {
  return js.replace(/<\/script/gi, '<\\/script').replace(/<!--/g, '<\\!--');
}

function escapeInlineStyle(css) {
  return css.replace(/<\/style/gi, '<\\/style');
}

async function main() {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dbl-standalone-'));
  const distDir = path.join(workDir, 'dist');
  const imgDir = path.join(workDir, 'img');
  fs.mkdirSync(imgDir, { recursive: true });
  fs.mkdirSync(releaseDir, { recursive: true });

  try {
    let totalOrig = 0;
    let totalOpt = 0;

    const titleRes = optimizeJpegToDataUri(ASSET_MAP.titleBg, imgDir, {
      maxSize: null,
      quality: 80,
    });
    totalOrig += titleRes.origBytes;
    totalOpt += titleRes.optBytes;

    const portraitUris = {};
    for (const [key, relPath] of Object.entries(ASSET_MAP.portraits)) {
      const res = optimizeJpegToDataUri(relPath, imgDir, {
        maxSize: 448,
        quality: 80,
      });
      portraitUris[key] = res.dataUri;
      totalOrig += res.origBytes;
      totalOpt += res.optBytes;
    }

    const embeddedAssetsModule = [
      '// Auto-generated during standalone single-file HTML export',
      `const YORU_PORTRAIT = ${JSON.stringify(portraitUris.yoru)};`,
      `const TRUNKS_PORTRAIT = ${JSON.stringify(portraitUris.trunks_kid)};`,
      `const CELL_PORTRAIT = ${JSON.stringify(portraitUris.cell_perfect)};`,
      `const BUU_PORTRAIT = ${JSON.stringify(portraitUris.majin_buu)};`,
      'export const GAME_ASSETS = {',
      `  titleBg: ${JSON.stringify(titleRes.dataUri)},`,
      `  portraits: {`,
      ...Object.entries(portraitUris).map(([k, v]) => {
        if (k === 'yoru') return `    yoru: YORU_PORTRAIT,`;
        if (k === 'trunks_kid') return `    trunks_kid: TRUNKS_PORTRAIT,`;
        if (k === 'cell_perfect') return `    cell_perfect: CELL_PORTRAIT,`;
        if (k === 'majin_buu') return `    majin_buu: BUU_PORTRAIT,`;
        return `    ${k}: ${JSON.stringify(v)},`;
      }),
      '    yoru_holding_baby: YORU_PORTRAIT,',
      '    trunks: TRUNKS_PORTRAIT,',
      '    cell_super: CELL_PORTRAIT,',
      '    super_buu: BUU_PORTRAIT,',
      '    kid_buu: BUU_PORTRAIT,',
      '  } as Record<string, string>,',
      '} as const;',
      '',
    ].join('\n');

    const assetsFileAbs = path.resolve(rootDir, 'src/game/assets.ts');

    const inlineAssetsPlugin = {
      name: 'inline-game-assets-standalone',
      enforce: 'pre',
      load(id) {
        const cleanId = id.split('?')[0];
        if (path.resolve(cleanId) === assetsFileAbs) {
          return embeddedAssetsModule;
        }
        return null;
      },
    };

    console.log('[build] Compiling standalone bundle with Vite (production mode)...');
    process.env.NODE_ENV = 'production';
    process.env.BABEL_ENV = 'production';
    await build({
      root: rootDir,
      configFile: false,
      mode: 'production',
      base: './',
      logLevel: 'info',
      plugins: [inlineAssetsPlugin, react({ jsxRuntime: 'automatic', jsxImportSource: 'react' }), tailwindcss()],
      oxc: {
        jsx: {
          runtime: 'automatic',
          development: false,
        },
      },
      define: {
        'process.env.NODE_ENV': JSON.stringify('production'),
      },
      resolve: {
        dedupe: ['react', 'react-dom'],
        alias: {
          '@': rootDir,
        },
      },
      build: {
        outDir: distDir,
        emptyOutDir: true,
        cssCodeSplit: false,
        assetsInlineLimit: 100_000_000,
        minify: true,
        sourcemap: false,
        target: 'es2020',
        rolldownOptions: {
          output: {
            format: 'iife',
            name: 'DragonBallLegendsApp',
            codeSplitting: false,
            entryFileNames: 'bundle.js',
            assetFileNames: 'assets/[name][extname]',
          },
        },
      },
    });

    const builtHtmlPath = path.join(distDir, 'index.html');
    if (!fs.existsSync(builtHtmlPath)) {
      throw new Error('Vite build did not produce index.html');
    }

    let html = fs.readFileSync(builtHtmlPath, 'utf8');

    // Remove external Google Fonts links so the standalone HTML is 100% offline
    html = html
      .replace(/<link[^>]+fonts\.googleapis\.com[^>]*>\s*/gi, '')
      .replace(/<link[^>]+fonts\.gstatic\.com[^>]*>\s*/gi, '');

    // Inline all built stylesheets
    let inlinedCssCount = 0;
    const cssBlocks = [];
    html = html.replace(
      /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>\s*/gi,
      (_match, href) => {
        if (/^https?:\/\//i.test(href)) {
          return '';
        }
        const localCssPath = path.resolve(distDir, href.replace(/^\.?\//, ''));
        if (!fs.existsSync(localCssPath)) {
          throw new Error(`Referenced stylesheet missing in dist: ${href}`);
        }
        const css = fs.readFileSync(localCssPath, 'utf8');
        cssBlocks.push(`<style>${escapeInlineStyle(css)}</style>`);
        inlinedCssCount += 1;
        return '';
      }
    );
    // Also handle reversed attribute order (href before rel)
    html = html.replace(
      /<link\b[^>]*href=["']([^"']+)["'][^>]*rel=["']stylesheet["'][^>]*>\s*/gi,
      (_match, href) => {
        if (/^https?:\/\//i.test(href)) {
          return '';
        }
        const localCssPath = path.resolve(distDir, href.replace(/^\.?\//, ''));
        if (!fs.existsSync(localCssPath)) {
          throw new Error(`Referenced stylesheet missing in dist: ${href}`);
        }
        const css = fs.readFileSync(localCssPath, 'utf8');
        cssBlocks.push(`<style>${escapeInlineStyle(css)}</style>`);
        inlinedCssCount += 1;
        return '';
      }
    );

    if (inlinedCssCount > 0) {
      const headInject = `  ${cssBlocks.join('\n  ')}\n</head>`;
      html = html.replace('</head>', () => headInject);
    }

    // Inline built JS bundle as a classic IIFE <script> before </body> for full file:// compatibility
    let inlinedJsCount = 0;
    const jsBlocks = [];
    html = html.replace(
      /<script\b[^>]*src=["']([^"']+)["'][^>]*><\/script>\s*/gi,
      (_match, src) => {
        if (/^https?:\/\//i.test(src)) {
          throw new Error(`Unexpected external script reference: ${src}`);
        }
        const localJsPath = path.resolve(distDir, src.replace(/^\.?\//, ''));
        if (!fs.existsSync(localJsPath)) {
          throw new Error(`Referenced script missing in dist: ${src}`);
        }
        let js = fs.readFileSync(localJsPath, 'utf8');
        js = js.replace(/\/\/# sourceMappingURL=.*$/gm, '');
        jsBlocks.push(`<script>${escapeInlineScript(js)}</script>`);
        inlinedJsCount += 1;
        return '';
      }
    );

    if (inlinedJsCount === 0) {
      throw new Error('Expected at least 1 built script tag to inline');
    }

    // Inject classic IIFE script using callback replacer so minified $ sequences stay intact
    const bodyInject = `  ${jsBlocks.join('\n  ')}\n</body>`;
    html = html.replace('</body>', () => bodyInject);

    fs.writeFileSync(outHtmlPath, html, 'utf8');

    // Integrity audit of generated standalone HTML (audit DOM markup outside inline script/style)
    const finalHtml = fs.readFileSync(outHtmlPath, 'utf8');
    const markupOnly = finalHtml
      .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '<script></script>')
      .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '<style></style>');
    const embeddedImages = (finalHtml.match(/data:image\/jpeg;base64,/g) || []).length;
    const externalLinkMatches = markupOnly.match(/<(?:link|script|img|audio|video|source)\b[^>]+(?:href|src)=["']https?:\/\/[^"']+["']/gi) || [];
    const localSrcAssetRefs = finalHtml.match(/\/src\/assets\/images\//g) || [];
    const uninlinedScripts = markupOnly.match(/<script\b[^>]+src=/gi) || [];
    const uninlinedStyles = markupOnly.match(/<link\b[^>]+rel=["']stylesheet["']/gi) || [];

    console.log('\n=== STANDALONE EXPORT AUDIT ===');
    console.log(`Output file:        ${outHtmlPath}`);
    console.log(`Final HTML size:    ${(Buffer.byteLength(finalHtml, 'utf8') / 1024).toFixed(1)} KB (${(Buffer.byteLength(finalHtml, 'utf8') / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`Original images:    ${(totalOrig / 1024).toFixed(1)} KB`);
    console.log(`Optimized images:   ${(totalOpt / 1024).toFixed(1)} KB`);
    const expectedImgCount = 1 + Object.keys(ASSET_MAP.portraits).length;
    console.log(`Embedded JPEGs:     ${embeddedImages} (expected ${expectedImgCount})`);
    console.log(`Inlined CSS blocks: ${inlinedCssCount}`);
    console.log(`Inlined JS blocks:  ${inlinedJsCount}`);
    console.log(`External tags:      ${externalLinkMatches.length}`);
    console.log(`Local asset refs:   ${localSrcAssetRefs.length}`);
    console.log(`Uninlined scripts:  ${uninlinedScripts.length}`);
    console.log(`Uninlined styles:   ${uninlinedStyles.length}`);

    if (embeddedImages !== expectedImgCount) {
      throw new Error(`Expected ${expectedImgCount} embedded JPEG images, found ${embeddedImages}`);
    }
    if (externalLinkMatches.length > 0) {
      throw new Error(`Found external HTML resource tags: ${externalLinkMatches.join(', ')}`);
    }
    if (localSrcAssetRefs.length > 0) {
      throw new Error(`Found remaining /src/assets/images/ references (${localSrcAssetRefs.length})`);
    }
    if (uninlinedScripts.length > 0 || uninlinedStyles.length > 0) {
      throw new Error('Found uninlined script or stylesheet tags');
    }

    console.log('AUDIT PASSED: Single-file HTML is 100% self-contained.');
  } finally {
    fs.rmSync(workDir, { recursive: true, force: true });
  }
}

main().catch((err) => {
  console.error('[standalone export error]', err);
  process.exit(1);
});
