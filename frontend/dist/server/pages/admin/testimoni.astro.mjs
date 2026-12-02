import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_BZmBLjbP.mjs';
import { h as getTestimonials, a as getFileUrl } from '../../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                        */
export { renderers } from '../../renderers.mjs';

const $$Testimoni = createComponent(async ($$result, $$props, $$slots) => {
  const testimonials = await getTestimonials();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Kelola Testimoni Wali & Alumni", "data-astro-cid-ltajy4pt": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-ltajy4pt> <div data-astro-cid-ltajy4pt> <h2 class="page-subtitle" data-astro-cid-ltajy4pt>Kesan, Pesan & Pengalaman</h2> <p class="page-desc" data-astro-cid-ltajy4pt>Kelola testimoni dari wali santri dan alumni untuk ditampilkan pada halaman utama website.</p> </div> <div class="header-actions" data-astro-cid-ltajy4pt> <button id="openAddTestiBtn" class="btn-cta" onclick="const m = document.getElementById('testiModal'); if(m) m.style.display='flex';" data-astro-cid-ltajy4pt>
+ Tambah Testimoni Baru
</button> </div> </div> <div class="admin-table-card" data-astro-cid-ltajy4pt> <table class="admin-table" data-astro-cid-ltajy4pt> <thead data-astro-cid-ltajy4pt> <tr data-astro-cid-ltajy4pt> <th data-astro-cid-ltajy4pt>Foto / Avatar</th> <th data-astro-cid-ltajy4pt>Nama Lengkap</th> <th data-astro-cid-ltajy4pt>Status / Peran</th> <th data-astro-cid-ltajy4pt>Kutipan Testimoni</th> <th class="text-right" data-astro-cid-ltajy4pt>Aksi</th> </tr> </thead> <tbody data-astro-cid-ltajy4pt> ${testimonials.map((item) => {
    const avatarUrl = item.avatar ? getFileUrl("testimonials", item.id, item.avatar) : null;
    return renderTemplate`<tr data-astro-cid-ltajy4pt> <td class="td-photo" data-astro-cid-ltajy4pt> ${avatarUrl ? renderTemplate`<img${addAttribute(avatarUrl, "src")}${addAttribute(item.name, "alt")} class="table-avatar" data-astro-cid-ltajy4pt>` : renderTemplate`<div class="avatar-placeholder font-display" data-astro-cid-ltajy4pt>${item.name.charAt(0)}</div>`} </td> <td data-astro-cid-ltajy4pt><strong class="person-name" data-astro-cid-ltajy4pt>${item.name}</strong></td> <td data-astro-cid-ltajy4pt><span class="badge-role" data-astro-cid-ltajy4pt>${item.role}</span></td> <td class="td-quote" data-astro-cid-ltajy4pt><p class="quote-text" data-astro-cid-ltajy4pt>"${item.quote}"</p></td> <td class="td-actions text-right" data-astro-cid-ltajy4pt> <button class="btn-secondary btn-sm edit-btn"${addAttribute(JSON.stringify(item), "data-json")} data-astro-cid-ltajy4pt>Edit</button> <button class="btn-danger btn-sm delete-btn"${addAttribute(item.id, "data-id")} data-astro-cid-ltajy4pt>Hapus</button> </td> </tr>`;
  })} </tbody> </table> </div> <div id="testiModal" class="modal-backdrop" style="display: none;" data-astro-cid-ltajy4pt> <div class="modal-card" data-astro-cid-ltajy4pt> <div class="modal-header" data-astro-cid-ltajy4pt> <h3 id="modalTitle" class="modal-heading" data-astro-cid-ltajy4pt>Tambah Testimoni Baru</h3> <button id="closeModalBtn" class="modal-close" onclick="const m = document.getElementById('testiModal'); if(m) m.style.display='none';" data-astro-cid-ltajy4pt>&times;</button> </div> <form id="testiForm" class="modal-form" data-astro-cid-ltajy4pt> <input type="hidden" id="testiId" name="id" data-astro-cid-ltajy4pt> <div class="form-group" data-astro-cid-ltajy4pt> <label for="name" data-astro-cid-ltajy4pt>Nama Lengkap & Gelar *</label> <input type="text" id="name" name="name" required placeholder="Contoh: H. Budi Santoso, S.E." data-astro-cid-ltajy4pt> </div> <div class="form-group" data-astro-cid-ltajy4pt> <label for="role" data-astro-cid-ltajy4pt>Status / Peran *</label> <input type="text" id="role" name="role" required placeholder="Contoh: Wali Santri Kelas 5 TMI / Alumni TMI 2018" data-astro-cid-ltajy4pt> </div> <div class="form-group" data-astro-cid-ltajy4pt> <label for="quote" data-astro-cid-ltajy4pt>Isi Kesan & Pesan / Testimoni *</label> <textarea id="quote" name="quote" rows="4" required placeholder="Tuliskan pengalaman & testimoni di sini..." data-astro-cid-ltajy4pt></textarea> </div> <div class="form-group" data-astro-cid-ltajy4pt> <label for="avatar" data-astro-cid-ltajy4pt>Foto Avatar / Profil (Kompres WebP)</label> <input type="file" id="avatar" name="avatar" accept="image/*" data-astro-cid-ltajy4pt> <div id="avatarPreviewBox" class="img-preview-box" style="display: none;" data-astro-cid-ltajy4pt> <img id="avatarPreviewImg" src="" alt="Preview Avatar" data-astro-cid-ltajy4pt> </div> </div> <div class="modal-footer" data-astro-cid-ltajy4pt> <button type="button" id="cancelModalBtn" class="btn-secondary" onclick="const m = document.getElementById('testiModal'); if(m) m.style.display='none';" data-astro-cid-ltajy4pt>Batal</button> <button type="submit" id="saveTestiBtn" class="btn-cta" data-astro-cid-ltajy4pt>Simpan Testimoni</button> </div> </form> </div> </div> ` })}  `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/testimoni.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/testimoni.astro";
const $$url = "/admin/testimoni";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Testimoni,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
