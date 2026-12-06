import Joi from 'joi';
import { Products, ProductUpdateData, ProductVisibilityUpdate } from '@/protocols';

export const productSchema = Joi.object<Omit<Products, 'imageUrl' | 'isVisible'>>({
  name: Joi.string().trim().required(),
  price: Joi.number().precision(2).positive().required(),
  description: Joi.string().trim().required(),
  type: Joi.string().valid('snacks', 'drinks', 'desserts').required(),
});

export const productUpdateSchema = Joi.object<
  Pick<ProductUpdateData, 'name' | 'price' | 'description' | 'type'>
>({
  name: Joi.string().trim().required(),
  price: Joi.number().precision(2).positive().required(),
  description: Joi.string().trim().required(),
  type: Joi.string().valid('snacks', 'drinks', 'desserts').required(),
});

export const productIdParamsSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

export const productVisibilitySchema = Joi.object({
  products: Joi.array()
    .items(
      Joi.object<ProductVisibilityUpdate>({
        id: Joi.number().integer().positive().required(),
        isVisible: Joi.boolean().required(),
      }),
    )
    .min(1)
    .required(),
});
