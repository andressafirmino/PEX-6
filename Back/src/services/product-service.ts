import { notFoundError } from '@/errors';
import {
  AdminMenuItemType,
  AdminMenuType,
  MenuItemType,
  MenuType,
  ProductCategory,
  Products,
  ProductUpdateData,
  ProductVisibilityUpdate,
} from '@/protocols';
import { productsRepository } from '@/repositories';

const PRODUCT_CATEGORIES: ProductCategory[] = ['snacks', 'drinks', 'desserts'];

function createEmptyMenu<T extends MenuType | AdminMenuType>(): T {
  return {
    snacks: [],
    drinks: [],
    desserts: [],
  } as T;
}

function isProductCategory(type: string): type is ProductCategory {
  return PRODUCT_CATEGORIES.includes(type as ProductCategory);
}

function toMenuItem(product: {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string | null;
}): MenuItemType {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.imageUrl?.trim() ?? '',
  };
}

function toAdminMenuItem(product: {
  id: number;
  name: string;
  price: number;
  description: string;
  imageUrl: string | null;
  isVisible: boolean;
}): AdminMenuItemType {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    description: product.description,
    image: product.imageUrl?.trim() ?? '',
    isVisible: product.isVisible,
  };
}

async function getProducts(): Promise<MenuType> {
  const products = await productsRepository.getVisibleProducts();
  const menu = createEmptyMenu<MenuType>();

  for (const product of products) {
    if (!isProductCategory(product.type)) {
      continue;
    }
    menu[product.type].push(toMenuItem(product));
  }

  return menu;
}

async function getAdminProducts(): Promise<AdminMenuType> {
  const products = await productsRepository.getAllProducts();
  const menu = createEmptyMenu<AdminMenuType>();

  for (const product of products) {
    if (!isProductCategory(product.type)) {
      continue;
    }
    menu[product.type].push(toAdminMenuItem(product));
  }

  return menu;
}

async function postProduct(newProduct: Products) {
  return productsRepository.postProduct({
    ...newProduct,
    isVisible: false,
  });
}

async function getProductById(id: number) {
  const product = await productsRepository.getProductById(id);
  if (!product) {
    throw notFoundError('Produto não encontrado.');
  }
  return product;
}

async function updateProduct(id: number, data: ProductUpdateData) {
  await getProductById(id);
  return productsRepository.updateProduct(id, data);
}

async function updateVisibility(updates: ProductVisibilityUpdate[]) {
  await productsRepository.updateVisibility(updates);
  return getAdminProducts();
}

export const productsService = {
  getProducts,
  getAdminProducts,
  getProductById,
  postProduct,
  updateProduct,
  updateVisibility,
};
