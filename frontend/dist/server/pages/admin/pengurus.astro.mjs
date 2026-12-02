import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_BZmBLjbP.mjs';
import { e as getManagement, a as getFileUrl } from '../../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                       */
export { renderers } from '../../renderers.mjs';

const $$Pengurus = createComponent(async ($$result, $$props, $$slots) => {
  const management = await getManagement();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Kelola Struktur Pengurus", "data-astro-cid-lb7qdudc": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-lb7qdudc> <div data-astro-cid-lb7qdudc> <h2 class="page-subtitle" data-astro-cid-lb7qdudc>Pimpinan, Ustadz & Asatidzah</h2> <p class="page-desc" data-astro-cid-lb7qdudc>Kelola nama, foto profil, & jabatan struktur pengurus pesantren.</p> </div> <div class="header-actions" data-astro-cid-lb7qdudc> <button id="openAddPersonBtn" class="btn-cta" onclick="const m = document.getElementById('personModal'); if(m) m.style.display='flex';" data-astro-cid-lb7qdudc>
+ Tambah Pengurus Baru
</button> </div> </div> <div class="admin-table-card" data-astro-cid-lb7qdudc> <table class="admin-table" data-astro-cid-lb7qdudc> <thead data-astro-cid-lb7qdudc> <tr data-astro-cid-lb7qdudc> <th data-astro-cid-lb7qdudc>Foto Profil</th> <th data-astro-cid-lb7qdudc>Nama Lengkap & Gelar</th> <th data-astro-cid-lb7qdudc>Jabatan / Amanah</th> <th class="text-right" data-astro-cid-lb7qdudc>Aksi</th> </tr> </thead> <tbody data-astro-cid-lb7qdudc> ${management.map((person) => {
    const photoUrl = person.photo ? getFileUrl("management", person.id, person.photo) : null;
    return renderTemplate`<tr data-astro-cid-lb7qdudc> <td class="td-photo" data-astro-cid-lb7qdudc> ${photoUrl ? renderTemplate`<img${addAttribute(photoUrl, "src")}${addAttribute(person.name, "alt")} class="table-avatar" data-astro-cid-lb7qdudc>` : renderTemplate`<div class="avatar-placeholder font-display" data-astro-cid-lb7qdudc>${person.name.charAt(0)}</div>`} </td> <td data-astro-cid-lb7qdudc><strong class="person-name" data-astro-cid-lb7qdudc>${person.name}</strong></td> <td data-astro-cid-lb7qdudc><span class="badge-pos" data-astro-cid-lb7qdudc>${person.position}</span></td> <td class="td-actions text-right" data-astro-cid-lb7qdudc> <button class="btn-secondary btn-sm edit-btn"${addAttribute(JSON.stringify(person), "data-json")} data-astro-cid-lb7qdudc>Edit</button> <button class="btn-danger btn-sm delete-btn"${addAttribute(person.id, "data-id")} data-astro-cid-lb7qdudc>Hapus</button> </td> </tr>`;
  })} </tbody> </table> </div>  <div id="personModal" class="modal-backdrop" style="display: none;" data-astro-cid-lb7qdudc> <div class="modal-card" data-astro-cid-lb7qdudc> <div class="modal-header" data-astro-cid-lb7qdudc> <h3 id="modalTitle" class="modal-heading" data-astro-cid-lb7qdudc>Tambah Pengurus Baru</h3> <button id="closeModalBtn" class="modal-close" onclick="const m = document.getElementById('personModal'); if(m) m.style.display='none';" data-astro-cid-lb7qdudc>&times;</button> </div> <form id="personForm" class="modal-form" data-astro-cid-lb7qdudc> <input type="hidden" id="personId" name="id" data-astro-cid-lb7qdudc> <div class="form-group" data-astro-cid-lb7qdudc> <label for="name" data-astro-cid-lb7qdudc>Nama Lengkap & Gelar *</label> <input type="text" id="name" name="name" required placeholder="Contoh: KH. Ahmad Manshur, Lc., M.A." data-astro-cid-lb7qdudc> </div> <div class="form-group" data-astro-cid-lb7qdudc> <label for="position" data-astro-cid-lb7qdudc>Jabatan / Amanah di Pesantren *</label> <input type="text" id="position" name="position" required placeholder="Contoh: Pimpinan Pondok Pesantren" data-astro-cid-lb7qdudc> </div> <div class="form-group" data-astro-cid-lb7qdudc> <label for="photo" data-astro-cid-lb7qdudc>Foto Profil Ustadz/Pengurus (Kompres WebP)</label> <input type="file" id="photo" name="photo" accept="image/*" data-astro-cid-lb7qdudc> <div id="personPreviewBox" class="img-preview-box" style="display: none;" data-astro-cid-lb7qdudc> <img id="personPreviewImg" src="" alt="Preview Foto" data-astro-cid-lb7qdudc> </div> </div> <div class="modal-footer" data-astro-cid-lb7qdudc> <button type="button" id="cancelModalBtn" class="btn-secondary" onclick="const m = document.getElementById('personModal'); if(m) m.style.display='none';" data-astro-cid-lb7qdudc>Batal</button> <button type="submit" id="savePersonBtn" class="btn-cta" data-astro-cid-lb7qdudc>Simpan Data Pengurus</button> </div> </form> </div> </div>  ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/pengurus.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/pengurus.astro";
const $$url = "/admin/pengurus";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Pengurus,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
