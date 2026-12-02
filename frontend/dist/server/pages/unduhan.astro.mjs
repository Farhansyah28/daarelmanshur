import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_ChyXTKMy.mjs';
import { c as getSiteSettings, d as getDownloads, a as getFileUrl } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Unduhan = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const downloads = await getDownloads();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Unduhan & Brosur | ${settings.site_name}`, "settings": settings, "data-astro-cid-j5y4bcj3": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-j5y4bcj3> <div class="container" data-astro-cid-j5y4bcj3> <span class="header-tag" data-astro-cid-j5y4bcj3>Dokumen Resmi</span> <h1 class="page-title" data-astro-cid-j5y4bcj3>Brosur & <em data-astro-cid-j5y4bcj3>Dokumen</em> Unduhan</h1> <p class="page-desc" data-astro-cid-j5y4bcj3>Unduh berkas brosur PSB, rincian biaya, jadwal kegiatan, dan dokumen penting pesantren dalam format PDF.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-j5y4bcj3": true })} <section class="section-downloads" data-astro-cid-j5y4bcj3> <div class="container" data-astro-cid-j5y4bcj3> <div class="downloads-grid" data-astro-cid-j5y4bcj3> ${downloads.map((doc) => {
    const fileUrl = doc.file ? getFileUrl("downloads", doc.id, doc.file) : "#";
    return renderTemplate`<div class="download-card" data-astro-cid-j5y4bcj3> <div class="doc-icon font-arabic" data-astro-cid-j5y4bcj3>
ملف
</div> <div class="doc-info" data-astro-cid-j5y4bcj3> <h3 class="doc-title" data-astro-cid-j5y4bcj3>${doc.title}</h3> <p class="doc-desc" data-astro-cid-j5y4bcj3>${doc.description || "Dokumen resmi Pesantren Daar El-Manshur"}</p> <a${addAttribute(fileUrl, "href")} target="_blank" class="btn-cta btn-download" download data-astro-cid-j5y4bcj3>
Unduh Dokumen PDF
</a> </div> </div>`;
  })} </div> </div> </section> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/unduhan.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/unduhan.astro";
const $$url = "/unduhan";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Unduhan,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
