import { c as createComponent, m as maybeRenderHead, a as addAttribute, e as renderSlot, r as renderTemplate, b as createAstro } from './astro/server_atuWNVUh.mjs';
import 'kleur/colors';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro();
const $$JendelaJaliPanel = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$JendelaJaliPanel;
  const { class: className = "", animate = false } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<div${addAttribute(`jendela-jali ${animate ? "hero-jali-animation" : ""} ${className}`, "class")} data-astro-cid-hmajfsvm> <div class="jali-content" data-astro-cid-hmajfsvm> ${renderSlot($$result, $$slots["default"])} </div> </div> `;
}, "C:/Users/IT-Support/Documents/Project/daarelmanshur.ponpes.id/frontend/src/components/JendelaJaliPanel.astro", void 0);

export { $$JendelaJaliPanel as $ };
