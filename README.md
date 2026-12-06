# PEX 6 — Restaurant Order Management System

Evolution of [PEX 5](https://github.com/andressafirmino/PEX-5). Full-stack snack bar: customer menu with quantities, admin panel with sidebar, product CRUD (create/edit + visibility), and a REST API.

Repository: [andressafirmino/PEX-6](https://github.com/andressafirmino/PEX-6)

---

## Architecture

| Folder | Description |
| :--- | :--- |
| [`/Back`](./Back) | REST API (Node.js, Express, TypeScript, Prisma, PostgreSQL) |
| [`/Front`](./Front) | SPA (React, TypeScript, styled-components) |

Detailed docs:

- [Backend](./Back/README.md)
- [Frontend](./Front/README.md)
- [Product images](./Back/docs/imagens-produtos.md)

---

## Main Features

### Customer Experience
- Browse the menu (only **visible** products)
- Select **multiple units** of each product (`+` / `−`; `−` at quantity 1 removes the item)
- Live total, order review modal, and WhatsApp checkout with quantities

### Administrative Management
- Protected admin login
- Shared **admin sidebar**: Gerenciamento de cardápio, Cadastrar produto, Ver cardápio do cliente, Sair
- **Create product** (`/admin/cadastro`) with image upload (Cloudinary)
- **Manage menu** (`/admin/cardapio`): visibility toggles + edit (pencil)
- **Edit product** (`/admin/produtos/:id/editar`): name, category, price, description; optional new image
- **Customer preview** (`/admin/preview`) inside the admin layout (no order building)
- On the public menu (`/`), logged-in admins still preview only (no checkout)

### Data and media
- Images hosted on **Cloudinary** (the database stores only the URL in `imageUrl`)
- `isVisible` field: new products start **hidden**; admins enable them in the panel
- Seed creates **1 product per category**, without an image and hidden

---

## Technologies

| Frontend | Backend | Database and Tools |
| :--- | :--- | :--- |
| React | Node.js (v22+) | PostgreSQL |
| TypeScript | Express | Prisma ORM |
| styled-components | TypeScript | Cloudinary, Git, NPM |

---

## Quick Start

### 1. Clone

```bash
git clone https://github.com/andressafirmino/PEX-6.git
cd PEX-6
```

### 2. Backend

```bash
cd Back
npm install
# Create .env and .env.development from .env.example
# (PostgreSQL + JWT + Cloudinary)
npm run dev:migration:run
npm run dev:seed
npm run dev
```

API: [http://localhost:4000](http://localhost:4000)

### 3. Frontend

```bash
cd Front
npm install
# Optional: set VITE_API_URL in .env (default http://localhost:4000)
npm run dev
```

App: usually [http://localhost:5173](http://localhost:5173)

### Seed admin credentials

- User: `admin`
- Password: `adminpassword`

---

## Main frontend routes

| Route | Who | Purpose |
| :--- | :--- | :--- |
| `/` | Customer (and admin preview) | Menu / order |
| `/login` | Admin | Authentication |
| `/admin/cardapio` | Admin | Visibility + edit entry |
| `/admin/cadastro` | Admin | New product + image |
| `/admin/produtos/:id/editar` | Admin | Edit product |
| `/admin/preview` | Admin | Customer menu preview |

---

## Branching

- `main` — stable base / releases
- `dev` — feature integration
- Features land via PR into `dev` (sidebar, product update, cart quantities)

---

## Future work (out of current scope)

- Optional image on create, with visibility rules tied to whether an image was provided
