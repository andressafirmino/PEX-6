import { productsController } from '@/controllers';
import {
  authenticateToken,
  ensureAdmin,
  requireProductImage,
  uploadProductImage,
  validateBody,
  validateParams,
} from '@/middlewares';
import {
  productIdParamsSchema,
  productSchema,
  productUpdateSchema,
  productVisibilitySchema,
} from '@/schemas';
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
  .get(
    '/:id',
    authenticateToken,
    ensureAdmin,
    validateParams(productIdParamsSchema),
    productsController.getProductById,
  )
  .patch(
    '/visibility',
    authenticateToken,
    ensureAdmin,
    validateBody(productVisibilitySchema),
    productsController.patchVisibility,
  )
  .patch(
    '/:id',
    authenticateToken,
    ensureAdmin,
    uploadProductImage,
    validateParams(productIdParamsSchema),
    validateBody(productUpdateSchema),
    productsController.patchProduct,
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
