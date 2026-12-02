import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_SGUT7c_6.mjs';
import { b as getGallery, a as getFileUrl } from '../../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Galeri = createComponent(async ($$result, $$props, $$slots) => {
  const gallery = await getGallery();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Kelola Galeri Foto", "data-astro-cid-7hn2sjut": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-7hn2sjut> <div data-astro-cid-7hn2sjut> <h2 class="page-subtitle" data-astro-cid-7hn2sjut>Dokumentasi Foto Kegiatan</h2> <p class="page-desc" data-astro-cid-7hn2sjut>Upload foto-foto kegiatan santri & album foto secara simetris & teratur.</p> </div> <div class="header-actions" data-astro-cid-7hn2sjut> <button id="openAddGalleryBtn" class="btn-cta" onclick="const m = document.getElementById('galleryModal'); if(m) m.style.display='flex';" data-astro-cid-7hn2sjut>
+ Upload Foto Baru
</button> </div> </div> <div class="admin-gallery-grid" data-astro-cid-7hn2sjut> ${gallery.map((item) => {
    const photoUrls = item.photos && item.photos.length > 0 ? item.photos.map((p) => getFileUrl("gallery", item.id, p)) : [];
    const mainPhoto = photoUrls[0] || null;
    const count = photoUrls.length;
    return renderTemplate`<div class="gallery-admin-card" data-astro-cid-7hn2sjut> <div class="card-img-wrap" data-astro-cid-7hn2sjut> ${mainPhoto ? renderTemplate`<img${addAttribute(mainPhoto, "src")}${addAttribute(item.title, "alt")} class="gallery-img" loading="lazy" data-astro-cid-7hn2sjut>` : renderTemplate`<div class="placeholder font-display" data-astro-cid-7hn2sjut>DM</div>`} <div class="img-badge" data-astro-cid-7hn2sjut> ${count > 1 ? `\u{1F4F7} ${count} Foto` : "Galeri"} </div> </div> <div class="card-body" data-astro-cid-7hn2sjut> <h3 class="item-title" data-astro-cid-7hn2sjut>${item.title}</h3> ${item.caption && renderTemplate`<p class="item-caption" data-astro-cid-7hn2sjut>${item.caption}</p>`} ${count > 1 && renderTemplate`<div class="admin-thumb-strip" data-astro-cid-7hn2sjut> ${photoUrls.slice(0, 5).map((url) => renderTemplate`<img${addAttribute(url, "src")} alt="Thumb" class="admin-thumb-img" loading="lazy" data-astro-cid-7hn2sjut>`)} </div>`} <div class="card-footer-action" data-astro-cid-7hn2sjut> <span class="item-date" data-astro-cid-7hn2sjut> ${item.event_date ? new Date(item.event_date).toLocaleDateString("id-ID", { month: "short", year: "numeric" }) : ""} </span> <button class="btn-danger btn-sm delete-gallery-btn"${addAttribute(item.id, "data-id")} data-astro-cid-7hn2sjut>Hapus Album</button> </div> </div> </div>`;
  })} </div>  <div id="galleryModal" class="modal-backdrop" style="display: none;" data-astro-cid-7hn2sjut> <div class="modal-card" data-astro-cid-7hn2sjut> <div class="modal-header" data-astro-cid-7hn2sjut> <h3 class="modal-heading" data-astro-cid-7hn2sjut>Upload Foto Galeri Baru</h3> <button id="closeModalBtn" class="modal-close" onclick="const m = document.getElementById('galleryModal'); if(m) m.style.display='none';" data-astro-cid-7hn2sjut>&times;</button> </div> <form id="galleryForm" class="modal-form" data-astro-cid-7hn2sjut> <div class="form-group" data-astro-cid-7hn2sjut> <label for="title" data-astro-cid-7hn2sjut>Judul Kegiatan / Album *</label> <input type="text" id="title" name="title" required placeholder="Contoh: Wisuda Khotmil Qur'an 30 Juz" data-astro-cid-7hn2sjut> </div> <div class="form-group" data-astro-cid-7hn2sjut> <label for="caption" data-astro-cid-7hn2sjut>Keterangan / Caption Singkat</label> <input type="text" id="caption" name="caption" placeholder="Contoh: Penyerahan sanad hafalan Al-Qur'an oleh Pimpinan Pondok" data-astro-cid-7hn2sjut> </div> <div class="form-group" data-astro-cid-7hn2sjut> <label for="event_date" data-astro-cid-7hn2sjut>Tanggal Kegiatan</label> <input type="date" id="event_date" name="event_date" data-astro-cid-7hn2sjut> </div> <div class="form-group" data-astro-cid-7hn2sjut> <label for="photos" data-astro-cid-7hn2sjut>Pilih Foto Kegiatan (Otomatis Kompres WebP)</label> <input type="file" id="photos" name="photos" accept="image/*" multiple required data-astro-cid-7hn2sjut> <div id="galleryPreviewBox" class="img-preview-box" style="display: none;" data-astro-cid-7hn2sjut> <img id="galleryPreviewImg" src="" alt="Preview Foto" data-astro-cid-7hn2sjut> </div> </div> <div class="modal-footer" data-astro-cid-7hn2sjut> <button type="button" id="cancelModalBtn" class="btn-secondary" onclick="const m = document.getElementById('galleryModal'); if(m) m.style.display='none';" data-astro-cid-7hn2sjut>Batal</button> <button type="submit" id="submitGalleryBtn" class="btn-cta" data-astro-cid-7hn2sjut>Upload Foto SEKARANG</button> </div> </form> </div> </div>  ` })} `;
}, "/app/src/pages/admin/galeri.astro", void 0);

const $$file = "/app/src/pages/admin/galeri.astro";
const $$url = "/admin/galeri";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Galeri,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
