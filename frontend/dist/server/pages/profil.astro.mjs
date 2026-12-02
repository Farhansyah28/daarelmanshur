import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, F as Fragment, a as addAttribute } from '../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_DnF-TSDR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_Bb33gh4L.mjs';
import { $ as $$JendelaJaliPanel } from '../chunks/JendelaJaliPanel_tRcL9ceG.mjs';
import { c as getSiteSettings, e as getManagement, a as getFileUrl } from '../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Profil = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const management = await getManagement();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Profil & Pengurus | ${settings.site_name}`, "settings": settings, "data-astro-cid-hqthxhl4": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-hqthxhl4> <div class="container" data-astro-cid-hqthxhl4> <span class="header-tag" data-astro-cid-hqthxhl4>Mengenal Pesantren</span> <h1 class="page-title" data-astro-cid-hqthxhl4>Profil & <em data-astro-cid-hqthxhl4>Pengurus</em> Pesantren</h1> <p class="page-desc" data-astro-cid-hqthxhl4>Sejarah pendirian, visi & misi, serta struktur kepemimpinan Pondok Pesantren Modern Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-hqthxhl4": true })}  <section class="section-profile" data-astro-cid-hqthxhl4> <div class="container" data-astro-cid-hqthxhl4> <div class="asymmetric-grid" data-astro-cid-hqthxhl4> <!-- 5 Cols: Signature Jendela Jali Glass Panel --> ${renderComponent($$result2, "JendelaJaliPanel", $$JendelaJaliPanel, { "class": "history-panel", "data-astro-cid-hqthxhl4": true }, { "default": async ($$result3) => renderTemplate` <span class="panel-tag font-arabic" data-astro-cid-hqthxhl4>تاريخ</span> <h2 class="panel-title" data-astro-cid-hqthxhl4>Sejarah Singkat</h2> ${settings.sejarah ? settings.sejarah.split("\n\n").map((p) => renderTemplate`<p class="panel-text" data-astro-cid-hqthxhl4>${p}</p>`) : renderTemplate`${renderComponent($$result3, "Fragment", Fragment, { "data-astro-cid-hqthxhl4": true }, { "default": async ($$result4) => renderTemplate` <p class="panel-text" data-astro-cid-hqthxhl4>
Pondok Pesantren Modern Daar El-Manshur didirikan di Depok dengan niat suci mencetak generasi mukmin yang tangguh, berilmu luas, dan berakhlakul karimah.
</p> <p class="panel-text" data-astro-cid-hqthxhl4>
Mengadopsi pola pendidikan TMI (Kulliyatul Mu'allimin Al-Islamiyah) yang teruji, pesantren tumbuh menjadi lembaga pendidikan Islam yang dipercaya wali santri dari berbagai daerah.
</p> ` })}`}` })} <!-- 7 Cols: Visi & Misi Box --> <div class="visi-misi-box" data-astro-cid-hqthxhl4> <div class="vm-card" data-astro-cid-hqthxhl4> <h3 class="vm-title" data-astro-cid-hqthxhl4>Visi Pesantren</h3> <p class="vm-text" data-astro-cid-hqthxhl4>
"${settings.visi || "Menjadi lembaga pendidikan Islam unggulan yang melahirkan insan kamil berjiwa santri, berwawasan global, serta bertafaqquh fiddin."}"
</p> </div> <div class="vm-card" data-astro-cid-hqthxhl4> <h3 class="vm-title" data-astro-cid-hqthxhl4>Misi Pesantren</h3> ${settings.misi ? renderTemplate`<ul class="vm-list" data-astro-cid-hqthxhl4> ${settings.misi.split("\n").filter((line) => line.trim()).map((line) => renderTemplate`<li data-astro-cid-hqthxhl4>${line.replace(/^[-\*\u2022]\s*/, "")}</li>`)} </ul>` : renderTemplate`<ul class="vm-list" data-astro-cid-hqthxhl4> <li data-astro-cid-hqthxhl4>Menyelenggarakan sistem pendidikan TMI terpadu 24 jam dengan disiplin tinggi.</li> <li data-astro-cid-hqthxhl4>Membimbing santri dalam menghafal, memahami, dan mengamalkan Al-Qur'an (Tahfidz).</li> <li data-astro-cid-hqthxhl4>Menciptakan lingkungan aktif berbahasa Arab dan Inggris secara mandiri.</li> <li data-astro-cid-hqthxhl4>Membentuk karakter kepemimpinan, kemandirian, dan etika keislaman (Adab).</li> </ul>`} </div> </div> </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-hqthxhl4": true })}  <section class="section-management" data-astro-cid-hqthxhl4> <div class="container" data-astro-cid-hqthxhl4> <div class="section-header text-center" data-astro-cid-hqthxhl4> <span class="section-tag" data-astro-cid-hqthxhl4>Kepemimpinan</span> <h2 class="section-title" data-astro-cid-hqthxhl4>Struktur Pengurus <em data-astro-cid-hqthxhl4>Asatidz & Asatidzah</em></h2> </div> <div class="management-grid" data-astro-cid-hqthxhl4> ${management.map((person) => {
    const photoUrl = person.photo ? getFileUrl("management", person.id, person.photo) : null;
    return renderTemplate`<div class="person-card" data-astro-cid-hqthxhl4> <div class="person-photo-wrap" data-astro-cid-hqthxhl4> ${photoUrl ? renderTemplate`<img${addAttribute(photoUrl, "src")}${addAttribute(person.name, "alt")} class="person-photo" data-astro-cid-hqthxhl4>` : renderTemplate`<div class="person-photo-placeholder" data-astro-cid-hqthxhl4> <span data-astro-cid-hqthxhl4>${person.name.charAt(0)}</span> </div>`} </div> <div class="person-info" data-astro-cid-hqthxhl4> <h3 class="person-name" data-astro-cid-hqthxhl4>${person.name}</h3> <span class="person-pos" data-astro-cid-hqthxhl4>${person.position}</span> </div> </div>`;
  })} </div> </div> </section> ` })} `;
}, "/app/src/pages/profil.astro", void 0);

const $$file = "/app/src/pages/profil.astro";
const $$url = "/profil";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Profil,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
