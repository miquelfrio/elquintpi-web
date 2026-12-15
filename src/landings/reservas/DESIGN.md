---
version: alpha
name: Sistema Reservas Boutique
description: Sistema visual premium para reservas de El Quintpi con calendario, packs, experiencias, extras y checkout.
colors:
  background: "#F4EDE2"
  surface: "#FFF9F0"
  surfaceAlt: "#F8EFE4"
  text: "#211A16"
  muted: "#776B61"
  border: "#D8CABC"
  accent: "#8F4A2F"
  olive: "#5D6A48"
  gold: "#C89A54"
  whatsapp: "#1F7A55"
typography:
  display:
    fontFamily: "Instrument Serif"
    fontWeight: 400
    lineHeight: 0.9
  body:
    fontFamily: "Manrope"
    fontWeight: 500
    lineHeight: 1.6
rounded:
  sm: 16px
  md: 22px
  lg: 28px
  pill: 999px
spacing:
  xs: 8px
  sm: 12px
  md: 18px
  lg: 26px
  xl: 34px
components:
  button-primary:
    backgroundColor: "#211A16"
    textColor: "#FFF8EC"
    rounded: "999px"
    padding: "0 22px"
  checkout-card:
    backgroundColor: "rgba(255,249,240,0.74)"
    rounded: "28px"
  calendar-day-selected:
    backgroundColor: "#8F4A2F"
    textColor: "#FFFFFF"
---

## Overview

Minimalismo premium inspirado en Airbnb y casa boutique: cálido, editorial, táctil y orientado a conversión para El Quintpi. El sistema prioriza claridad de disponibilidad, precio dinámico, experiencias locales y confianza antes del checkout.

## Colors

Use fondos crema con superficies translúcidas cálidas. El acento terracota marca selección, progreso y calendario; oliva comunica disponibilidad y confianza; verde WhatsApp se reserva exclusivamente para contacto rápido.

## Typography

Instrument Serif aporta carácter editorial en titulares grandes. Manrope se usa para formularios, labels, precios y navegación por su lectura rápida en UI.

## Layout

El patrón principal es un grid responsive de dos columnas: flujo de reserva amplio y resumen sticky. En tablet y móvil se apila en una sola columna, manteniendo acciones de 44px o más.

## Elevation & Depth

Superficies principales usan borde cálido, blur y sombra amplia suave. Evitar sombras duras o grises neutros fríos.

## Shapes

Cards grandes de 28px, controles de 16–22px y CTAs en píldora. El calendario usa celdas redondeadas para indicar selección sin depender solo del color.

## Components

- Topbar con marca circular, navegación a secciones y WhatsApp rápido.
- Hero editorial con métricas de disponibilidad en vivo.
- Calendario con estados: disponible, poca disponibilidad, rango, seleccionado y agotado.
- Selector de packs tipo radio card con precio visible.
- Extras con checkbox real para trufiturismo, excursiones, retiros espirituales, cena, transfer y late checkout.
- Checkout sticky con resumen, pagos futuros, badges y testimonios.

## Do's and Don'ts

Do: mostrar precios finales y disponibilidad cerca de la acción principal. Usar textos de confianza específicos. Mantener labels visibles en formularios.

Don't: usar placeholders vacíos, enlaces falsos, grises fríos o CTAs duplicados sin jerarquía.
