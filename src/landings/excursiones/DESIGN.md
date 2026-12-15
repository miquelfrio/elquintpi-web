---
version: alpha
name: Excursiones Higueruela Design System
description: Sistema visual turístico para experiencias, rutas y reservas cerca de Higueruela.
colors:
  background: "#F7EFE2"
  surface: "#FFF9EE"
  text: "#2B231C"
  muted: "#716455"
  border: "#DECDB6"
  accent: "#B95827"
  olive: "#59633D"
  wine: "#73332F"
typography:
  display:
    fontFamily: Georgia
    fontSize: 72px
    fontWeight: 700
    lineHeight: 1.02
  body:
    fontFamily: Trebuchet MS
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
rounded:
  sm: 14px
  md: 22px
  lg: 34px
spacing:
  sm: 10px
  md: 18px
  lg: 34px
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "#FFFFFF"
    rounded: "999px"
    padding: "15px 20px"
  excursion-card:
    backgroundColor: "{colors.surface}"
    rounded: "26px"
  map-panel:
    backgroundColor: "#EAD8BD"
    rounded: "34px"
---

## Overview

Landing turística, cálida y orientada a reserva para “Excursiones y actividades cerca de Higueruela”. El lenguaje visual combina textura editorial rural, tonos tierra manchegos, mapas ilustrados y tarjetas de experiencia con mucho contenido útil.

## Colors

- Fondo crema cálido para evitar una estética blanca genérica.
- Acento teja para botones, pins y llamadas a la acción.
- Vino y oliva como secundarios de cultura, gastronomía y naturaleza.
- Bordes beige y sombras cálidas para profundidad suave.

## Typography

- Titulares en Georgia con escala editorial grande y compacta.
- Texto de interfaz en Trebuchet MS por su carácter accesible y menos corporativo.
- Eyebrows en mayúsculas con tracking moderado para señalización turística.

## Layout

- Hero asimétrico con mapa interactivo dominante.
- Filtros tipo chips persistentes antes del listado.
- Grids responsivos: 3 columnas en desktop, 2 en tablet, 1 en móvil.
- CTA final ancho, cromático y con contraste alto.

## Elevation & Depth

- Tarjetas con sombra cálida ligera.
- Panel de mapa elevado con borde visible y textura interna.
- Botones elevan en hover sin modificar dimensiones.

## Shapes

- Radios altos y orgánicos: 22–34px.
- Chips y botones completamente redondeados.
- Monograma con borde duro y sombra desplazada para personalidad local.

## Components

- `MapPanel`: mapa ilustrado con pins animados, círculo de radio y leyenda activa.
- `ExcursionCard`: imagen sintética por categoría, metadatos, descripción y doble acción.
- `SeasonTabs`: calendario por temporada con panel de recomendaciones.
- `BlogGrid`: artículos SEO accionables para inspiración previa a reserva.

## Do's and Don'ts

- Do: usar lenguaje concreto de rutas, pueblos, bodegas y temporadas.
- Do: mantener el mapa como pieza visual principal.
- Do: priorizar botones de reserva y planificación.
- Don't: usar fotos externas no locales o placeholders grises.
- Don't: convertir la página en un listado plano sin contexto turístico.
