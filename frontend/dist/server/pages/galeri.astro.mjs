import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_DnF-TSDR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_Bb33gh4L.mjs';
import { c as getSiteSettings, b as getGallery, a as getFileUrl } from '../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Galeri = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const galleryItems = await getGallery();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Galeri Foto | ${settings.site_name}`, "settings": settings, "data-astro-cid-mjsqg2wt": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-mjsqg2wt> <div class="container" data-astro-cid-mjsqg2wt> <span class="header-tag" data-astro-cid-mjsqg2wt>Dokumentasi Pesantren</span> <h1 class="page-title" data-astro-cid-mjsqg2wt>Galeri <em data-astro-cid-mjsqg2wt>Kegiatan</em> Santri</h1> <p class="page-desc" data-astro-cid-mjsqg2wt>Potret aktivitas harian, kegiatan ekstrakurikuler, pagelaran seni, dan momen berharga santri Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-mjsqg2wt": true })} <section class="section-gallery" data-astro-cid-mjsqg2wt> <div class="container" data-astro-cid-mjsqg2wt> <div class="gallery-grid" data-astro-cid-mjsqg2wt> ${galleryItems.map((item, itemIdx) => {
    const photoUrls = item.photos && item.photos.length > 0 ? item.photos.map((p) => getFileUrl("gallery", item.id, p)) : [];
    const mainPhoto = photoUrls[0] || null;
    const photoCount = photoUrls.length;
    return renderTemplate`<div class="gallery-card"${addAttribute(itemIdx, "data-item-idx")}${addAttribute(JSON.stringify({
      title: item.title,
      caption: item.caption || "",
      date: item.event_date ? new Date(item.event_date).toLocaleDateString("id-ID", { month: "long", year: "numeric" }) : "",
      photos: photoUrls
    }), "data-json")} data-astro-cid-mjsqg2wt> <div class="gallery-img-wrap" data-astro-cid-mjsqg2wt> ${mainPhoto ? renderTemplate`<img${addAttribute(mainPhoto, "src")}${addAttribute(item.title, "alt")} class="gallery-img" loading="lazy" data-astro-cid-mjsqg2wt>` : renderTemplate`<div class="gallery-placeholder font-display" data-astro-cid-mjsqg2wt> <span data-astro-cid-mjsqg2wt>Daar El-Manshur</span> </div>`} ${photoCount > 1 && renderTemplate`<div class="photo-count-badge" data-astro-cid-mjsqg2wt> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-mjsqg2wt> <rect x="3" y="3" width="18" height="18" rx="2" ry="2" data-astro-cid-mjsqg2wt></rect> <circle cx="8.5" cy="8.5" r="1.5" data-astro-cid-mjsqg2wt></circle> <polyline points="21 15 16 10 5 21" data-astro-cid-mjsqg2wt></polyline> </svg> <span data-astro-cid-mjsqg2wt>${photoCount} Foto</span> </div>`} </div> <div class="gallery-info" data-astro-cid-mjsqg2wt> <h3 class="gallery-title" data-astro-cid-mjsqg2wt>${item.title}</h3> ${item.caption && renderTemplate`<p class="gallery-caption" data-astro-cid-mjsqg2wt>${item.caption}</p>`} ${photoCount > 1 && renderTemplate`<div class="thumb-strip" data-astro-cid-mjsqg2wt> ${photoUrls.slice(0, 4).map((url, pIdx) => renderTemplate`<div${addAttribute(`thumb-item ${pIdx === 0 ? "active" : ""}`, "class")} data-astro-cid-mjsqg2wt> <img${addAttribute(url, "src")}${addAttribute(`Preview ${pIdx + 1}`, "alt")} loading="lazy" data-astro-cid-mjsqg2wt> </div>`)} ${photoCount > 4 && renderTemplate`<div class="thumb-more" data-astro-cid-mjsqg2wt>+${photoCount - 4}</div>`} </div>`} ${item.event_date && renderTemplate`<span class="gallery-date" data-astro-cid-mjsqg2wt> ${new Date(item.event_date).toLocaleDateString("id-ID", { month: "long", year: "numeric" })} </span>`} </div> </div>`;
  })} </div> </div> </section>  <div id="lightboxModal" class="lightbox-modal" style="display: none;" data-astro-cid-mjsqg2wt> <div class="lightbox-content" data-astro-cid-mjsqg2wt> <button id="closeLightboxBtn" class="lightbox-close" aria-label="Tutup Galeri" data-astro-cid-mjsqg2wt>&times;</button> <div class="lightbox-main-wrap" data-astro-cid-mjsqg2wt> <button id="prevPhotoBtn" class="lightbox-nav nav-prev" aria-label="Foto Sebelumnya" data-astro-cid-mjsqg2wt>&lsaquo;</button> <div class="lightbox-img-container" data-astro-cid-mjsqg2wt> <img id="lightboxImg" src="" alt="Foto Galeri Full" data-astro-cid-mjsqg2wt> </div> <button id="nextPhotoBtn" class="lightbox-nav nav-next" aria-label="Foto Selanjutnya" data-astro-cid-mjsqg2wt>&rsaquo;</button> </div> <div class="lightbox-meta" data-astro-cid-mjsqg2wt> <div class="meta-header" data-astro-cid-mjsqg2wt> <h3 id="lightboxTitle" class="meta-title" data-astro-cid-mjsqg2wt></h3> <span id="lightboxCounter" class="meta-counter" data-astro-cid-mjsqg2wt>1 / 1</span> </div> <p id="lightboxCaption" class="meta-caption" data-astro-cid-mjsqg2wt></p> <div id="lightboxThumbs" class="lightbox-thumbs-bar" data-astro-cid-mjsqg2wt></div> </div> </div> </div> ` })}  `;
}, "/app/src/pages/galeri.astro", void 0);

const $$file = "/app/src/pages/galeri.astro";
const $$url = "/galeri";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Galeri,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
