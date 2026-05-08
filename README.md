# API con Next.js

Este proyecto es una API sencilla construida con **Next.js** que proporciona tres endpoints:

- `GET /api/users` → Devuelve una lista de usuarios en formato JSON.
- `GET /api/products` → Devuelve una lista de productos en formato JSON.
- `POST /api/product` → Permite agregar un producto enviando un JSON con `name` y `price`.

## 📦 Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Nuriaadr/mi-app-nextNuria.git
   cd mi-app-nextNuria
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```
Se añadieron las siguientes dependencias para que Swagger sea funcional:

   ```bash
   npm install swagger-jsdoc swagger-ui-react
   ```
## Ejecución en local

Para iniciar el servidor en desarrollo:

   ```bash
   npm run dev
   ```

- Esto iniciará un servidor en `http://localhost:3000`.
- Documentación: `http://localhost:3000/docs`

