import { c as createComponent, r as renderTemplate, e as renderSlot, a as addAttribute, f as renderHead, b as createAstro } from './astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */
/* empty css                         */

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro();
const $$AdminLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$AdminLayout;
  const { title = "Admin Dashboard | Daar El-Manshur" } = Astro2.props;
  const currentPath = Astro2.url.pathname;
  const adminNav = [
    { href: "/admin", label: "Overview", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    { href: "/admin/berita", label: "Berita & Kegiatan", icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" },
    { href: "/admin/program", label: "Program Pendidikan", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
    { href: "/admin/galeri", label: "Galeri Foto", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" },
    { href: "/admin/unduhan", label: "Brosur & PDF", icon: "M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 19l3 3m0 0l3-3m-3 3V10" },
    { href: "/admin/pengurus", label: "Struktur Pengurus", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" },
    { href: "/admin/testimoni", label: "Testimoni Wali & Alumni", icon: "M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" },
    { href: "/admin/ganti-password", label: "Ganti Password", icon: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" },
    { href: "/admin/pengaturan", label: "Pengaturan Web", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }
  ];
  return renderTemplate(_a || (_a = __template(['<html lang="id" data-astro-cid-2kanml4j> <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>', `</title><link rel="icon" type="image/png" href="/images/logo.png"><!-- Immediate Inline Auth Protection Guard --><script>
    (function() {
      try {
        const raw = localStorage.getItem('pocketbase_auth');
        const parsed = raw ? JSON.parse(raw) : null;
        if ((!parsed || !parsed.token) && !window.location.pathname.includes('/admin/login')) {
          window.location.href = '/admin/login';
        }
      } catch (e) {
        if (!window.location.pathname.includes('/admin/login')) {
          window.location.href = '/admin/login';
        }
      }
    })();
  <\/script>`, '</head> <body class="admin-body" data-astro-cid-2kanml4j> <div class="admin-wrapper" data-astro-cid-2kanml4j> <!-- Sidebar Admin Solid Institution Green --> <aside class="admin-sidebar" id="adminSidebar" data-astro-cid-2kanml4j> <div class="sidebar-header" data-astro-cid-2kanml4j> <img src="/images/logo.png" alt="Daar El-Manshur Logo" class="brand-logo-img" data-astro-cid-2kanml4j> <div data-astro-cid-2kanml4j> <h2 class="brand-title" data-astro-cid-2kanml4j>Daar El-Manshur</h2> <span class="brand-badge" data-astro-cid-2kanml4j>Panel Pengelola</span> </div> </div> <nav class="sidebar-nav" data-astro-cid-2kanml4j> <ul data-astro-cid-2kanml4j> ', ` </ul> </nav> <div class="sidebar-footer" data-astro-cid-2kanml4j> <a href="/" target="_blank" class="btn-view-site" data-astro-cid-2kanml4j> <span data-astro-cid-2kanml4j>Lihat Website Publik</span> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-2kanml4j> <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" data-astro-cid-2kanml4j></path> </svg> </a> <button id="logoutBtn" class="btn-logout" onclick="localStorage.removeItem('pocketbase_auth'); localStorage.clear(); sessionStorage.clear(); document.cookie='pb_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT'; window.location.href='/admin/login';" data-astro-cid-2kanml4j>
Keluar (Logout)
</button> </div> </aside> <!-- Main Admin Content --> <div class="admin-main" data-astro-cid-2kanml4j> <header class="admin-topbar" data-astro-cid-2kanml4j> <div class="topbar-left" data-astro-cid-2kanml4j> <button id="sidebarToggle" class="sidebar-toggle" aria-label="Toggle Sidebar" data-astro-cid-2kanml4j> <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-2kanml4j> <line x1="3" y1="12" x2="21" y2="12" data-astro-cid-2kanml4j></line> <line x1="3" y1="6" x2="21" y2="6" data-astro-cid-2kanml4j></line> <line x1="3" y1="18" x2="21" y2="18" data-astro-cid-2kanml4j></line> </svg> </button> <h1 class="topbar-title" data-astro-cid-2kanml4j>`, '</h1> </div> <div class="topbar-right" data-astro-cid-2kanml4j> <div class="system-status" data-astro-cid-2kanml4j> <span class="pulse-dot" data-astro-cid-2kanml4j></span> <span data-astro-cid-2kanml4j>API Connected</span> </div> <div class="topbar-user" data-astro-cid-2kanml4j> <span class="user-role font-arabic" data-astro-cid-2kanml4j>\u0625\u062F\u0627\u0631\u0629</span> <span class="user-label" id="userDisplay" data-astro-cid-2kanml4j>Pengelola Pesantren</span> </div> </div> </header> <main class="admin-content" data-astro-cid-2kanml4j> ', ' </main> </div> </div> <!-- Toast Notification System --> <div id="toastContainer" class="toast-container" data-astro-cid-2kanml4j></div>  </body> </html> '])), title, renderHead(), adminNav.map((item) => {
    const isActive = currentPath === item.href || item.href !== "/admin" && currentPath.startsWith(item.href);
    return renderTemplate`<li data-astro-cid-2kanml4j> <a${addAttribute(item.href, "href")}${addAttribute(`sidebar-link ${isActive ? "active" : ""}`, "class")} data-astro-cid-2kanml4j> <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" data-astro-cid-2kanml4j> <path${addAttribute(item.icon, "d")} data-astro-cid-2kanml4j></path> </svg> <span data-astro-cid-2kanml4j>${item.label}</span> </a> </li>`;
  }), title, renderSlot($$result, $$slots["default"]));
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/layouts/AdminLayout.astro", void 0);

export { $$AdminLayout as $ };
