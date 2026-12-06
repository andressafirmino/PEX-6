import { ProductCategory, Products, ProductVisibilityUpdate } from '@/protocols';
import { cloudinaryService, productsService } from '@/services';
import { invalidDataError } from '@/errors';
import { Request, Response } from 'express';
import httpStatus from 'http-status';

async function getProducts(_req: Request, res: Response) {
  const products = await productsService.getProducts();
  return res.status(httpStatus.OK).send(products);
}

async function getAdminProducts(_req: Request, res: Response) {
  const products = await productsService.getAdminProducts();
  return res.status(httpStatus.OK).send(products);
}

async function getProductById(req: Request, res: Response) {
  const id = Number(req.params.id);
  const product = await productsService.getProductById(id);
  return res.status(httpStatus.OK).send(product);
}

async function postProducts(req: Request, res: Response) {
  if (!req.file) {
    throw invalidDataError('A imagem do produto é obrigatória.');
  }

  const type = req.body.type as ProductCategory;
  const imageUrl = await cloudinaryService.uploadProductImageFromFile(req.file, type);

  const newProduct: Products = {
    name: String(req.body.name).trim(),
    description: String(req.body.description).trim(),
    price: Number(req.body.price),
    type,
    imageUrl,
    isVisible: false,
  };

  const product = await productsService.postProduct(newProduct);
  return res.status(httpStatus.CREATED).send(product);
}

async function patchProduct(req: Request, res: Response) {
  const id = Number(req.params.id);
  const name = String(req.body.name).trim();
  const description = String(req.body.description).trim();
  const price = Number(req.body.price);
  const type = req.body.type as ProductCategory;

  await productsService.getProductById(id);

  let imageUrl: string | undefined;
  if (req.file) {
    imageUrl = await cloudinaryService.uploadProductImageFromFile(req.file, type);
  }

  const product = await productsService.updateProduct(id, {
    name,
    price,
    description,
    type,
    ...(imageUrl !== undefined ? { imageUrl } : {}),
  });

  return res.status(httpStatus.OK).send(product);
}

async function patchVisibility(req: Request, res: Response) {
  const updates = req.body.products as ProductVisibilityUpdate[];
  const menu = await productsService.updateVisibility(updates);
  return res.status(httpStatus.OK).send(menu);
}

export const productsController = {
  getProducts,
  getAdminProducts,
  getProductById,
  postProducts,
  patchProduct,
  patchVisibility,
};
