import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_SGUT7c_6.mjs';
import { f as getPrograms } from '../../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                      */
export { renderers } from '../../renderers.mjs';

const $$Program = createComponent(async ($$result, $$props, $$slots) => {
  const programs = await getPrograms();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Kelola Program Pendidikan", "data-astro-cid-s4n77ulq": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-s4n77ulq> <div data-astro-cid-s4n77ulq> <h2 class="page-subtitle" data-astro-cid-s4n77ulq>Daftar Program Pendidikan Unggulan</h2> <p class="page-desc" data-astro-cid-s4n77ulq>Kelola rincian kurikulum TMI, Tahfidz, & program unggulan santri.</p> </div> <div class="header-actions" data-astro-cid-s4n77ulq> <button id="openAddProgBtn" class="btn-cta" onclick="const m = document.getElementById('progModal'); if(m) m.style.display='flex';" data-astro-cid-s4n77ulq>
+ Tambah Program Baru
</button> </div> </div> <div class="admin-table-card" data-astro-cid-s4n77ulq> <table class="admin-table" data-astro-cid-s4n77ulq> <thead data-astro-cid-s4n77ulq> <tr data-astro-cid-s4n77ulq> <th data-astro-cid-s4n77ulq>Badge Kaligrafi</th> <th data-astro-cid-s4n77ulq>Nama Program</th> <th data-astro-cid-s4n77ulq>Deskripsi Singkat</th> <th class="text-right" data-astro-cid-s4n77ulq>Aksi</th> </tr> </thead> <tbody data-astro-cid-s4n77ulq> ${programs.map((prog) => renderTemplate`<tr data-astro-cid-s4n77ulq> <td data-astro-cid-s4n77ulq><span class="prog-badge font-arabic" data-astro-cid-s4n77ulq>${prog.badge || "\u0628\u0631\u0646\u0627\u0645\u062C"}</span></td> <td data-astro-cid-s4n77ulq><strong class="prog-title" data-astro-cid-s4n77ulq>${prog.title}</strong></td> <td class="text-desc" data-astro-cid-s4n77ulq>${prog.short_description}</td> <td class="td-actions text-right" data-astro-cid-s4n77ulq> <button class="btn-secondary btn-sm edit-btn"${addAttribute(JSON.stringify(prog), "data-json")} data-astro-cid-s4n77ulq>Edit</button> <button class="btn-danger btn-sm delete-btn"${addAttribute(prog.id, "data-id")} data-astro-cid-s4n77ulq>Hapus</button> </td> </tr>`)} </tbody> </table> </div>  <div id="progModal" class="modal-backdrop" style="display: none;" data-astro-cid-s4n77ulq> <div class="modal-card" data-astro-cid-s4n77ulq> <div class="modal-header" data-astro-cid-s4n77ulq> <h3 id="modalTitle" class="modal-heading" data-astro-cid-s4n77ulq>Tambah Program Baru</h3> <button id="closeModalBtn" class="modal-close" onclick="const m = document.getElementById('progModal'); if(m) m.style.display='none';" data-astro-cid-s4n77ulq>&times;</button> </div> <form id="progForm" class="modal-form" data-astro-cid-s4n77ulq> <input type="hidden" id="progId" name="id" data-astro-cid-s4n77ulq> <div class="form-grid-2" data-astro-cid-s4n77ulq> <div class="form-group" data-astro-cid-s4n77ulq> <label for="title" data-astro-cid-s4n77ulq>Nama Program *</label> <input type="text" id="title" name="title" required placeholder="Contoh: TMI / KMI Terpadu" data-astro-cid-s4n77ulq> </div> <div class="form-group" data-astro-cid-s4n77ulq> <label for="badge" data-astro-cid-s4n77ulq>Badge Teks Arab / Simbol</label> <input type="text" id="badge" name="badge" placeholder="Contoh: تخصص" data-astro-cid-s4n77ulq> </div> </div> <div class="form-group" data-astro-cid-s4n77ulq> <label for="short_description" data-astro-cid-s4n77ulq>Deskripsi Singkat (Tampil di Beranda) *</label> <input type="text" id="short_description" name="short_description" required placeholder="Penjelasan 1 kalimat..." data-astro-cid-s4n77ulq> </div> <div class="form-group" data-astro-cid-s4n77ulq> <label for="full_description" data-astro-cid-s4n77ulq>Detail Lengkap Program (Gambaran Umum)</label> <textarea id="full_description" name="full_description" rows="3" placeholder="Penjelasan umum kurikulum..." data-astro-cid-s4n77ulq></textarea> </div> <div class="form-group" data-astro-cid-s4n77ulq> <label for="rincian" data-astro-cid-s4n77ulq>Rincian & Keunggulan Program (Gunakan enter per poin)</label> <textarea id="rincian" name="rincian" rows="4" placeholder="- Kurikulum Terpadu TMI
- Penguasaan Bahasa Arab & Inggris
- Fasilitas Asrama Lengkap" data-astro-cid-s4n77ulq></textarea> <span class="input-hint" data-astro-cid-s4n77ulq>Ketik tiap poin rincian dengan Enter/baris baru agar tampil rapi sebagai daftar poin.</span> </div> <div class="form-group" data-astro-cid-s4n77ulq> <label for="targets" data-astro-cid-s4n77ulq>Target Pembelajaran & Kelulusan (Gunakan enter per poin)</label> <textarea id="targets" name="targets" rows="4" placeholder="- Hafal Al-Qur'an Minimal 3 Juz
- Fasih Berbicara Bahasa Arab & Inggris
- Lulus Ujian Mandiri Pesantren" data-astro-cid-s4n77ulq></textarea> <span class="input-hint" data-astro-cid-s4n77ulq>Ketik tiap target pembelajaran santri dengan Enter/baris baru.</span> </div> <div class="modal-footer" data-astro-cid-s4n77ulq> <button type="button" id="cancelModalBtn" class="btn-secondary" onclick="const m = document.getElementById('progModal'); if(m) m.style.display='none';" data-astro-cid-s4n77ulq>Batal</button> <button type="submit" class="btn-cta" data-astro-cid-s4n77ulq>Simpan Program</button> </div> </form> </div> </div>  ` })} `;
}, "/app/src/pages/admin/program.astro", void 0);

const $$file = "/app/src/pages/admin/program.astro";
const $$url = "/admin/program";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Program,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
