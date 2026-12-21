// RLR · sube el expediente confidencial a KV desde privado/ (no está en el repo). --local para probar.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const d = JSON.parse(readFileSync('privado/datos.json', 'utf8'));
d.html = readFileSync('privado/expediente.html', 'utf8'); d.geo = JSON.parse(readFileSync('privado/geometria.json', 'utf8'));
writeFileSync('privado/_listo.json', JSON.stringify(d));
const donde = process.argv.includes('--local') ? ['--local'] : ['--remote'];
const env = { ...process.env }; delete env.CLOUDFLARE_API_TOKEN; delete env.CLOUDFLARE_ACCOUNT_ID;
const pon = (k, f) => { execFileSync('npx', ['wrangler', 'kv', 'key', 'put', k, '--path', f, '--binding', 'EXPEDIENTE', ...donde], { env, stdio: ['ignore', 'ignore', 'inherit'] }); console.log('✓', k); };
pon('proyecto-1', 'privado/_listo.json');
if (!process.argv.includes('--sin-fotos')) for (const f of readdirSync('privado/img')) pon('foto:' + f.replace('.jpg', ''), 'privado/img/' + f);
