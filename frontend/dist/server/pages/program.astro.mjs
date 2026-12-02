import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute, u as unescapeHTML } from '../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_DnF-TSDR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_Bb33gh4L.mjs';
import { $ as $$JendelaJaliPanel } from '../chunks/JendelaJaliPanel_tRcL9ceG.mjs';
import { c as getSiteSettings, f as getPrograms } from '../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                   */
export { renderers } from '../renderers.mjs';

const $$Program = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const programs = await getPrograms();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Program Pendidikan | ${settings.site_name}`, "settings": settings, "data-astro-cid-qqn7qzkx": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-qqn7qzkx> <div class="container" data-astro-cid-qqn7qzkx> <span class="header-tag" data-astro-cid-qqn7qzkx>Kurikulum & Pembinaan</span> <h1 class="page-title" data-astro-cid-qqn7qzkx>Program <em data-astro-cid-qqn7qzkx>Pendidikan</em> Unggulan</h1> <p class="page-desc" data-astro-cid-qqn7qzkx>Model kurikulum terpadu yang memadukan kedalaman ilmu syar'i, hafalan Al-Qur'an, dan kecakapan berbahasa internasional.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-qqn7qzkx": true })} <section class="section-programs-list" data-astro-cid-qqn7qzkx> <div class="container" data-astro-cid-qqn7qzkx> <div class="program-cards-stack" data-astro-cid-qqn7qzkx> ${programs.map((prog, idx) => {
    const isEven = idx % 2 === 0;
    return renderTemplate`<div${addAttribute(`asymmetric-grid ${isEven ? "" : "asymmetric-grid-reverse"} program-block`, "class")} data-astro-cid-qqn7qzkx> <!-- Column 1: Jendela Jali Glass Panel (2nd Signature titik dari 3 titik) --> ${renderComponent($$result2, "JendelaJaliPanel", $$JendelaJaliPanel, { "class": "program-glass-card", "data-astro-cid-qqn7qzkx": true }, { "default": async ($$result3) => renderTemplate` <span class="prog-badge font-arabic" data-astro-cid-qqn7qzkx>${prog.badge || "\u0628\u0631\u0646\u0627\u0645\u062C"}</span> <h2 class="prog-card-title" data-astro-cid-qqn7qzkx>${prog.title}</h2> <p class="prog-card-short" data-astro-cid-qqn7qzkx>${prog.short_description}</p> <a${addAttribute(`/psb`, "href")} class="btn-cta" data-astro-cid-qqn7qzkx>Daftar Program Ini</a> ` })} <!-- Column 2: Detail Solid Light Card --> <div class="program-detail-card font-body" data-astro-cid-qqn7qzkx> <h3 class="detail-heading" data-astro-cid-qqn7qzkx>Rincian & Target Pembelajaran</h3> ${prog.full_description && renderTemplate`<div class="detail-content" data-astro-cid-qqn7qzkx>${unescapeHTML(prog.full_description)}</div>`} ${prog.rincian && renderTemplate`<div class="prog-section-block" data-astro-cid-qqn7qzkx> <h4 class="sub-heading" data-astro-cid-qqn7qzkx>Rincian & Keunggulan Program:</h4> <ul class="prog-feature-list" data-astro-cid-qqn7qzkx> ${prog.rincian.split("\n").filter((line) => line.trim()).map((line) => renderTemplate`<li data-astro-cid-qqn7qzkx><span class="bullet-icon" data-astro-cid-qqn7qzkx>✦</span> ${line.replace(/^[-\*\u2022]\s*/, "")}</li>`)} </ul> </div>`} ${prog.targets ? renderTemplate`<div class="prog-section-block" data-astro-cid-qqn7qzkx> <h4 class="sub-heading" data-astro-cid-qqn7qzkx>Target Pembelajaran & Kelulusan:</h4> <div class="target-highlights" data-astro-cid-qqn7qzkx> ${prog.targets.split("\n").filter((line) => line.trim()).map((line) => renderTemplate`<div class="highlight-item" data-astro-cid-qqn7qzkx> <span class="h-icon" data-astro-cid-qqn7qzkx>✓</span> <span data-astro-cid-qqn7qzkx>${line.replace(/^[-\*\u2022]\s*/, "")}</span> </div>`)} </div> </div>` : renderTemplate`<div class="target-highlights" data-astro-cid-qqn7qzkx> <div class="highlight-item" data-astro-cid-qqn7qzkx> <span class="h-icon" data-astro-cid-qqn7qzkx>✓</span> <span data-astro-cid-qqn7qzkx>Bimbingan Ustadz & Pengasuh 24 Jam</span> </div> <div class="highlight-item" data-astro-cid-qqn7qzkx> <span class="h-icon" data-astro-cid-qqn7qzkx>✓</span> <span data-astro-cid-qqn7qzkx>Evaluasi Berkala & Sertifikasi/Sanad</span> </div> </div>`} </div> </div>`;
  })} </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-qqn7qzkx": true })} <section class="section-ppdb-cta text-center" data-astro-cid-qqn7qzkx> <div class="container" data-astro-cid-qqn7qzkx> <div class="cta-card-box" data-astro-cid-qqn7qzkx> <h2 class="cta-title" data-astro-cid-qqn7qzkx>Tertarik dengan Kurikulum Kami?</h2> <p class="cta-desc" data-astro-cid-qqn7qzkx>Konsultasikan kebutuhan pendidikan putra/putri Anda dengan panitia pendaftaran santri baru.</p> <a href="/psb" class="btn-cta" data-astro-cid-qqn7qzkx>Lihat Informasi Alur PSB</a> </div> </div> </section> ` })} `;
}, "/app/src/pages/program.astro", void 0);

const $$file = "/app/src/pages/program.astro";
const $$url = "/program";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Program,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
