import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_BZmBLjbP.mjs';
import { d as getDownloads, a as getFileUrl } from '../../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                      */
export { renderers } from '../../renderers.mjs';

const $$Unduhan = createComponent(async ($$result, $$props, $$slots) => {
  const downloads = await getDownloads();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Kelola Brosur & PDF", "data-astro-cid-npqj3xwf": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-npqj3xwf> <div data-astro-cid-npqj3xwf> <h2 class="page-subtitle" data-astro-cid-npqj3xwf>File Brosur & Formulir PSB</h2> <p class="page-desc" data-astro-cid-npqj3xwf>Upload file PDF brosur pendaftaran, rincian biaya, & formulir santri.</p> </div> <div class="header-actions" data-astro-cid-npqj3xwf> <button id="openAddDocBtn" class="btn-cta" onclick="const m = document.getElementById('docModal'); if(m) m.style.display='flex';" data-astro-cid-npqj3xwf>
+ Upload PDF Baru
</button> </div> </div> <div class="admin-table-card" data-astro-cid-npqj3xwf> <table class="admin-table" data-astro-cid-npqj3xwf> <thead data-astro-cid-npqj3xwf> <tr data-astro-cid-npqj3xwf> <th data-astro-cid-npqj3xwf>Tipe File</th> <th data-astro-cid-npqj3xwf>Nama Dokumen</th> <th data-astro-cid-npqj3xwf>Deskripsi Singkat</th> <th class="text-right" data-astro-cid-npqj3xwf>Aksi</th> </tr> </thead> <tbody data-astro-cid-npqj3xwf> ${downloads.map((doc) => {
    const fileUrl = doc.file ? getFileUrl("downloads", doc.id, doc.file) : "#";
    return renderTemplate`<tr data-astro-cid-npqj3xwf> <td data-astro-cid-npqj3xwf><span class="file-icon-badge font-arabic" data-astro-cid-npqj3xwf>ملف</span></td> <td data-astro-cid-npqj3xwf> <strong class="doc-title" data-astro-cid-npqj3xwf>${doc.title}</strong> </td> <td class="text-desc" data-astro-cid-npqj3xwf>${doc.description || "-"}</td> <td class="td-actions text-right" data-astro-cid-npqj3xwf> ${doc.file && renderTemplate`<a${addAttribute(fileUrl, "href")} target="_blank" class="btn-secondary btn-sm" data-astro-cid-npqj3xwf>Unduh File</a>`} <button class="btn-danger btn-sm delete-btn"${addAttribute(doc.id, "data-id")} data-astro-cid-npqj3xwf>Hapus</button> </td> </tr>`;
  })} </tbody> </table> </div>  <div id="docModal" class="modal-backdrop" style="display: none;" data-astro-cid-npqj3xwf> <div class="modal-card" data-astro-cid-npqj3xwf> <div class="modal-header" data-astro-cid-npqj3xwf> <h3 class="modal-heading" data-astro-cid-npqj3xwf>Upload Dokumen PDF Baru</h3> <button id="closeModalBtn" class="modal-close" onclick="const m = document.getElementById('docModal'); if(m) m.style.display='none';" data-astro-cid-npqj3xwf>&times;</button> </div> <form id="docForm" class="modal-form" data-astro-cid-npqj3xwf> <div class="form-group" data-astro-cid-npqj3xwf> <label for="title" data-astro-cid-npqj3xwf>Judul Dokumen / Brosur *</label> <input type="text" id="title" name="title" required placeholder="Contoh: Brosur PSB 2026/2027 PDF" data-astro-cid-npqj3xwf> </div> <div class="form-group" data-astro-cid-npqj3xwf> <label for="description" data-astro-cid-npqj3xwf>Deskripsi Singkat</label> <input type="text" id="description" name="description" placeholder="Contoh: Berisi rincian biaya, jadwal tes, & alur pendaftaran" data-astro-cid-npqj3xwf> </div> <div class="form-group" data-astro-cid-npqj3xwf> <label for="file" data-astro-cid-npqj3xwf>Pilih File PDF *</label> <input type="file" id="file" name="file" accept=".pdf,.doc,.docx" required data-astro-cid-npqj3xwf> </div> <div class="modal-footer" data-astro-cid-npqj3xwf> <button type="button" id="cancelModalBtn" class="btn-secondary" onclick="const m = document.getElementById('docModal'); if(m) m.style.display='none';" data-astro-cid-npqj3xwf>Batal</button> <button type="submit" class="btn-cta" data-astro-cid-npqj3xwf>Upload Dokumen SEKARANG</button> </div> </form> </div> </div>  ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/unduhan.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/unduhan.astro";
const $$url = "/admin/unduhan";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Unduhan,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
