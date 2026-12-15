---
version: alpha
name: Retiros Higueruela Design System
description: Sistema visual premium, espiritual y rural para landing de retiros en naturaleza.
colors:
  background: "#ECE4D3"
  surface: "#FBF7EC"
  text: "#2B3024"
  muted: "#6A6E5F"
  border: "#C9BFA5"
  accent: "#446A3D"
  secondary: "#B78345"
  gold: "#D7AA58"
typography:
  display:
    fontFamily: "Cormorant Garamond, Georgia, serif"
    fontSize: 88px
    fontWeight: 500
    lineHeight: 0.9
  body:
    fontFamily: "Satoshi, Avenir Next, sans-serif"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.7
rounded:
  md: 16px
  lg: 24px
  xl: 36px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
  xl: 56px
components:
  button-primary:
    backgroundColor: "{colors.text}"
    textColor: "#FBF7EC"
    rounded: "999px"
    padding: "15px 24px"
  retreat-card:
    backgroundColor: "{colors.surface}"
    rounded: "34px"
    padding: "26px 44px"
---

## Overview

Dirección visual: lujo rural minimalista, espiritualidad moderna y bienestar emocional. La interfaz debe sentirse silenciosa, cálida y sensorial, con grandes espacios de respiración, imágenes inmersivas generadas como paisajes orgánicos y una jerarquía editorial.

## Colors

- Fondo cálido de tierra clara, nunca blanco puro.
- Superficies marfil con borde suave para transmitir calma y calidad.
- Verde musgo como acento principal para naturaleza y confianza.
- Arcilla y dorado como acentos secundarios para amanecer, gastronomía y calidez rural.

## Typography

- Display serif de alto contraste para titulares emocionales.
- Sans refinada para lectura, formularios y navegación.
- Titulares grandes, aireados y con interlineado compacto.

## Layout

- Hero editorial asimétrico con imagen dominante de amanecer.
- Secciones amplias con `clamp()` y contenedores fluidos.
- Tarjetas de retiro alternadas para evitar una cuadrícula genérica.
- Beneficios en carril horizontal adaptable en anchos reducidos.

## Elevation & Depth

Sombras largas, difusas y cálidas; bordes translúcidos; capas con grano sutil para un acabado artesanal.

## Shapes

Radios grandes en hero, formularios y tarjetas. Botones tipo píldora. Monograma circular discreto.

## Components

- Botones primarios oscuros para CTAs principales.
- Botones secundarios translúcidos con borde suave.
- Tarjetas de retiro con imagen sensorial, metadatos y chips de inclusiones.
- Timeline oscuro como momento de contraste contemplativo.
- Formulario premium con dos columnas en desktop y una columna en móvil.

## Do's and Don'ts

Do: mantener tono calmado, textos específicos y secciones con intención.
Don't: usar blanco puro, iconos emoji decorativos excesivos, tarjetas genéricas o enlaces falsos.