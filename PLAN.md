# Plan: landing de Sirvo

Next.js 16 (App Router, SSG) + TypeScript + Tailwind v4. Diseño con Hallmark en modo custom bajo `DESIGN.md`.

## Idea
El pedido de la Mesa 4 ("Pique macho, sin locoto") recorre la página: entra en el celular del comensal, aparece en la cocina con su alergia resaltada y termina en la app del mesero. Esa comanda es la firma visual.

## Archivos
- `DESIGN.md` sistema bloqueado (tokens, fuentes, motivos, prohibiciones).
- `app/globals.css` sello Hallmark, imports de Tailwind, `tokens.css` y `base.css`, y el CSS de la página.
- `app/tokens.css` (`@theme static`) y `app/base.css` (scaffold de Hallmark).
- `app/layout.tsx` fuentes (Fredoka 600, Inter 400/600), metadata, `lang="es-BO"`, `<Analytics />`.
- `app/page.tsx` las 12 secciones (Server Component).
- `app/opengraph-image.tsx` OG 1200×630; `app/icon.svg` + `app/favicon.ico` (variante plato con vapor); `app/robots.ts`; `app/sitemap.ts`.
- `lib/site.ts` variables de entorno, enlaces de WhatsApp/demo con `ref`, warning de build si faltan.
- `components/Icon.tsx` subset de Material Symbols Rounded como SVG inline (+ marca WhatsApp).
- `components/Mockups.tsx` menú QR (teléfono), KDS (pantalla horizontal), App Mesero (teléfono), Admin; HTML/CSS, `aria-hidden` con descripción en texto.
- `components/ScreensTabs.tsx` (client) pestañas ARIA con flechas; acordeón en móvil.
- `components/ClientEffects.tsx` (client) un listener delegado para `track()` de CTAs, IntersectionObserver de la barra móvil y cierre del menú móvil.
- `components/Steam.tsx`, `components/BowlCurve.tsx`, `components/PhotoSlot.tsx`, `components/Cta.tsx`.

## Dependencias
`next`, `react`, `react-dom`, `tailwindcss`, `@vercel/analytics`. Nada más. Lighthouse y axe se corren con `npx` como herramientas temporales.

## Orden
1. DESIGN.md, tokens, scaffold.
2. Header + hero solos; sloplint `--stage hero` y revisión del hero en contexto limpio.
3. El resto de secciones.
4. sloplint `--render`, axe, Lighthouse móvil, capturas 360/768/1440, revisión final.
5. `npm run build` limpio, servidores detenidos.
