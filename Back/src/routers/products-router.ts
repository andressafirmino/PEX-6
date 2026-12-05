import { productsController } from '@/controllers';
import {
  authenticateToken,
  ensureAdmin,
  requireProductImage,
  uploadProductImage,
  validateBody,
} from '@/middlewares';
import { productSchema, productVisibilitySchema } from '@/schemas';
import { Router } from 'express';

const productsRouter = Router();

productsRouter
  .get('/', productsController.getProducts)
  .get(
    '/admin',
    authenticateToken,
    ensureAdmin,
    productsController.getAdminProducts,
  )
  .patch(
    '/visibility',
    authenticateToken,
    ensureAdmin,
    validateBody(productVisibilitySchema),
    productsController.patchVisibility,
  )
  .post(
    '/',
    authenticateToken,
    ensureAdmin,
    uploadProductImage,
    requireProductImage,
    validateBody(productSchema),
    productsController.postProducts,
  );

export { productsRouter };
