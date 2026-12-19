# ReservaFESC · Laboratorio 5

Práctica individual en React para explorar un catálogo ficticio de aulas, filtrar por nombre, consultar la capacidad y disponibilidad, y validar una solicitud en el navegador. El formulario funciona como demostración y no registra reservas ni envía información a un servidor.

## Requisitos

- Node.js 24 o una versión compatible con Vite 8.
- npm, incluido con Node.js.

## Ejecución local

```sh
npm ci
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación.

## Comprobaciones

```sh
npm run lint
npm run build
npm run preview
```

La compilación se genera en `dist/`, que está excluida de Git.

## Funcionalidad

- Catálogo de demostración con datos ficticios.
- Buscador por nombre y contador de resultados accesible.
- Selección de aula y validación de campos requeridos, cantidad entera, disponibilidad y capacidad.
- Diseño adaptable a pantallas pequeñas y grandes.

## GitHub Pages

El workflow de GitHub Actions compila y publica el sitio al recibir cambios en `main`. En la configuración del repositorio, selecciona GitHub Actions como origen de Pages. La configuración de Vite usa la ruta base `/reservafesc-lab5/`.

Consulta la [guía oficial para publicar GitHub Pages con Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).