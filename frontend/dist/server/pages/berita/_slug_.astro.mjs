import { c as createComponent, d as renderComponent, r as renderTemplate, b as createAstro, m as maybeRenderHead, a as addAttribute, u as unescapeHTML } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../../chunks/Layout_D-6v3VlR.mjs';
import { $ as $$GirihDivider } from '../../chunks/GirihDivider_ChyXTKMy.mjs';
import { i as getPostBySlug, c as getSiteSettings, a as getFileUrl } from '../../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                     */
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro();
const $$slug = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$slug;
  const { slug } = Astro2.params;
  const post = await getPostBySlug(slug);
  const settings = await getSiteSettings();
  if (!post) {
    return Astro2.redirect("/berita");
  }
  const coverUrl = post.cover ? getFileUrl("posts", post.id, post.cover) : null;
  const formattedDate = post.publish_date ? new Date(post.publish_date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "Terbaru";
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `${post.title} | ${settings.site_name}`, "description": post.content ? post.content.replace(/<[^>]*>?/gm, "").substring(0, 160) : post.title, "image": coverUrl || "/images/logo.png", "type": "article", "settings": settings, "data-astro-cid-kk6auh45": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<article class="single-post" data-astro-cid-kk6auh45> <header class="post-header" data-astro-cid-kk6auh45> <div class="container post-header-inner" data-astro-cid-kk6auh45> <a href="/berita" class="back-link" data-astro-cid-kk6auh45>
&larr; Kembali ke Daftar Berita
</a> <div class="post-meta" data-astro-cid-kk6auh45> <span class="post-cat" data-astro-cid-kk6auh45>${post.category || "Berita"}</span> <span class="post-date" data-astro-cid-kk6auh45>${formattedDate}</span> </div> <h1 class="post-title" data-astro-cid-kk6auh45>${post.title}</h1> </div> </header> ${renderComponent($$result2, "GirihDivider", $$GirihDivider, { "data-astro-cid-kk6auh45": true })} <div class="container post-container" data-astro-cid-kk6auh45> ${coverUrl && renderTemplate`<div class="post-cover-wrap" data-astro-cid-kk6auh45> <img${addAttribute(coverUrl, "src")}${addAttribute(post.title, "alt")} class="post-cover" data-astro-cid-kk6auh45> </div>`} <!-- Solid Parchment Warm Paper Container --> <div class="post-body-box" data-astro-cid-kk6auh45> <div class="post-content" data-astro-cid-kk6auh45>${unescapeHTML(post.content || "<p>Belum ada isi berita.</p>")}</div> </div> <div class="post-share" data-astro-cid-kk6auh45> <span class="share-label" data-astro-cid-kk6auh45>Bagikan Berita Ini:</span> <a${addAttribute(`https://wa.me/?text=${encodeURIComponent(post.title)}`, "href")} target="_blank" rel="noopener noreferrer" class="btn-cta share-btn" data-astro-cid-kk6auh45> <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" data-astro-cid-kk6auh45> <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984 0 1.763.459 3.483 1.332 5.001l-1.417 5.176 5.297-1.389c1.464.798 3.116 1.217 4.776 1.218h.004c5.505 0 9.988-4.479 9.989-9.984 0-2.668-1.039-5.176-2.927-7.062-1.888-1.886-4.398-2.924-7.064-2.924z" data-astro-cid-kk6auh45></path> </svg>
Bagikan ke WhatsApp
</a> </div> </div> </article> ` })} `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/berita/[slug].astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/berita/[slug].astro";
const $$url = "/berita/[slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$slug,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
