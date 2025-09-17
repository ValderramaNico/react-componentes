# 📐 Proyecto React con CSS Grid

Este proyecto es una adaptación de una maqueta en **HTML + CSS Grid** a **React**, modularizando las secciones principales en componentes reutilizables.  

El diseño incluye:  
- Header principal  
- Header secundario con título  
- Contenido principal con artículos  
- Sidebar con imágenes  
- Posts relacionados  
- Footer  

Todo organizado con un **solo contenedor `.container`** que gestiona el layout con CSS Grid.

---

## 🚀 Tecnologías usadas

- [React](https://react.dev/)  
- [CSS Grid](https://developer.mozilla.org/es/docs/Web/CSS/CSS_grid_layout)  
- [Google Fonts - Manjari](https://fonts.google.com/specimen/Manjari)  

---

## 📂 Estructura del proyecto

```bash
src/
├── components/
│   ├── Header.jsx
│   ├── HeaderTitle.jsx
│   ├── CardMain.jsx
│   ├── AsideBar.jsx
│   ├── CardPost.jsx
│   └── Footer.jsx
├── App.jsx
├── index.js
└── styles/
    └── main.css

```
---

## 🧩 Componentes principales

- Header.jsx

`Encabezado superior con el título principal.`

- HeaderTitle.jsx

`Encabezado dentro del grid (barra oscura con texto "Cristian").`

- CardMain.jsx

`Sección principal (main) que contiene varios artículos.`

- AsideBar.jsx

`Sidebar lateral con imágenes y texto descriptivo.`

- CardPost.jsx

`Lista de tarjetas relacionadas ("Another post").`

- Footer.jsx

`Pie de página con información adicional.`

---

## 🎨 Estilos

Los estilos están definidos en index.css.
Se usa CSS Grid para estructurar el layout y Media Queries para hacerlo responsive:

- Desktop: layout en 5 columnas (main 3 columnas + sidebar 2 columnas).

- Mobile (≤768px): layout en una sola columna.