# PEX 5 — Restaurant Order Management System

Evolution of [PEX 4](https://github.com/andressafirmino/PEX-4). Full-stack solution with a customer menu, an admin panel, and a REST API.

Repository: [andressafirmino/PEX-5](https://github.com/andressafirmino/PEX-5)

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
- Select items with a live total
- Review the order in a modal and send it via WhatsApp

### Administrative Management
- Protected admin login
- **Create product** (`/admin/cadastro`) with image upload (Cloudinary)
- **Manage menu** (`/admin/cardapio`): choose what customers see (batch save)
- On the customer menu (`/`), admins only preview (no order building)
- **Admin area** link in the header when logged in as admin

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
git clone https://github.com/andressafirmino/PEX-5.git
cd PEX-5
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
| `/admin/cardapio` | Admin | Product visibility |
| `/admin/cadastro` | Admin | New product + image |

---

## Branching

- `main` — stable base
- `dev` — feature integration
- Features land via PR into `dev` (e.g. Cloudinary, visibility)

---

## Future work (out of current scope)

- Edit an existing product (fields and/or image)
- Optional image on create, with visibility rules tied to whether an image was provided
