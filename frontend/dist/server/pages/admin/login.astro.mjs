import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$Layout } from '../../chunks/Layout_D-6v3VlR.mjs';
import { c as getSiteSettings } from '../../chunks/pocketbase_ogOAnjw6.mjs';
/* empty css                                    */
export { renderers } from '../../renderers.mjs';

const $$Login = createComponent(async ($$result, $$props, $$slots) => {
  const settings = await getSiteSettings();
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": `Login Admin | ${settings.site_name}`, "settings": settings, "data-astro-cid-rf56lckb": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-login-wrapper" data-astro-cid-rf56lckb> <div class="login-card" data-astro-cid-rf56lckb> <div class="card-header text-center" data-astro-cid-rf56lckb> <img src="/images/logo.png" alt="Daar El-Manshur Logo" class="login-logo-img" data-astro-cid-rf56lckb> <h1 class="login-title" data-astro-cid-rf56lckb>Masuk Panel Pengelola</h1> <p class="login-desc" data-astro-cid-rf56lckb>Pondok Pesantren Modern Daar El-Manshur Depok</p> </div> <form id="loginForm" class="login-form" data-astro-cid-rf56lckb> <div class="form-group" data-astro-cid-rf56lckb> <label for="identity" data-astro-cid-rf56lckb>Email atau Username Admin</label> <input type="text" id="identity" name="identity" required placeholder="admin@daarelmanshur.ponpes.id" autocomplete="username" data-astro-cid-rf56lckb> </div> <div class="form-group" data-astro-cid-rf56lckb> <label for="password" data-astro-cid-rf56lckb>Kata Sandi (Password)</label> <input type="password" id="password" name="password" required placeholder="••••••••" autocomplete="current-password" data-astro-cid-rf56lckb> </div> <div id="errorAlert" class="error-alert" style="display: none;" data-astro-cid-rf56lckb></div> <button type="submit" id="submitBtn" class="btn-cta btn-login" data-astro-cid-rf56lckb>
Masuk ke Dashboard
</button> </form> <div class="card-footer" data-astro-cid-rf56lckb> <a href="/" class="back-link" data-astro-cid-rf56lckb>&larr; Kembali ke Website Utama</a> </div> </div> </div> ` })}  `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/login.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/login.astro";
const $$url = "/admin/login";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Login,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
