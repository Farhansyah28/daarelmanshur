import { renderers } from './renderers.mjs';
import { c as createExports, s as serverEntrypointModule } from './chunks/_@astrojs-ssr-adapter_DwvT-8D7.mjs';
import { manifest } from './manifest_CuCuIvbD.mjs';

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/admin/berita.astro.mjs');
const _page2 = () => import('./pages/admin/galeri.astro.mjs');
const _page3 = () => import('./pages/admin/ganti-password.astro.mjs');
const _page4 = () => import('./pages/admin/login.astro.mjs');
const _page5 = () => import('./pages/admin/pengaturan.astro.mjs');
const _page6 = () => import('./pages/admin/pengurus.astro.mjs');
const _page7 = () => import('./pages/admin/program.astro.mjs');
const _page8 = () => import('./pages/admin/testimoni.astro.mjs');
const _page9 = () => import('./pages/admin/unduhan.astro.mjs');
const _page10 = () => import('./pages/admin.astro.mjs');
const _page11 = () => import('./pages/berita/_slug_.astro.mjs');
const _page12 = () => import('./pages/berita.astro.mjs');
const _page13 = () => import('./pages/galeri.astro.mjs');
const _page14 = () => import('./pages/kontak.astro.mjs');
const _page15 = () => import('./pages/ppdb.astro.mjs');
const _page16 = () => import('./pages/profil.astro.mjs');
const _page17 = () => import('./pages/program.astro.mjs');
const _page18 = () => import('./pages/psb.astro.mjs');
const _page19 = () => import('./pages/sitemap.xml.astro.mjs');
const _page20 = () => import('./pages/unduhan.astro.mjs');
const _page21 = () => import('./pages/index.astro.mjs');

const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/node.js", _page0],
    ["src/pages/admin/berita/index.astro", _page1],
    ["src/pages/admin/galeri.astro", _page2],
    ["src/pages/admin/ganti-password.astro", _page3],
    ["src/pages/admin/login.astro", _page4],
    ["src/pages/admin/pengaturan.astro", _page5],
    ["src/pages/admin/pengurus.astro", _page6],
    ["src/pages/admin/program.astro", _page7],
    ["src/pages/admin/testimoni.astro", _page8],
    ["src/pages/admin/unduhan.astro", _page9],
    ["src/pages/admin/index.astro", _page10],
    ["src/pages/berita/[slug].astro", _page11],
    ["src/pages/berita/index.astro", _page12],
    ["src/pages/galeri.astro", _page13],
    ["src/pages/kontak.astro", _page14],
    ["src/pages/ppdb.astro", _page15],
    ["src/pages/profil.astro", _page16],
    ["src/pages/program.astro", _page17],
    ["src/pages/psb.astro", _page18],
    ["src/pages/sitemap.xml.ts", _page19],
    ["src/pages/unduhan.astro", _page20],
    ["src/pages/index.astro", _page21]
]);
const serverIslandMap = new Map();
const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    middleware: () => import('./_noop-middleware.mjs')
});
const _args = {
    "mode": "standalone",
    "client": "file:///C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/dist/client/",
    "server": "file:///C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/dist/server/",
    "host": true,
    "port": 4321,
    "assets": "_astro"
};
const _exports = createExports(_manifest, _args);
const handler = _exports['handler'];
const startServer = _exports['startServer'];
const options = _exports['options'];
const _start = 'start';
{
	serverEntrypointModule[_start](_manifest, _args);
}

export { handler, options, pageMap, startServer };
