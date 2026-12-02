import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../chunks/AdminLayout_BZmBLjbP.mjs';
import { c as getSiteSettings, g as getAllPosts, b as getGallery, d as getDownloads } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                 */
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const posts = await getAllPosts();
  const gallery = await getGallery();
  const downloads = await getDownloads();
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Overview Dashboard", "data-astro-cid-u2h3djql": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="dashboard-overview" data-astro-cid-u2h3djql> <!-- Welcome Header --> <div class="welcome-box" data-astro-cid-u2h3djql> <div data-astro-cid-u2h3djql> <span class="welcome-tag font-arabic" data-astro-cid-u2h3djql>السلام عليكم ورحمة الله وبركاته</span> <h2 class="welcome-title" data-astro-cid-u2h3djql>Selamat Datang di Panel Pengelola</h2> <p class="welcome-sub" data-astro-cid-u2h3djql>Kelola informasi publik, berita kegiatan, brosur PSB, dan kontak WhatsApp Pesantren Daar El-Manshur Depok.</p> </div> <a href="/admin/berita" class="btn-cta" data-astro-cid-u2h3djql>+ Tambah Berita Baru</a> </div> <!-- Quick Stat Cards --> <div class="stat-cards-grid" data-astro-cid-u2h3djql> <div class="stat-card" data-astro-cid-u2h3djql> <div class="stat-info" data-astro-cid-u2h3djql> <span class="stat-label" data-astro-cid-u2h3djql>Total Berita & Kegiatan</span> <span class="stat-value" data-astro-cid-u2h3djql>${posts.length}</span> </div> <a href="/admin/berita" class="stat-link" data-astro-cid-u2h3djql>Kelola Berita &rarr;</a> </div> <div class="stat-card" data-astro-cid-u2h3djql> <div class="stat-info" data-astro-cid-u2h3djql> <span class="stat-label" data-astro-cid-u2h3djql>Album Galeri Foto</span> <span class="stat-value" data-astro-cid-u2h3djql>${gallery.length}</span> </div> <a href="/admin/galeri" class="stat-link" data-astro-cid-u2h3djql>Kelola Galeri &rarr;</a> </div> <div class="stat-card" data-astro-cid-u2h3djql> <div class="stat-info" data-astro-cid-u2h3djql> <span class="stat-label" data-astro-cid-u2h3djql>Brosur & Dokumen PDF</span> <span class="stat-value" data-astro-cid-u2h3djql>${downloads.length}</span> </div> <a href="/admin/unduhan" class="stat-link" data-astro-cid-u2h3djql>Kelola Brosur &rarr;</a> </div> <div class="stat-card" data-astro-cid-u2h3djql> <div class="stat-info" data-astro-cid-u2h3djql> <span class="stat-label" data-astro-cid-u2h3djql>No. WA PSB Aktif</span> <span class="stat-value text-wa" data-astro-cid-u2h3djql>+${settings.phone_wa}</span> </div> <a href="/admin/pengaturan" class="stat-link" data-astro-cid-u2h3djql>Edit No. WA &rarr;</a> </div> </div> <!-- Quick Access Section --> <div class="quick-grid" data-astro-cid-u2h3djql> <div class="quick-card" data-astro-cid-u2h3djql> <h3 class="card-title" data-astro-cid-u2h3djql>Berita Terbaru yang Diterbitkan</h3> <div class="mini-list" data-astro-cid-u2h3djql> ${posts.slice(0, 4).map((post) => renderTemplate`<div class="mini-item" data-astro-cid-u2h3djql> <div data-astro-cid-u2h3djql> <h4 class="item-title" data-astro-cid-u2h3djql>${post.title}</h4> <span class="item-meta" data-astro-cid-u2h3djql>${post.category || "Berita"} · ${post.publish_date ? new Date(post.publish_date).toLocaleDateString("id-ID") : "Terbaru"}</span> </div> <a${addAttribute(`/admin/berita`, "href")} class="btn-secondary btn-sm" data-astro-cid-u2h3djql>Kelola</a> </div>`)} </div> </div> <div class="quick-card" data-astro-cid-u2h3djql> <h3 class="card-title" data-astro-cid-u2h3djql>Petunjuk Penggunaan Cepat</h3> <ul class="help-list" data-astro-cid-u2h3djql> <li data-astro-cid-u2h3djql><strong data-astro-cid-u2h3djql>Tambah Berita:</strong> Masuk menu Berita & Kegiatan, lalu isi judul, foto sampul, dan teks berita.</li> <li data-astro-cid-u2h3djql><strong data-astro-cid-u2h3djql>Brosur PSB:</strong> Masuk menu Brosur & PDF untuk mengganti file brosur pendaftaran baru.</li> <li data-astro-cid-u2h3djql><strong data-astro-cid-u2h3djql>Ganti No. WA:</strong> Masuk menu Pengaturan Web untuk mengubah nomor WA Panitia PSB.</li> <li data-astro-cid-u2h3djql><strong data-astro-cid-u2h3djql>Ubah Foto Pengurus:</strong> Masuk menu Struktur Pengurus untuk memperbarui foto & jabatan ustadz.</li> </ul> </div> </div> </div> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/index.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/index.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
