import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_ChyXTKMy.mjs';
import { $ as $$JendelaJaliPanel } from '../chunks/JendelaJaliPanel_D5ZKoHPT.mjs';
import { c as getSiteSettings, d as getDownloads, a as getFileUrl } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                */
export { renderers } from '../renderers.mjs';

const $$Ppdb = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const downloads = await getDownloads();
  const steps = [
    { step: "1", title: "Pendaftaran Online / Konsultasi WA", desc: "Menghubungi panitia PSB melalui WhatsApp atau mengisi formulir pendaftaran awal." },
    { step: "2", title: "Verifikasi Berkas & Administrasi", desc: "Menyerahkan fotokopi KK, Akta Kelahiran, Rapor sekolah asal, dan pas foto santri." },
    { step: "3", title: "Tes Seleksi & Wawancara Wali", desc: "Ujian baca Al-Qur'an, tes kemampuan akademik dasar, serta wawancara komitmen wali santri." },
    { step: "4", title: "Pengumuman Kelulusan & Daftar Ulang", desc: "Hasil seleksi diumumkan via WhatsApp resmi dan dilanjutkan dengan daftar ulang santri." }
  ];
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Penerimaan Santri Baru (PSB) | ${settings.site_name}`, "settings": settings, "data-astro-cid-ng4inplu": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-ng4inplu> <div class="container" data-astro-cid-ng4inplu> <span class="header-tag font-arabic" data-astro-cid-ng4inplu>تسجيل الطلاب الجدد</span> <h1 class="page-title" data-astro-cid-ng4inplu>Penerimaan <em data-astro-cid-ng4inplu>Santri Baru</em> (PSB)</h1> <p class="page-desc" data-astro-cid-ng4inplu>Tahun Ajaran 2026/2027 · Kuota Terbatas untuk Jenjang TMI / SMP & SMA Terpadu.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-ng4inplu": true })}  <section class="section-ppdb-steps" data-astro-cid-ng4inplu> <div class="container" data-astro-cid-ng4inplu> <div class="section-header text-center" data-astro-cid-ng4inplu> <span class="section-tag" data-astro-cid-ng4inplu>Tahapan Seleksi</span> <h2 class="section-title" data-astro-cid-ng4inplu>Alur <em data-astro-cid-ng4inplu>Pendaftaran</em> Santri</h2> </div> <div class="steps-grid" data-astro-cid-ng4inplu> ${steps.map((s) => renderTemplate`<div class="step-card" data-astro-cid-ng4inplu> <div class="step-num-badge font-display" data-astro-cid-ng4inplu>${s.step}</div> <h3 class="step-title" data-astro-cid-ng4inplu>${s.title}</h3> <p class="step-desc" data-astro-cid-ng4inplu>${s.desc}</p> </div>`)} </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-ng4inplu": true })}  <section class="section-ppdb-brochure" data-astro-cid-ng4inplu> <div class="container" data-astro-cid-ng4inplu> <div class="asymmetric-grid" data-astro-cid-ng4inplu> <!-- 5 Cols: Signature Jendela Jali Panel --> ${renderComponent($$result2, "JendelaJaliPanel", $$JendelaJaliPanel, { "class": "brochure-panel", "data-astro-cid-ng4inplu": true }, { "default": async ($$result3) => renderTemplate` <span class="panel-eyebrow font-arabic" data-astro-cid-ng4inplu>كراسة</span> <h2 class="panel-heading font-display" data-astro-cid-ng4inplu>Brosur & Panduan Lengkap PDF</h2> <p class="panel-text" data-astro-cid-ng4inplu>
Unduh file PDF resmi berisi rincian biaya pendidikan, jadwal kegiatan harian santri, persyaratan pendaftaran, dan fasilitas pesantren.
</p> <a${addAttribute(`https://wa.me/${settings.phone_wa}?text=${settings.wa_template}`, "href")} target="_blank" rel="noopener noreferrer" class="btn-cta" data-astro-cid-ng4inplu>
Tanya Panitia via WhatsApp
</a> ` })} <!-- 7 Cols: List Download Files --> <div class="downloads-list font-body" data-astro-cid-ng4inplu> ${downloads.map((doc) => {
    const fileUrl = doc.file ? getFileUrl("downloads", doc.id, doc.file) : "#";
    return renderTemplate`<div class="download-item-card" data-astro-cid-ng4inplu> <div data-astro-cid-ng4inplu> <h3 class="doc-item-title" data-astro-cid-ng4inplu>${doc.title}</h3> <p class="doc-item-desc" data-astro-cid-ng4inplu>${doc.description || "Berkas panduan pendaftaran santri baru."}</p> </div> <a${addAttribute(fileUrl, "href")} target="_blank" class="btn-secondary btn-sm" download data-astro-cid-ng4inplu>
Unduh PDF
</a> </div>`;
  })} </div> </div> </div> </section> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/ppdb.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/ppdb.astro";
const $$url = "/ppdb";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Ppdb,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
