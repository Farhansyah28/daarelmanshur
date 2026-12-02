import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_ChyXTKMy.mjs';
import { c as getSiteSettings } from '../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Kontak = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Kontak & Lokasi | ${settings.site_name}`, "settings": settings, "data-astro-cid-araztyaa": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-araztyaa> <div class="container" data-astro-cid-araztyaa> <span class="header-tag" data-astro-cid-araztyaa>Sekretariat Pesantren</span> <h1 class="page-title" data-astro-cid-araztyaa>Hubungi <em data-astro-cid-araztyaa>Panitia</em> & Pengurus</h1> <p class="page-desc" data-astro-cid-araztyaa>Silakan berkunjung atau hubungi layanan sekretariat & panitia PSB Pondok Pesantren Modern Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-araztyaa": true })} <section class="section-contact" data-astro-cid-araztyaa> <div class="container" data-astro-cid-araztyaa> <div class="asymmetric-grid" data-astro-cid-araztyaa> <!-- 5 Cols: Information Panel --> <div class="contact-info-panel font-body" data-astro-cid-araztyaa> <h2 class="panel-heading font-display" data-astro-cid-araztyaa>Informasi Kontak</h2> <div class="info-item" data-astro-cid-araztyaa> <span class="item-icon" data-astro-cid-araztyaa>📍</span> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Alamat Pesantren</h3> <p class="item-val" data-astro-cid-araztyaa>${settings.address}</p> </div> </div> <div class="info-item" data-astro-cid-araztyaa> <span class="item-icon" data-astro-cid-araztyaa>💬</span> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Layanan WhatsApp PSB</h3> <p class="item-val" data-astro-cid-araztyaa>+${settings.phone_wa}</p> <a${addAttribute(`https://wa.me/${settings.phone_wa}?text=${settings.wa_template}`, "href")} target="_blank" rel="noopener noreferrer" class="btn-cta btn-sm mt-1" data-astro-cid-araztyaa>
Chat WA Panitia PSB
</a> </div> </div> <div class="info-item" data-astro-cid-araztyaa> <span class="item-icon" data-astro-cid-araztyaa>📸</span> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Instagram Resmi</h3> <p class="item-val" data-astro-cid-araztyaa>@${settings.instagram_handle}</p> </div> </div> </div> <!-- 7 Cols: Google Maps Iframe Frame --> <div class="contact-map-frame" data-astro-cid-araztyaa> <h3 class="map-title font-display" data-astro-cid-araztyaa>Lokasi Peta Pesantren</h3> <div class="map-container" data-astro-cid-araztyaa> <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.123456789!2d106.78!3d-6.39!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjMnMjQuMCJTIDEwNsKwNDYnNDggMCJF!5e0!3m2!1sid!2sid!4v1234567890" width="100%" height="380" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Google Maps Lokasi Pesantren Daar El-Manshur Depok" data-astro-cid-araztyaa></iframe> </div> </div> </div> </div> </section> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/kontak.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/kontak.astro";
const $$url = "/kontak";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Kontak,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
