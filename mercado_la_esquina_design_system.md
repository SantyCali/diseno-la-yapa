---
name: "La Yapa"
description: "Sistema de diseño mobile-first para un mercado de barrio argentino moderno, fresco y cercano."
---

## Overview

**La Yapa** es una web app (PWA) de compras para un comercio de barrio en Argentina con cuatro rubros: Verdulería, Fiambrería, Almacén e Higiene/Limpieza. La estética combina la calidez y cercanía de un mercado de confianza con la agilidad visual de las apps de pedidos modernas (estilo supermercado online y plataformas B2B como BEES): tarjetas de producto limpias con foto protagonista, precio bien visible, unidad de venta clara y botón rápido de agregado (`+`).

La dirección visual apuesta por **Modernismo Cálido y Funcional**: fondo claro luminoso, mucho aire entre secciones, bordes redondeados generosos y jerarquía tipográfica sans-serif de alta legibilidad para compras rápidas desde el celular.

## Colors

La paleta sale del frente del local: el **gris carbón** del cartel como color principal, el **rojo** de la franja del cartel para ofertas, promos y llamados de atención comercial, y el **verde** de las paredes de adentro como color de apoyo. Todo sobre superficies claras y neutras que dejan brillar las fotos reales de los productos.

- **Primary:** Gris carbón (`#2B2E34`) para acciones principales, navegación activa y marca (igual que el cartel "La Yapa · Tu Parada Diaria").
- **Secondary:** Rojo (`#C62828` / `#D32F2F`) reservado para etiquetas de oferta, promos de la semana, contadores de atención y la franja roja arriba de cada pantalla. El token se sigue llamando `promo-orange` para no tocar el código, pero ahora es rojo.
- **Tertiary:** Verde (`#2E7D32`) como acento fresco (verdulería, mateada, confirmaciones).
- **Surfaces:** Blanco puro (`#FFFFFF`) para tarjetas de producto sobre fondo gris muy suave (`#F7F7F8`) para separar planos sin recurrir a bordes pesados.

```yaml
colors:
  promo-orange: "#D32F2F"
  promo-tint: "#FDECEC"
  fresh-tint: "#EEF0F2"
  success: "#167943"
  on-success: "#FFFFFF"
  light:
    primary: "#2B2E34"
    on-primary: "#FFFFFF"
    primary-container: "#45494F"
    on-primary-container: "#FFFFFF"
    secondary: "#C62828"
    on-secondary: "#FFFFFF"
    secondary-container: "#FFDAD6"
    on-secondary-container: "#5C0A0F"
    tertiary: "#2E7D32"
    on-tertiary: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F7F7F8"
    on-background: "#1B1C1F"
    surface: "#F7F7F8"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F1F2F4"
    surface-container: "#EBECEF"
    surface-container-high: "#E5E7EA"
    surface-container-highest: "#DFE1E5"
    on-surface: "#1B1C1F"
    surface-variant: "#E2E4E8"
    on-surface-variant: "#45484E"
    outline: "#73777F"
    outline-variant: "#C4C7CD"
  dark:
    primary: "#E3E5E8"
    on-primary: "#2B2E34"
    primary-container: "#45494F"
    on-primary-container: "#FFFFFF"
    secondary: "#FFB4AB"
    on-secondary: "#690005"
    secondary-container: "#9C1C1C"
    on-secondary-container: "#FFDAD6"
    tertiary: "#8FD694"
    on-tertiary: "#00390F"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#121316"
    on-background: "#E3E3E6"
    surface: "#121316"
    surface-container-lowest: "#0D0E10"
    surface-container-low: "#1B1C1F"
    surface-container: "#1F2023"
    surface-container-high: "#292A2D"
    surface-container-highest: "#343538"
    on-surface: "#E3E3E6"
    surface-variant: "#45484E"
    on-surface-variant: "#C4C7CD"
    outline: "#8E9199"
    outline-variant: "#45484E"
```

## Typography

Tipografía 100% sans-serif de alta legibilidad en pantallas móviles. **Mulish** aporta calidez y presencia amigable en títulos, precios destacados y nombres de secciones; **Instrument Sans** garantiza lectura nítida en nombres de productos, descripciones, unidades de peso (`kg`, `100g`, `un.`) y controles. **Source Code Pro** se utiliza en códigos de pedido y horarios. Los importes monetarios en pesos argentinos (`$`) siempre aplican `tabular-nums`.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 42px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Mulish"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  title-sm:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
```

## Layout & Spacing

Diseño mobile-first pensado para uso con una mano en viewport de `390px`, con márgenes laterales constantes de `16px` (`page-margin`) y grilla fluida de 2 columnas para catálogos de productos y accesos a rubros. La barra inferior fija (`Bottom Nav`) mantiene 5 destinos permanentes (`Inicio`, `Categorías`, `Carrito`, `Mis pedidos`, `Perfil`) y deja espacio inferior seguro en todas las pantallas del shell. Escala estricta de `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 24px
  page-margin: 16px
```

## Elevation & Depth

Jerarquía basada en **capas tonales y sombras ambientales muy sutiles**. Las tarjetas de producto usan superficie blanca pura (`surface-container-lowest`) sobre fondo `surface` (`#F8FAF7`) con un borde fino de bajo contraste (`outline-variant` al 40%) o sombra suave difusa. La barra inferior y los botones flotantes de checkout se elevan limpiamente sin recurrir a `backdrop-blur` excesivo ni sombras pesadas.

## Shapes

Lenguaje orgánico y amigable de comercio moderno: tarjetas de producto y banners con esquinas redondeadas amplias (`16px` / `20px`), botones de acción e inputs con `12px` y chips de filtro, badges de descuento y botones `+` en cápsula completa (`9999px`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Transiciones ágiles y táctiles pensadas para responder al toque en celular: al presionar `+` para sumar un producto al carrito o cambiar chips de categoría, la respuesta visual es inmediata (`120ms`). Los cambios de estado en tarjetas y selectores de cantidad usan curvas `ease-out` sin animar propiedades de layout.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono de voz:** Español rioplatense cercano, claro y práctico ("Elegí cómo recibir tu compra", "Sumá al carrito", "¿Querés alguna aclaración? Ej: el jamón bien finito"). Sin tecnicismos ni frases corporativas frías.
- **Mayúsculas:** Oración estándar (*sentence case*) en títulos, botones y chips.
- **Unidades y precios:** Precios en pesos argentinos con signo `$` y separador de miles con punto (ej. `$ 2.450`, `$ 1.890 / kg`, `$ 1.650 / 100g`).
- **Acciones:** Verbos directos orientados al resultado ("Agregar al carrito", "Continuar al pago", "Confirmar pedido", "Repetir pedido").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
