import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead, a as addAttribute } from '../chunks/astro/server_C-mi5PhS.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../chunks/Layout_DnF-TSDR.mjs';
import { $ as $$GirihDivider } from '../chunks/GirihDivider_Bb33gh4L.mjs';
import { c as getSiteSettings } from '../chunks/pocketbase_BmP8ogDl.mjs';
/* empty css                                  */
export { renderers } from '../renderers.mjs';

const $$Kontak = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Kontak & Lokasi | ${settings.site_name}`, "settings": settings, "data-astro-cid-araztyaa": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="page-header" data-astro-cid-araztyaa> <div class="container" data-astro-cid-araztyaa> <span class="header-tag" data-astro-cid-araztyaa>Sekretariat Pesantren</span> <h1 class="page-title" data-astro-cid-araztyaa>Hubungi <em data-astro-cid-araztyaa>Panitia</em> & Pengurus</h1> <p class="page-desc" data-astro-cid-araztyaa>Silakan berkunjung atau hubungi layanan sekretariat & panitia PSB Pondok Pesantren Modern Daar El-Manshur Depok.</p> </div> </section> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-araztyaa": true })} <section class="section-contact" data-astro-cid-araztyaa> <div class="container" data-astro-cid-araztyaa> <div class="asymmetric-grid" data-astro-cid-araztyaa> <!-- 5 Cols: Information Panel --> <div class="contact-info-panel font-body" data-astro-cid-araztyaa> <h2 class="panel-heading font-display" data-astro-cid-araztyaa>Informasi Kontak</h2> <div class="info-item" data-astro-cid-araztyaa> <div class="item-icon-box" data-astro-cid-araztyaa> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-araztyaa> <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" data-astro-cid-araztyaa></path> <circle cx="12" cy="10" r="3" data-astro-cid-araztyaa></circle> </svg> </div> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Alamat Pesantren</h3> <p class="item-val" data-astro-cid-araztyaa>${settings.address}</p> </div> </div> <div class="info-item" data-astro-cid-araztyaa> <div class="item-icon-box" data-astro-cid-araztyaa> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-araztyaa> <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" data-astro-cid-araztyaa></path> </svg> </div> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Layanan WhatsApp PSB</h3> <p class="item-val" data-astro-cid-araztyaa>+${settings.phone_wa}</p> <a${addAttribute(`https://wa.me/${settings.phone_wa}?text=${settings.wa_template}`, "href")} target="_blank" rel="noopener noreferrer" class="btn-cta btn-sm mt-1" data-astro-cid-araztyaa>
Chat WA Panitia PSB
</a> </div> </div> <div class="info-item" data-astro-cid-araztyaa> <div class="item-icon-box" data-astro-cid-araztyaa> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-astro-cid-araztyaa> <rect x="2" y="2" width="20" height="20" rx="5" ry="5" data-astro-cid-araztyaa></rect> <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" data-astro-cid-araztyaa></path> <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" data-astro-cid-araztyaa></line> </svg> </div> <div data-astro-cid-araztyaa> <h3 class="item-label" data-astro-cid-araztyaa>Instagram Resmi</h3> <p class="item-val" data-astro-cid-araztyaa>@${settings.instagram_handle}</p> </div> </div> </div> <!-- 7 Cols: Google Maps Iframe Frame --> <div class="contact-map-frame" data-astro-cid-araztyaa> <h3 class="map-title font-display" data-astro-cid-araztyaa>Lokasi Peta Pesantren</h3> <div class="map-container" data-astro-cid-araztyaa> <iframe${addAttribute(settings.gmaps_embed_url || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.234!2d106.7337!3d-6.3738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69efd18721c563%3A0xb30cf406a72e8111!2sPondok%20Pesantren%20Modern%20Daar%20El-Manshur!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid", "src")} width="100%" height="380" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"${addAttribute(`Google Maps Lokasi ${settings.site_name}`, "title")} data-astro-cid-araztyaa></iframe> </div> </div> </div> </div> </section> ` })} `;
}, "/app/src/pages/kontak.astro", void 0);

const $$file = "/app/src/pages/kontak.astro";
const $$url = "/kontak";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Kontak,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
