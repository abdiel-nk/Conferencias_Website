# Conferencias UPEU 2025

Sitio web de las **Conferencias 2025** de la **Unidad de Posgrado Salud — Universidad Peruana Unión (UPEU)**.

El sitio fue desplegado para los **eventos académicos de posgrado de la UPEU** (25 y 26 de noviembre de 2025) y funciona como página informativa central: presenta la conferencia magistral, la agenda por día, las 8 salas paralelas con sus exposiciones y los enlaces de acceso a Zoom, además de la encuesta de cierre del evento.

## Vistas

**Escritorio**

![Página completa en escritorio](docs/screenshots/desktop-full.png)

**Móvil**

<img src="docs/screenshots/mobile.png" alt="Vista móvil" width="320" />

## Secciones

1. **Hero** — título, fecha, sede y CTA a las salas.
2. **Sala Principal** — las 2 conferencias magistrales con su ponente y acceso a Zoom.
3. **Agenda y salas paralelas** — cambio de día (martes 25 / miércoles 26), la conferencia magistral del día y una grilla de 8 salas. Cada sala abre un modal con su programación completa y enlaces a Zoom.

## Stack

- [Astro 5](https://astro.build/) con salida estática y TypeScript.
- CSS propio (sin frameworks): `global.css` + una hoja por componente.
- JavaScript vanilla para el menú móvil, el modal de salas, el cambio de día y el scroll suave.
- Despliegue como sitio estático (GitHub Pages, ver `site` en `astro.config.mjs`).

## Estructura

```
src/
├── pages/index.astro        # única página
├── layouts/BaseLayout.astro
├── components/
│   ├── layout/              # Header, Footer
│   ├── sections/            # Hero, Hall, Agenda, RoomModal
│   └── ui/                  # KeynoteCard, RoomCard
├── data/                    # CONTENIDO EDITABLE
│   ├── site.ts              # nombre, descripción, navegación, URLs
│   ├── hero.ts              # textos del hero y de la sala principal
│   ├── keynotes.ts          # conferencias magistrales
│   └── rooms.ts             # salas, horarios y enlaces
├── scripts/                 # JS del cliente
└── styles/                  # CSS global y por componente
```

Todo el contenido del evento vive en `src/data/`: para cambiar textos, ponentes, horarios o enlaces de Zoom basta con editar esos archivos, sin tocar los componentes.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # valida tipos y genera el sitio en dist/
npm run preview  # sirve el build localmente
```

## Nota

`analisis-proyecto.md` es un análisis histórico de la **versión anterior** (HTML estático + Bootstrap). El sitio actual es la versión Astro descrita aquí.
