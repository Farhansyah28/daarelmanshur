import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_ChyXTKMy.mjs';
import { c as getSiteSettings, b as getGallery, a as getFileUrl } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Galeri = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const galleryItems = await getGallery();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Galeri Foto | ${settings.site_name}`, "settings": settings, "data-astro-cid-mjsqg2wt": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-mjsqg2wt> <div class="container" data-astro-cid-mjsqg2wt> <span class="header-tag" data-astro-cid-mjsqg2wt>Dokumentasi Pesantren</span> <h1 class="page-title" data-astro-cid-mjsqg2wt>Galeri <em data-astro-cid-mjsqg2wt>Kegiatan</em> Santri</h1> <p class="page-desc" data-astro-cid-mjsqg2wt>Potret aktivitas harian, kegiatan ekstrakurikuler, pagelaran seni, dan momen berharga santri Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-mjsqg2wt": true })} <section class="section-gallery" data-astro-cid-mjsqg2wt> <div class="container" data-astro-cid-mjsqg2wt> <div class="gallery-grid" data-astro-cid-mjsqg2wt> ${galleryItems.map((item) => {
    const photoUrl = item.photos && item.photos.length > 0 ? getFileUrl("gallery", item.id, item.photos[0]) : null;
    return renderTemplate`<div class="gallery-card" data-astro-cid-mjsqg2wt> <div class="gallery-img-wrap" data-astro-cid-mjsqg2wt> ${photoUrl ? renderTemplate`<img${addAttribute(photoUrl, "src")}${addAttribute(item.title, "alt")} class="gallery-img" loading="lazy" data-astro-cid-mjsqg2wt>` : renderTemplate`<div class="gallery-placeholder font-display" data-astro-cid-mjsqg2wt> <span data-astro-cid-mjsqg2wt>Daar El-Manshur</span> </div>`} </div> <div class="gallery-info" data-astro-cid-mjsqg2wt> <h3 class="gallery-title" data-astro-cid-mjsqg2wt>${item.title}</h3> ${item.caption && renderTemplate`<p class="gallery-caption" data-astro-cid-mjsqg2wt>${item.caption}</p>`} ${item.event_date && renderTemplate`<span class="gallery-date" data-astro-cid-mjsqg2wt> ${new Date(item.event_date).toLocaleDateString("id-ID", { month: "long", year: "numeric" })} </span>`} </div> </div>`;
  })} </div> </div> </section> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/galeri.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/galeri.astro";
const $$url = "/galeri";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Galeri,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
