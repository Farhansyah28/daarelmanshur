import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$NewsCard } from '../chunks/NewsCard_D3hokj5S.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_ChyXTKMy.mjs';
import { c as getSiteSettings, g as getAllPosts } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const posts = await getAllPosts();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Berita & Kegiatan | ${settings.site_name}`, "settings": settings, "data-astro-cid-izbrhzpm": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-izbrhzpm> <div class="container" data-astro-cid-izbrhzpm> <span class="header-tag" data-astro-cid-izbrhzpm>Publikasi Resmi</span> <h1 class="page-title" data-astro-cid-izbrhzpm>Berita & <em data-astro-cid-izbrhzpm>Kegiatan</em> Santri</h1> <p class="page-desc" data-astro-cid-izbrhzpm>Informasi terbaru seputar prestasi, pengumuman, dan agenda kegiatan di Pondok Pesantren Modern Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-izbrhzpm": true })} <section class="page-content" data-astro-cid-izbrhzpm> <div class="container" data-astro-cid-izbrhzpm> ${posts.length === 0 ? renderTemplate`<p class="empty-msg" data-astro-cid-izbrhzpm>Belum ada berita yang diterbitkan.</p>` : renderTemplate`<div class="news-list-grid" data-astro-cid-izbrhzpm> ${posts.map((post) => renderTemplate`${renderComponent($$result2, "NewsCard", $$NewsCard, { "post": post, "data-astro-cid-izbrhzpm": true })}`)} </div>`} </div> </section> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/berita/index.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/berita/index.astro";
const $$url = "/berita";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
