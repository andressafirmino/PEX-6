# Product images

## What the database stores

In the `products` table, `imageUrl` stores **only the public image URL** (text), for example:

```
https://res.cloudinary.com/<cloud_name>/image/upload/v123/pex5/products/snacks/hamburguer.png
```

PostgreSQL does **not** store the JPG/PNG file. Image binaries are **not** versioned in this repository.

## Current flow (Cloudinary)

### Create

1. The admin sends the file on `POST /products` (`multipart/form-data`, field `image`).
2. The backend uploads it to Cloudinary (folder `pex5/products/{type}`).
3. The secure URL (`secure_url`) is saved in `imageUrl`.
4. The menu uses that URL in `<img src>`.

### Update

1. On `PATCH /products/:id`, image is **optional**.
2. If no file is sent, the existing `imageUrl` is kept (no Cloudinary call).
3. If a new file is sent, it is uploaded and `imageUrl` is replaced.

### Environment variables

```
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

### Seed

The seed creates **one product per category** (`snacks`, `drinks`, `desserts`) **without** `imageUrl`. Images are added later through the admin panel.

```bash
cd Back
npm run dev:seed
```

## Create a product with an image

Via the admin UI (recommended) or:

```http
POST /products
Authorization: Bearer <admin-token>
Content-Type: multipart/form-data

name: New snack
description: ...
price: 6.5
type: snacks
image: <file>
```

## Update product image (optional)

```http
PATCH /products/:id
Authorization: Bearer <admin-token>
Content-Type: multipart/form-data

name: Updated snack
description: ...
price: 7
type: snacks
image: <file>   # omit this field to keep the current image
```
