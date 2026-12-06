import { api } from '../config';
import type {
  AdminMenuType,
  CreateProductPayload,
  MenuType,
  ProductRecord,
  ProductVisibilityUpdate,
  UpdateProductPayload,
} from '../protocols';

async function getProducts(): Promise<MenuType> {
  const { data } = await api.get<MenuType>('/products');
  return data;
}

async function getAdminProducts(): Promise<AdminMenuType> {
  const { data } = await api.get<AdminMenuType>('/products/admin');
  return data;
}

async function getProductById(id: number): Promise<ProductRecord> {
  const { data } = await api.get<ProductRecord>(`/products/${id}`);
  return data;
}

async function createProduct(payload: CreateProductPayload): Promise<ProductRecord> {
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append('price', String(payload.price));
  formData.append('description', payload.description);
  formData.append('type', payload.type);
  formData.append('image', payload.image);

  const { data } = await api.post<ProductRecord>('/products', formData);
  return data;
}

async function updateProduct(id: number, payload: UpdateProductPayload): Promise<ProductRecord> {
  const formData = new FormData();
  formData.append('name', payload.name);
  formData.append('price', String(payload.price));
  formData.append('description', payload.description);
  formData.append('type', payload.type);
  if (payload.image) {
    formData.append('image', payload.image);
  }

  const { data } = await api.patch<ProductRecord>(`/products/${id}`, formData);
  return data;
}

async function updateVisibility(products: ProductVisibilityUpdate[]): Promise<AdminMenuType> {
  const { data } = await api.patch<AdminMenuType>('/products/visibility', { products });
  return data;
}

export const productsService = {
  getProducts,
  getAdminProducts,
  getProductById,
  createProduct,
  updateProduct,
  updateVisibility,
};
