import { c as createComponent, d as renderComponent, r as renderTemplate, m as maybeRenderHead } from '../../chunks/astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import { $ as $$AdminLayout } from '../../chunks/AdminLayout_BZmBLjbP.mjs';
/* empty css                                             */
export { renderers } from '../../renderers.mjs';

const $$GantiPassword = createComponent(async ($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "AdminLayout", $$AdminLayout, { "title": "Ganti Password | Admin Daar El-Manshur", "data-astro-cid-54zxmikm": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="admin-page-header" data-astro-cid-54zxmikm> <div data-astro-cid-54zxmikm> <h2 class="page-subtitle" data-astro-cid-54zxmikm>Keamanan Akun Admin</h2> <p class="page-desc" data-astro-cid-54zxmikm>Perbarui kata sandi akun superuser/pengelola panel admin Daar El-Manshur.</p> </div> </div> <div class="pwd-card-wrapper" data-astro-cid-54zxmikm> <div class="pwd-card" data-astro-cid-54zxmikm> <div class="pwd-card-header" data-astro-cid-54zxmikm> <div class="pwd-icon-box" data-astro-cid-54zxmikm> <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-54zxmikm> <rect x="3" y="11" width="18" height="11" rx="2" ry="2" data-astro-cid-54zxmikm></rect> <path d="M7 11V7a5 5 0 0110 0v4" data-astro-cid-54zxmikm></path> </svg> </div> <div data-astro-cid-54zxmikm> <h3 class="pwd-card-title" data-astro-cid-54zxmikm>Form Ganti Password</h3> <p class="pwd-card-sub" data-astro-cid-54zxmikm>Pastikan menggunakan kata sandi kombinasi yang kuat & aman.</p> </div> </div> <form id="changePasswordForm" class="pwd-form" data-astro-cid-54zxmikm> <div class="form-group" data-astro-cid-54zxmikm> <label for="oldPassword" data-astro-cid-54zxmikm>Password Saat Ini *</label> <div class="pwd-input-wrap" data-astro-cid-54zxmikm> <input type="password" id="oldPassword" name="oldPassword" required placeholder="Masukkan password Anda yang aktif saat ini" data-astro-cid-54zxmikm> <button type="button" class="toggle-pwd-btn" data-target="oldPassword" aria-label="Lihat Password" data-astro-cid-54zxmikm>👁️</button> </div> </div> <div class="form-group" data-astro-cid-54zxmikm> <label for="newPassword" data-astro-cid-54zxmikm>Password Baru *</label> <div class="pwd-input-wrap" data-astro-cid-54zxmikm> <input type="password" id="newPassword" name="newPassword" required minlength="8" placeholder="Minimal 8 karakter (huruf & angka)" data-astro-cid-54zxmikm> <button type="button" class="toggle-pwd-btn" data-target="newPassword" aria-label="Lihat Password" data-astro-cid-54zxmikm>👁️</button> </div> <span class="input-hint" data-astro-cid-54zxmikm>Kombinasikan huruf besar, kecil, angka & simbol untuk keamanan ekstra.</span> </div> <div class="form-group" data-astro-cid-54zxmikm> <label for="confirmPassword" data-astro-cid-54zxmikm>Konfirmasi Password Baru *</label> <div class="pwd-input-wrap" data-astro-cid-54zxmikm> <input type="password" id="confirmPassword" name="confirmPassword" required minlength="8" placeholder="Ketik ulang password baru Anda" data-astro-cid-54zxmikm> <button type="button" class="toggle-pwd-btn" data-target="confirmPassword" aria-label="Lihat Password" data-astro-cid-54zxmikm>👁️</button> </div> <span id="matchFeedback" class="match-feedback" data-astro-cid-54zxmikm></span> </div> <div class="form-actions" data-astro-cid-54zxmikm> <button type="submit" id="submitPwdBtn" class="btn-cta" data-astro-cid-54zxmikm>Simpan Password Baru</button> </div> </form> </div> </div> ` })}  `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/ganti-password.astro", void 0);

const $$file = "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/pages/admin/ganti-password.astro";
const $$url = "/admin/ganti-password";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$GantiPassword,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
