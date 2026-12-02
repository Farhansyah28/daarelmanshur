import { c as createComponent, m as maybeRenderHead, d as renderComponent, F as Fragment, r as renderTemplate, b as createAstro, a as addAttribute } from '../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_DnF-TSDR.mjs';
/* empty css                                 */
import { $ as $$NewsCard } from '../chunks/NewsCard_5WNN6GP_.mjs';
import { $ as $$JendelaJaliPanel } from '../chunks/JendelaJaliPanel_tRcL9ceG.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_Bb33gh4L.mjs';
import { c as getSiteSettings, j as getLatestPosts, f as getPrograms, h as getTestimonials, a as getFileUrl } from '../chunks/pocketbase_BmP8ogDl.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro();
const $$MihrabHeroFrame = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$MihrabHeroFrame;
  const {
    headline = "Mendidik Generasi Rabbani, Berakhlaq Mulia & Berwawasan Global",
    subheadline = "Pondok Pesantren Modern Daar El-Manshur Depok menyelenggarakan sistem pendidikan TMI terpadu 24 jam dengan penekanan pada Al-Qur'an, Bahasa Arab & Inggris.",
    heroBgUrl = null,
    heroBgOpacity = "45"
  } = Astro2.props;
  const opacityDecimal = (parseFloat(String(heroBgOpacity)) / 100).toFixed(2);
  return renderTemplate`${maybeRenderHead()}<section class="hero-section" data-astro-cid-jsppfytd> <!-- Dynamic Arch Mihrab Container --> <div class="mihrab-frame" data-astro-cid-jsppfytd> ${heroBgUrl && renderTemplate`${renderComponent($$result, "Fragment", Fragment, { "data-astro-cid-jsppfytd": true }, { "default": ($$result2) => renderTemplate` <div class="hero-bg-photo"${addAttribute(`background-image: url('${heroBgUrl}'); opacity: ${opacityDecimal};`, "style")} data-astro-cid-jsppfytd></div> <div class="hero-bg-overlay" data-astro-cid-jsppfytd></div> ` })}`} <!-- SVG Islamic Geometric Mihrab Arch Pattern Frame --> <svg class="mihrab-arch-svg" viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true" data-astro-cid-jsppfytd> <defs data-astro-cid-jsppfytd> <!-- Subtle Pattern Overlay --> <pattern id="girihGrid" width="60" height="60" patternUnits="userSpaceOnUse" data-astro-cid-jsppfytd> <path d="M 30 0 L 60 30 L 30 60 L 0 30 Z" fill="none" stroke="rgba(26, 163, 82, 0.05)" stroke-width="1" data-astro-cid-jsppfytd></path> <circle cx="30" cy="30" r="12" fill="none" stroke="rgba(214, 169, 0, 0.1)" stroke-width="1" data-astro-cid-jsppfytd></circle> </pattern> </defs> <!-- Background Fill with Pattern --> <rect width="1200" height="600" fill="url(#girihGrid)" data-astro-cid-jsppfytd></rect> <!-- Arch Cutout Inner Line --> <path d="M 0 600 L 0 220 Q 300 40 600 0 Q 900 40 1200 220 L 1200 600 Z" fill="none" stroke="rgba(14, 122, 60, 0.18)" stroke-width="2" data-astro-cid-jsppfytd></path> </svg> <div class="container hero-content" data-astro-cid-jsppfytd> <div class="hero-badge font-arabic" data-astro-cid-jsppfytd>
دار المنشور الإسلامي الحديث
</div> <h1 class="hero-headline" data-astro-cid-jsppfytd> ${headline} </h1> <p class="hero-subheadline" data-astro-cid-jsppfytd> ${subheadline} </p> <div class="hero-actions" data-astro-cid-jsppfytd> <a href="/psb" class="btn-cta" data-astro-cid-jsppfytd>Daftar Santri Baru (PSB)</a> <a href="/profil" class="btn-secondary" data-astro-cid-jsppfytd>Mengenal Pesantren</a> </div> </div> </div> </section> `;
}, "/app/src/components/MihrabHeroFrame.astro", void 0);

const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  const latestPosts = await getLatestPosts(3);
  const programs = await getPrograms();
  const testimonials = await getTestimonials();
  const heroBgUrl = settings.hero_bg_image ? getFileUrl("site_settings", settings.id, settings.hero_bg_image) : null;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${settings.site_name} | Depok`, "settings": settings, "data-astro-cid-j7pv25f6": true }, { "default": async ($$result2) => renderTemplate`  ${renderComponent($$result2, "MihrabHeroFrame", $$MihrabHeroFrame, { "headline": settings.hero_headline, "subheadline": settings.hero_subheadline, "heroBgUrl": heroBgUrl, "heroBgOpacity": settings.hero_bg_opacity || "45", "data-astro-cid-j7pv25f6": true })}  ${maybeRenderHead()}<section class="section-stats" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="stats-bar" data-astro-cid-j7pv25f6> <div class="stat-item" data-astro-cid-j7pv25f6> <span class="stat-number"${addAttribute(settings.stat_santri, "data-target")} data-astro-cid-j7pv25f6>${settings.stat_santri}</span> <span class="stat-label" data-astro-cid-j7pv25f6>Santri Mukim</span> </div> <div class="stat-item" data-astro-cid-j7pv25f6> <span class="stat-number"${addAttribute(settings.stat_tahun, "data-target")} data-astro-cid-j7pv25f6>${settings.stat_tahun}</span> <span class="stat-label" data-astro-cid-j7pv25f6>Tahun Berdiri</span> </div> <div class="stat-item" data-astro-cid-j7pv25f6> <span class="stat-number"${addAttribute(settings.stat_alumni, "data-target")} data-astro-cid-j7pv25f6>${settings.stat_alumni}</span> <span class="stat-label" data-astro-cid-j7pv25f6>Alumni Tersebar</span> </div> <div class="stat-item" data-astro-cid-j7pv25f6> <span class="stat-number"${addAttribute(settings.stat_pengajar, "data-target")} data-astro-cid-j7pv25f6>${settings.stat_pengajar}</span> <span class="stat-label" data-astro-cid-j7pv25f6>Ustadz & Asatidzah</span> </div> </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-j7pv25f6": true })}  <section class="section-news" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="section-header" data-astro-cid-j7pv25f6> <div data-astro-cid-j7pv25f6> <span class="section-tag" data-astro-cid-j7pv25f6>Kabar & Kegiatan</span> <h2 class="section-title" data-astro-cid-j7pv25f6>Berita <em data-astro-cid-j7pv25f6>Terbaru</em> Pesantren</h2> </div> <a href="/berita" class="btn-secondary" data-astro-cid-j7pv25f6>Lihat Semua Berita</a> </div> <div class="news-grid" data-astro-cid-j7pv25f6> ${latestPosts.map((post) => renderTemplate`${renderComponent($$result2, "NewsCard", $$NewsCard, { "post": post, "data-astro-cid-j7pv25f6": true })}`)} </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-j7pv25f6": true })}  <section class="section-program" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="asymmetric-grid" data-astro-cid-j7pv25f6> <!-- 5 Cols: Signature Jendela Jali Glass Panel --> ${renderComponent($$result2, "JendelaJaliPanel", $$JendelaJaliPanel, { "class": "program-featured-panel", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <span class="panel-eyebrow font-arabic" data-astro-cid-j7pv25f6>صالح · حافظ</span> <h3 class="panel-heading" data-astro-cid-j7pv25f6>Pendidikan Terpadu & Berkarakter</h3> <p class="panel-desc" data-astro-cid-j7pv25f6>
Sistem pendidikan 24 jam yang membentuk kebiasaan islami, hafalan Al-Qur'an, kedisiplinan, serta kemampuan komunikasi 3 bahasa.
</p> <a href="/program" class="btn-cta" data-astro-cid-j7pv25f6>Selengkapnya tentang Program</a> ` })} <!-- 7 Cols: Program List --> <div class="program-list font-body" data-astro-cid-j7pv25f6> ${programs.map((prog, idx) => renderTemplate`<div class="program-item" data-astro-cid-j7pv25f6> <div class="program-badge-wrap" data-astro-cid-j7pv25f6> <span class="prog-badge font-arabic" data-astro-cid-j7pv25f6>${prog.badge || "\u0628\u0631\u0646\u0627\u0645\u062C"}</span> </div> <div data-astro-cid-j7pv25f6> <h4 class="prog-title" data-astro-cid-j7pv25f6>${prog.title}</h4> <p class="prog-desc" data-astro-cid-j7pv25f6>${prog.short_description}</p> </div> </div>`)} </div> </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-j7pv25f6": true })}  <section class="section-testimonial" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="section-header center" data-astro-cid-j7pv25f6> <span class="section-tag" data-astro-cid-j7pv25f6>Testimoni Wali & Alumni</span> <h2 class="section-title" data-astro-cid-j7pv25f6>Kesan & <em data-astro-cid-j7pv25f6>Pengalaman</em> Mereka</h2> </div> <div class="testimonial-grid" data-astro-cid-j7pv25f6> ${testimonials.map((item) => renderTemplate`${renderComponent($$result2, "JendelaJaliPanel", $$JendelaJaliPanel, { "class": "testi-panel", "data-astro-cid-j7pv25f6": true }, { "default": async ($$result3) => renderTemplate` <p class="testi-quote" data-astro-cid-j7pv25f6>"${item.quote}"</p> <div class="testi-author" data-astro-cid-j7pv25f6> <h4 class="author-name" data-astro-cid-j7pv25f6>${item.name}</h4> <span class="author-role" data-astro-cid-j7pv25f6>${item.role}</span> </div> ` })}`)} </div> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-j7pv25f6": true })}  <section class="section-cta" data-astro-cid-j7pv25f6> <div class="container" data-astro-cid-j7pv25f6> <div class="cta-box" data-astro-cid-j7pv25f6> <span class="cta-tag font-arabic" data-astro-cid-j7pv25f6>بسم الله</span> <h2 class="cta-heading" data-astro-cid-j7pv25f6>Siap Menjadi Bagian dari Keluarga Besar Daar El-Manshur?</h2> <p class="cta-sub" data-astro-cid-j7pv25f6>
Pendaftaran Santri Baru Tahun Ajaran 2026/2027 telah dibuka. Kuota terbatas untuk jenjang TMI/SMP & SMA.
</p> <div class="cta-btn-group" data-astro-cid-j7pv25f6> <a href="/psb" class="btn-cta" data-astro-cid-j7pv25f6>Alur Pendaftaran PSB</a> <a${addAttribute(`https://wa.me/${settings.phone_wa}?text=${settings.wa_template}`, "href")} target="_blank" rel="noopener noreferrer" class="btn-secondary" data-astro-cid-j7pv25f6>
Konsultasi via WhatsApp
</a> </div> </div> </div> </section> ` })}  `;
}, "/app/src/pages/index.astro", void 0);

const $$file = "/app/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
