# PEX 6 — Frontend

Snack bar SPA: customer menu with quantities (WhatsApp checkout) and admin area (sidebar, create/edit products, visibility, preview).

Repository: [andressafirmino/PEX-6](https://github.com/andressafirmino/PEX-6)

---

## Stack

- React + TypeScript
- Vite
- styled-components
- React Router
- Axios

Recommended Node version: aligned with the backend (**v22+**).

---

## Features

### Customer (`/`)
- Lists **visible** products from the API (each item includes `id`)
- Quantity controls (`+` / `−`); at quantity 1, `−` removes the item
- Live total and checkout modal
- Confirm redirects to WhatsApp with a pre-filled order message (including quantities)

### Admin
- `/login` — authentication
- Shared layout with **sidebar**: cardápio, cadastro, preview, logout
- `/admin/cardapio` — visibility (batch save) and pencil to edit
- `/admin/cadastro` — create a product with image upload
- `/admin/produtos/:id/editar` — edit name, category, price, description; optional image change
- `/admin/preview` — customer menu preview inside the admin shell
- Header on `/`: **Admin area** link only when `role === admin`
- On `/` and `/admin/preview`, admins **do not** build orders

---

## Environment variables

`.env` file (see `.env.example`):

| Variable | Purpose |
| :--- | :--- |
| `VITE_API_URL` | API base URL (default `http://localhost:4000`) |

---

## How to run (development)

1. Start the backend first (see [Back/README.md](../Back/README.md)).
2. Inside `Front`:

```bash
npm install
npm run dev
```

The app is usually available at [http://localhost:5173](http://localhost:5173).

### Admin login (backend seed)

- User: `admin`
- Password: `adminpassword`

---

## Routes

| Route | Access | Description |
| :--- | :--- | :--- |
| `/` | Public | Menu / order (admin: read-only preview) |
| `/login` | Public | Admin login |
| `/admin` | Admin | Redirects to `/admin/cardapio` |
| `/admin/cardapio` | Admin | Product visibility + edit |
| `/admin/cadastro` | Admin | Product create + image |
| `/admin/produtos/:id/editar` | Admin | Product edit |
| `/admin/preview` | Admin | Customer menu preview |

`/admin/*` routes use `ProtectedRoute` (must be authenticated as admin) and `AdminLayout` (sidebar).

---

## Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Vite development server |
| `npm run build` | Production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

---

## API integration

The frontend consumes, among others:

- `GET /products` — customer menu (includes `id`)
- `GET /products/admin` — admin menu (with `isVisible`)
- `GET /products/:id` — load product for edit
- `PATCH /products/:id` — update product (`FormData`; image optional)
- `PATCH /products/visibility` — save visibility
- `POST /products` — create product (`FormData` + `image` file)
- Auth routes under `/users` (sign-in)

Category labels used in the UI live in `src/protocols.ts` (`PRODUCT_CATEGORY_LABELS` / `PRODUCT_CATEGORY_OPTIONS`).
