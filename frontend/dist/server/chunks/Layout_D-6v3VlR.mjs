import { c as createComponent, m as maybeRenderHead, a as addAttribute, r as renderTemplate, b as createAstro, d as renderComponent, e as renderSlot, f as renderHead, u as unescapeHTML } from './astro/server_atuWNVUh.mjs';
import 'kleur/colors';
/* empty css                         */
import 'clsx';
/* empty css                         */

const $$Astro$3 = createAstro();
const $$Navbar = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$Navbar;
  const { activePath = "/" } = Astro2.props;
  const navItems = [
    { href: "/", label: "Beranda" },
    { href: "/profil", label: "Profil" },
    { href: "/program", label: "Program" },
    { href: "/berita", label: "Berita" },
    { href: "/psb", label: "PSB" },
    { href: "/galeri", label: "Galeri" },
    { href: "/unduhan", label: "Unduhan" },
    { href: "/kontak", label: "Kontak" }
  ];
  return renderTemplate`${maybeRenderHead()}<header class="site-header" data-astro-cid-5blmo7yk> <div class="container header-inner" data-astro-cid-5blmo7yk> <a href="/" class="brand-logo" data-astro-cid-5blmo7yk> <img src="/images/logo.png" alt="Daar El-Manshur Logo" class="brand-logo-img" data-astro-cid-5blmo7yk> <div class="brand-text" data-astro-cid-5blmo7yk> <span class="brand-name" data-astro-cid-5blmo7yk>Daar El-Manshur</span> <span class="brand-sub" data-astro-cid-5blmo7yk>Pondok Pesantren Modern Depok</span> </div> </a> <!-- Mobile Hamburger Toggle --> <button id="mobileMenuBtn" class="mobile-toggle" aria-label="Buka Menu" aria-expanded="false" aria-controls="siteNav" data-astro-cid-5blmo7yk> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-5blmo7yk> <line x1="3" y1="6" x2="21" y2="6" data-astro-cid-5blmo7yk></line> <line x1="3" y1="12" x2="21" y2="12" data-astro-cid-5blmo7yk></line> <line x1="3" y1="18" x2="21" y2="18" data-astro-cid-5blmo7yk></line> </svg> </button> <!-- Navigation Bar --> <nav id="siteNav" class="nav-menu" data-astro-cid-5blmo7yk> <ul class="nav-list" data-astro-cid-5blmo7yk> ${navItems.map((item) => {
    const isActive = activePath === item.href || item.href !== "/" && activePath.startsWith(item.href);
    return renderTemplate`<li class="nav-item" data-astro-cid-5blmo7yk> <a${addAttribute(item.href, "href")}${addAttribute(`nav-link ${isActive ? "active" : ""}`, "class")} data-astro-cid-5blmo7yk> ${item.label} </a> </li>`;
  })} </ul> <a href="/psb" class="btn-cta nav-cta" data-astro-cid-5blmo7yk>Pendaftaran PSB</a> </nav> </div> </header>  `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/components/Navbar.astro", void 0);

const $$Astro$2 = createAstro();
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$Footer;
  const { settings } = Astro2.props;
  const siteName = settings?.site_name || "Pondok Pesantren Modern Daar El-Manshur";
  const address = settings?.address || "Jl. Raya Sawangan No. 45, Depok, Jawa Barat";
  const instagram = settings?.instagram_handle || "daarelmanshur";
  return renderTemplate`${maybeRenderHead()}<footer class="site-footer" data-astro-cid-sz7xmlte> <div class="container" data-astro-cid-sz7xmlte> <div class="footer-bismillah font-arabic" data-astro-cid-sz7xmlte>
بسم الله الرحمن الرحيم
</div> <div class="footer-grid" data-astro-cid-sz7xmlte> <div class="footer-col brand-col" data-astro-cid-sz7xmlte> <div class="footer-brand-wrap" data-astro-cid-sz7xmlte> <img src="/images/logo.png" alt="Daar El-Manshur Logo" class="footer-logo-img" data-astro-cid-sz7xmlte> <h3 class="footer-brand" data-astro-cid-sz7xmlte>${siteName}</h3> </div> <p class="footer-desc" data-astro-cid-sz7xmlte>
Mendidik santri generasi Rabbani yang beraqidah lurus, berakhlaq mulia, berbadan sehat, serta cakap dalam berbahasa Arab & Inggris.
</p> <div class="footer-ig" data-astro-cid-sz7xmlte> <a${addAttribute(`https://instagram.com/${instagram}`, "href")} target="_blank" rel="noopener noreferrer" class="ig-link" data-astro-cid-sz7xmlte> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-sz7xmlte> <rect x="2" y="2" width="20" height="20" rx="5" ry="5" data-astro-cid-sz7xmlte></rect> <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" data-astro-cid-sz7xmlte></path> <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" data-astro-cid-sz7xmlte></line> </svg>
@${instagram} </a> </div> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 class="col-title" data-astro-cid-sz7xmlte>Navigasi Utama</h4> <ul class="footer-links" data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte><a href="/profil" data-astro-cid-sz7xmlte>Profil Pesantren</a></li> <li data-astro-cid-sz7xmlte><a href="/program" data-astro-cid-sz7xmlte>Program Pendidikan</a></li> <li data-astro-cid-sz7xmlte><a href="/berita" data-astro-cid-sz7xmlte>Berita & Kegiatan</a></li> <li data-astro-cid-sz7xmlte><a href="/psb" data-astro-cid-sz7xmlte>Informasi PSB</a></li> </ul> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 class="col-title" data-astro-cid-sz7xmlte>Informasi & Galeri</h4> <ul class="footer-links" data-astro-cid-sz7xmlte> <li data-astro-cid-sz7xmlte><a href="/galeri" data-astro-cid-sz7xmlte>Galeri Foto</a></li> <li data-astro-cid-sz7xmlte><a href="/unduhan" data-astro-cid-sz7xmlte>Unduh Brosur PDF</a></li> <li data-astro-cid-sz7xmlte><a href="/kontak" data-astro-cid-sz7xmlte>Alamat & Lokasi</a></li> </ul> </div> <div class="footer-col" data-astro-cid-sz7xmlte> <h4 class="col-title" data-astro-cid-sz7xmlte>Kontak & Lokasi</h4> <p class="footer-address" data-astro-cid-sz7xmlte>${address}</p> <p class="footer-contact" data-astro-cid-sz7xmlte>Depok, Jawa Barat - Indonesia</p> <a href="/kontak" class="btn-secondary footer-map-btn" data-astro-cid-sz7xmlte>
Lihat Peta Google Maps
</a> </div> </div> <div class="footer-bottom" data-astro-cid-sz7xmlte> <p data-astro-cid-sz7xmlte>&copy; ${(/* @__PURE__ */ new Date()).getFullYear()} ${siteName}. All rights reserved.</p> </div> </div> </footer> `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/components/Footer.astro", void 0);

const $$Astro$1 = createAstro();
const $$FloatingWhatsApp = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$FloatingWhatsApp;
  const { phone = "6281234567890", template = "Assalamu'alaikum, saya ingin bertanya informasi pendaftaran santri baru (PSB)." } = Astro2.props;
  const waUrl = `https://wa.me/${phone}?text=${encodeURIComponent(template)}`;
  return renderTemplate`${maybeRenderHead()}<a${addAttribute(waUrl, "href")} target="_blank" rel="noopener noreferrer" class="floating-wa" aria-label="Chat WhatsApp Panitia PSB" data-astro-cid-ce2tfxup> <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" data-astro-cid-ce2tfxup> <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" data-astro-cid-ce2tfxup></path> </svg> <span class="wa-text" data-astro-cid-ce2tfxup>Chat WhatsApp PSB</span> </a> `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/components/FloatingWhatsApp.astro", void 0);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title = "Pondok Pesantren Modern Daar El-Manshur Depok",
    description = "Website resmi Pondok Pesantren Modern Daar El-Manshur Depok. Mendidik santri generasi Rabbani dengan kurikulum TMI terpadu, Tahfidz Al-Qur'an, dan Bahasa Arab-Inggris.",
    image = "/images/logo.png",
    type = "website",
    settings = {}
  } = Astro2.props;
  const currentPath = Astro2.url.pathname;
  const siteUrl = Astro2.url.origin;
  const canonicalURL = new URL(currentPath, siteUrl).href;
  const ogImageURL = new URL(image, siteUrl).href;
  const schoolSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "name": settings?.site_name || "Pondok Pesantren Modern Daar El-Manshur Depok",
    "url": siteUrl,
    "logo": new URL("/images/logo.png", siteUrl).href,
    "description": description,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": settings?.address || "Jl. Raya Sawangan No. 45",
      "addressLocality": "Depok",
      "addressRegion": "Jawa Barat",
      "addressCountry": "ID"
    },
    "telephone": `+${settings?.phone_wa || "6281234567890"}`,
    "sameAs": [
      `https://instagram.com/${settings?.instagram_handle || "daarelmanshur"}`
    ]
  };
  return renderTemplate(_a || (_a = __template(['<html lang="id"> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><!-- Primary Meta Tags --><title>', '</title><meta name="title"', '><meta name="description"', '><meta name="keywords" content="Pesantren Depok, Daar El-Manshur, Ponpes Daar El-Manshur, TMI Gontor, Tahfidz Depok, Pesantren Modern Depok, PSB Pesantren Depok"><meta name="robots" content="index, follow"><meta name="theme-color" content="#0E7A3C"><link rel="canonical"', '><link rel="icon" type="image/png" href="/images/logo.png"><!-- Open Graph / Facebook / WhatsApp Share Preview --><meta property="og:type"', '><meta property="og:url"', '><meta property="og:title"', '><meta property="og:description"', '><meta property="og:image"', '><meta property="og:site_name" content="Daar El-Manshur Depok"><meta property="og:locale" content="id_ID"><!-- Twitter Card --><meta property="twitter:card" content="summary_large_image"><meta property="twitter:url"', '><meta property="twitter:title"', '><meta property="twitter:description"', '><meta property="twitter:image"', '><!-- JSON-LD Schema Markup (Google Knowledge Graph) --><script type="application/ld+json">', '<\/script><!-- Preconnect Google Fonts for High Performance Typography --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..800&family=Inter:wght@300;400;500;600;700&family=Reem+Kufi:wght@400;600;700&display=swap" rel="stylesheet">', "</head> <body> <!-- Global Site Navbar --> ", " <!-- Main Content Wrapper --> <main> ", " </main> <!-- Global Site Footer --> ", " <!-- Global Floating WhatsApp Widget --> ", " </body></html>"])), title, addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(canonicalURL, "href"), addAttribute(type, "content"), addAttribute(canonicalURL, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(ogImageURL, "content"), addAttribute(canonicalURL, "content"), addAttribute(title, "content"), addAttribute(description, "content"), addAttribute(ogImageURL, "content"), unescapeHTML(JSON.stringify(schoolSchema)), renderHead(), renderComponent($$result, "Navbar", $$Navbar, { "activePath": currentPath }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, { "settings": settings }), renderComponent($$result, "FloatingWhatsApp", $$FloatingWhatsApp, { "phone": settings?.phone_wa || "6281234567890", "template": settings?.wa_template || "Assalamu'alaikum, saya ingin bertanya informasi pendaftaran santri baru (PSB)." }));
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/layouts/Layout.astro", void 0);

export { $$Layout as $ };
