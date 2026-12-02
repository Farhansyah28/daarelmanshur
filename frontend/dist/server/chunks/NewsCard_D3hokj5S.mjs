import { c as createComponent, m as maybeRenderHead, a as addAttribute, r as renderTemplate, b as createAstro } from './astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import 'clsx';
import { a as getFileUrl } from './pocketbase_ogOAnjw6.mjs';
/* empty css                         */

const $$Astro = createAstro();
const $$NewsCard = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$NewsCard;
  const { post } = Astro2.props;
  const coverUrl = post.cover ? getFileUrl("posts", post.id, post.cover) : null;
  const formattedDate = post.publish_date ? new Date(post.publish_date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" }) : "Terbaru";
  return renderTemplate`${maybeRenderHead()}<article class="news-card" data-astro-cid-ibl2wg7k> ${coverUrl && renderTemplate`<div class="card-image-wrap" data-astro-cid-ibl2wg7k> <img${addAttribute(coverUrl, "src")}${addAttribute(post.title, "alt")} loading="lazy" class="card-img" data-astro-cid-ibl2wg7k> </div>`} <div class="card-body" data-astro-cid-ibl2wg7k> <div class="card-meta" data-astro-cid-ibl2wg7k> <span class="card-category" data-astro-cid-ibl2wg7k>${post.category || "Berita"}</span> <span class="card-date" data-astro-cid-ibl2wg7k>${formattedDate}</span> </div> <h3 class="card-title" data-astro-cid-ibl2wg7k> <a${addAttribute(`/berita/${post.slug}`, "href")} data-astro-cid-ibl2wg7k>${post.title}</a> </h3> <p class="card-excerpt" data-astro-cid-ibl2wg7k> ${post.content ? post.content.replace(/<[^>]*>?/gm, "").substring(0, 140) + "..." : ""} </p> <a${addAttribute(`/berita/${post.slug}`, "href")} class="card-link" data-astro-cid-ibl2wg7k>
Baca Selengkapnya
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-ibl2wg7k> <line x1="5" y1="12" x2="19" y2="12" data-astro-cid-ibl2wg7k></line> <polyline points="12 5 19 12 12 19" data-astro-cid-ibl2wg7k></polyline> </svg> </a> </div> </article> `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/components/NewsCard.astro", void 0);

export { $$NewsCard as $ };
