// Genera el proyecto Android (Trusted Web Activity) de Sonido Celestial a partir del manifest web.
const fs = require('fs');
const path = require('path');
const { TwaManifest, TwaGenerator, ConsoleLog } = require('@bubblewrap/core');

(async () => {
  const url = 'https://enriqueferrergrafico-bot.github.io/sonido-celestial/manifest.webmanifest';
  const web = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'manifest.webmanifest'), 'utf8'));
  const m = TwaManifest.fromWebManifestJson(new URL(url), web);
  m.packageId = 'com.sonidocelestial.app';
  m.name = 'Sonido Celestial';
  m.launcherName = 'Sonido Celestial';
  m.appVersionName = '1.0.0';
  m.appVersionCode = parseInt(process.env.VERSION_CODE || '1', 10);
  m.signingKey = { path: './upload.keystore', alias: 'sonidocelestial' };
  m.fallbackType = 'customtabs';
  m.orientation = 'portrait';
  const out = path.resolve('twa');
  fs.mkdirSync(out, { recursive: true });
  await m.saveToFile(path.join(out, 'twa-manifest.json'));
  await new TwaGenerator().createTwaProject(out, m, new ConsoleLog('twa'));
  console.log('Proyecto generado en', out);
})().catch(e => { console.error(e); process.exit(1); });
