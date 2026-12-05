# PEX 5 — Frontend

Snack bar SPA: customer menu (WhatsApp checkout) and admin area (login, product create, visibility management).

Repository: [andressafirmino/PEX-5](https://github.com/andressafirmino/PEX-5)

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
- Lists **visible** products from the API
- Item selection, live total, and checkout modal
- Confirm redirects to WhatsApp with a pre-filled order message

### Admin
- `/login` — authentication
- `/admin/cardapio` — choose what appears on the customer menu (batch save)
- `/admin/cadastro` — create a product with image upload
- Header: **Admin area** link only when `role === admin`
- On `/`, admins **do not** build orders (customer menu preview only)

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
| `/admin/cardapio` | Admin | Product visibility |
| `/admin/cadastro` | Admin | Product create + image |

`/admin/*` routes use `ProtectedRoute` (must be authenticated as admin).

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

- `GET /products` — customer menu
- `GET /products/admin` — admin menu (with `isVisible`)
- `PATCH /products/visibility` — save visibility
- `POST /products` — create product (`FormData` + `image` file)
- Auth routes under `/users` (sign-in)

Category labels used in the UI live in `src/protocols.ts` (`PRODUCT_CATEGORY_LABELS` / `PRODUCT_CATEGORY_OPTIONS`).
