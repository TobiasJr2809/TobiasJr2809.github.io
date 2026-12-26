# Portafolio de Gustavo Tobias

Mi página personal: quién soy, los proyectos que he construido, cómo trabajo y cómo contactarme.

![Portada del portafolio](public/vista-previa.png)

## Tecnologías

React, TypeScript y Vite, con CSS propio. Se publica en GitHub Pages con GitHub Actions.

## Cómo está organizado

- `src/content.ts`: todos los textos y enlaces. Para actualizar el portafolio basta con editar este archivo.
- `src/components`: las secciones de la página.
- `src/index.css`: los estilos.
- `public`: las imágenes.
- `.github/workflows/deploy.yml`: revisa, compila y publica cada cambio que llega a `main`.

## Ejecutarlo en local

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev
```

- `npm run build`: genera la versión de producción.
- `npm run lint`: revisa el código.
