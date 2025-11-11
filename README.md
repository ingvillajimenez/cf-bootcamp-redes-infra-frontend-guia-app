# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Commands

```bash
npm create cloudflare@latest -- guia-app --framework=react
docker compose build
docker compose up
docker compose exec app npm install tailwindcss @tailwindcss/vite
docker compose exec app npm install airtable
docker compose exec app npm run deploy
```

```javascript
// vite.config.js
import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
export default defineConfig({
  plugins: [tailwindcss()],
});
```

```css
/* App.css */
@import "tailwindcss";
```

## Links

- CSS Framework: https://tailwindcss.com/docs/installation/using-vite
- Database table: https://www.airtable.com/
- Storage & bucket: https://developers.cloudflare.com/r2/api/workers/workers-api-usage/#5-access-your-r2-bucket-from-your-worker
- Email delivery service (transactional email): https://www.brevo.com/

## Steps

1. Enviar formulario
2. Leer datos del envio, nombre y el correo
3. Registrar los datos (nombre|correo) en una tabla
4. Enviar un correo con una guia en PDF\

## Airtable personal access token

name: my-token
scopes: data.records:read, data.records:write
access: All current and future bases in all current and future workspaces

# Brevo API key

name: my-api-key

## Cloudflare account api token

Read all resources
workers r2 data catalog: edit
workers r2 storage: edit
workers scripts: edit
workers kv storage: edit
workers builds configuration: edit
workers routes: edit
workers observability: edit
