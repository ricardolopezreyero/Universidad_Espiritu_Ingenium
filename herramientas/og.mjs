// RLR · tarjeta de WhatsApp 1200×630 e ícono: node herramientas/og.mjs (con la vista previa en :8847)
import { createRequire } from 'node:module';
const { chromium } = createRequire(process.env.HOME + '/Code/block/')('playwright');
const n = await chromium.launch(), p = await n.newPage({ viewport: { width: 1200, height: 630 } });
await p.goto('http://localhost:8847/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.menu,.boton,figcaption{display:none!important}.portada{height:630px;min-height:0!important}h1{font-size:62px!important}.portada .texto{padding:0 40px 0 60px!important}.portada .texto p{font-size:25px!important;margin-bottom:0!important}::-webkit-scrollbar{display:none}' });
await p.waitForTimeout(600); await p.screenshot({ path: 'publico/og.jpg', type: 'jpeg', quality: 86 });
const i = await n.newPage({ viewport: { width: 180, height: 180 } }); await i.setContent('<style>body{margin:0}</style><img width=180 height=180 src="http://localhost:8847/favicon.svg">'); await i.waitForTimeout(400); await i.screenshot({ path: 'publico/apple-touch-icon.png' });
const m = await n.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true });
for (const [u, f] of [['/', 'm-home'], ['/proyecto-1/?pase=prueba', 'm-proy']]) { await m.goto('http://localhost:8847' + u, { waitUntil: 'networkidle' }); await m.waitForTimeout(1500); console.log(f, await m.evaluate(() => [document.documentElement.scrollWidth, innerWidth, document.documentElement.scrollHeight])); await m.screenshot({ path: process.env.SC + '/' + f + '.png', fullPage: true }); }
const d = await n.newPage({ viewport: { width: 1440, height: 900 } }); await d.goto('http://localhost:8847/', { waitUntil: 'networkidle' }); await d.screenshot({ path: process.env.SC + '/d-home.png', fullPage: true });
await n.close();
