# Design: Sirvo

El sistema bloqueado. Toda corrida de Hallmark lo lee primero y las páginas lo comparten. Se cambia a propósito; este archivo es la regla.

## System
- Genre: playful (marca cálida y redondeada para dueños de restaurantes, no técnicos)
- Shape of the first page: landing de producto guiada por un pedido (la Mesa 4) que la recorre
- Theme: custom (vibe: "cocina boliviana cálida, en vivo, sin tecnicismos")
- Axes: light/rounded-sans/warm · posture: Restrained, con bandas ciruela de contraste

## Tokens
`app/tokens.css` (bloque `@theme static` de Tailwind v4) es la fuente de verdad. Los valores de marca son fijos:

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | #FDF6EB | fondo crema |
| `--color-surface` | #FFFFFF | pantallas de los mockups, tarjeta de precios |
| `--color-surface-2` | #F6ECDF | tarjetas sobre crema |
| `--color-ink` | #480E32 | texto principal (ciruela) y bandas de contraste |
| `--color-ink-muted` | #6E5A64 | texto secundario |
| `--color-cta` | #B5461B | botones primarios con texto blanco (5.45:1) |
| `--color-accent` | #E2832A | solo decoración, badges y texto grande sobre ciruela |
| `--color-logo-orange` | #D45023 | solo gráficos. Nunca texto blanco encima (4.2:1) |
| `--color-ok` | #1E7A3C | estado "listo / en vivo", siempre con ícono y texto |

Los nombres de rol de Hallmark (`--color-paper`, `--color-muted`, `--color-focus`…) son alias de estos valores.

- Fuentes: **Fredoka 600** (`--font-display`) para títulos y precios; **Inter 400/600** (`--font-body`) para texto. Solo esos archivos, vía `next/font/google`.
- Tamaños en escritorio: display 72px, H1 52px, H2 38px, body 18px; en móvil escalan con `clamp()`.
- Radios: 20px tarjetas (`--radius-card`), 24px mockups (`--radius-mock`), botones en píldora (`--radius-pill`).
- Íconos: Material Symbols Rounded como SVG inline (subset en `components/Icon.tsx`); la marca de WhatsApp es la única excepción (Simple Icons).

## Logo
Vector en `components/Logo.tsx` con los trazos del SVG oficial (no se redibuja ni se recolorea): `layout="stack"` es el logo completo apilado; `layout="row"` (barras, OG) es la variante plato-con-vapor junto al wordmark. Favicon: `app/icon.svg` (variante) y `app/favicon.ico`. Sobre ciruela va encima de una placa crema redondeada.

## Motivos
- La curva del bol como divisor suave entre secciones (`components/BowlCurve.tsx`).
- Los tres hilos de vapor como marcador de "caliente / en vivo" (`components/Steam.tsx`).
- Detrás del hero, solo un brillo radial naranja suave (≈8 %).
- Secciones de contraste en ciruela con texto crema.

## Controls
- Primario: relleno `--color-cta`, texto blanco, píldora, 48px de alto.
- Secundario: contorno de 1px en tinta, mismo radio y alto. Sobre ciruela: contorno crema.

## Motion
- Carácter: calmo. El vapor sube en un ciclo de 3s; la tarjeta de la Mesa 4 entra al KDS una vez. Solo `transform` y `opacity`. Todo se apaga con `prefers-reduced-motion`.

## Prohibido
Degradados morado-azul, blobs 3D, stock de gente con laptops, fotos generadas o de catálogo, testimonios, logos de clientes, estrellas, cifras o porcentajes inventados, eyebrows y etiquetas en mayúsculas espaciadas, una palabra de color dentro de un título, formulario de email al final.

## Exports
`app/tokens.css` en este proyecto (Tailwind v4 `@theme static`).
