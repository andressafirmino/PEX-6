# PEX 6 — Backend (API)

REST API for the snack bar: admin authentication, product catalog, Cloudinary image upload, product update, and menu visibility control.

Repository: [andressafirmino/PEX-6](https://github.com/andressafirmino/PEX-6)

---

## Stack

- Node.js **v22+** (recommended; Prisma 7 may fail on Node 21)
- Express + TypeScript
- Prisma ORM + PostgreSQL
- Cloudinary (images)
- JWT (admin auth)
- Multer (multipart product create/update)

---

## Features

- Admin sign-in
- Public list of **visible** products (`GET /products`), including product `id`
- Admin list with `id` and `isVisible` (`GET /products/admin`)
- Single product for admin edit (`GET /products/:id`)
- Product update (`PATCH /products/:id`): name, category (`type`), price, description; image optional
- Batch visibility update (`PATCH /products/visibility`)
- Product create with image (`POST /products`, `multipart/form-data`)
  - Upload to Cloudinary
  - Product starts with `isVisible: false`
- Seed: admin + 1 product per category (no image, hidden)

Image details: [docs/imagens-produtos.md](./docs/imagens-produtos.md)

---

## Environment variables

Copy `.env.example` to `.env` and `.env.development` (`dev:*` scripts use `.env.development`).

| Variable | Purpose |
| :--- | :--- |
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | Admin token signing secret |
| `PORT` | API port (default `4000`) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |

---

## How to run (development)

1. Install Git, Node.js 22+, and PostgreSQL.
2. Inside `Back`:

```bash
npm install
```

3. Configure `.env` / `.env.development`.
4. Migrations and seed:

```bash
npm run dev:migration:run
npm run dev:seed
```

5. Start the API:

```bash
npm run dev
```

Health check: [http://localhost:4000/health](http://localhost:4000/health)

### Seed admin

- User: `admin`
- Password: `adminpassword`

---

## Useful scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | API with nodemon + ts-node |
| `npm run dev:migration:run` | Apply migrations (`.env.development`) |
| `npm run dev:seed` | Recreate seed catalog (deletes products) |
| `npm run start` | Build + migrate deploy + run `dist` |

---

## Product endpoints (summary)

| Method | Route | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/products` | — | Customer menu (`isVisible: true` only), with `id` |
| `GET` | `/products/admin` | Admin | All products by category, with visibility flag |
| `GET` | `/products/:id` | Admin | Single product for edit |
| `PATCH` | `/products/:id` | Admin | Update fields; `multipart` with optional `image` |
| `PATCH` | `/products/visibility` | Admin | Body `{ "products": [{ "id", "isVisible" }] }` |
| `POST` | `/products` | Admin | `multipart`: `name`, `price`, `description`, `type`, `image` |

Valid `type` values: `snacks`, `drinks`, `desserts`.

### Update body (`PATCH /products/:id`)

`multipart/form-data` fields:

| Field | Required | Notes |
| :--- | :--- | :--- |
| `name` | yes | Trimmed string |
| `price` | yes | Positive number |
| `description` | yes | Trimmed string |
| `type` | yes | `snacks` \| `drinks` \| `desserts` |
| `image` | no | If omitted, keeps the current `imageUrl` |

---

## `Products` model (relevant fields)

- `name`, `price`, `description`, `type`
- `imageUrl` — public URL (Cloudinary)
- `isVisible` — defaults to `false` for new rows

---

## Production

```bash
npm run start
```

This compiles TypeScript, runs `prisma migrate deploy`, and starts the server.
