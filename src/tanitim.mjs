/* Tanıtım sürümü: site/ klasörünü alt klasörde çalışacak ve aramalarda çıkmayacak şekilde tanitim/ içine kopyalar.
   Kullanım: node src/tanitim.mjs /belleva-beauty-lab */
import { cpSync, readFileSync, writeFileSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const taban = process.argv[2];
if (!/^\/[\w.-]+$/.test(taban || '')) throw new Error('Alt klasör adı gerekli, ör. /belleva-beauty-lab');
const kok = join(dirname(fileURLToPath(import.meta.url)), '..'), cikis = join(kok, 'tanitim');
rmSync(cikis, { recursive: true, force: true });
cpSync(join(kok, 'site'), cikis, { recursive: true });
for (const f of ['sitemap.xml', 'robots.txt', 'llms.txt']) rmSync(join(cikis, f), { force: true });

for (const f of readdirSync(cikis, { recursive: true })) {
  const p = join(cikis, f);
  if (f.endsWith('.html')) {
    const s = readFileSync(p, 'utf8')
      .replace(/<link rel="canonical"[^>]*>\n?/g, '')
      .replace(/<meta name="robots"[^>]*>/g, '')
      .replace('<head>', '<head>\n<meta name="robots" content="noindex, nofollow">')
      .replace(/\b(href|src|poster|data-href|data-gorsel|data-video)="\/(?!\/)/g, `$1="${taban}/`);
    writeFileSync(p, s);
  } else if (f.endsWith('.js')) {
    writeFileSync(p, readFileSync(p, 'utf8').replaceAll("'/assets/", `'${taban}/assets/`));
  }
}
console.log('tanitim/ hazır');
