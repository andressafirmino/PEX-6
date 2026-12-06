export type MenuItemType = {
  id: number;
  name: string;
  image: string;
  price: number;
  description: string;
};

export type CartItemType = MenuItemType & {
  quantity: number;
};

export type AdminMenuItemType = MenuItemType & {
  isVisible: boolean;
};

export type MenuByCategory<T> = {
  snacks: T[];
  drinks: T[];
  desserts: T[];
};

export type MenuType = MenuByCategory<MenuItemType>;
export type AdminMenuType = MenuByCategory<AdminMenuItemType>;

export function createEmptyMenu<T>(): MenuByCategory<T> {
  return {
    snacks: [],
    drinks: [],
    desserts: [],
  };
}

export type ProductCategory = 'snacks' | 'drinks' | 'desserts';

export const PRODUCT_CATEGORY_LABELS: Record<ProductCategory, string> = {
  snacks: 'Salgados',
  drinks: 'Bebidas',
  desserts: 'Doces',
};

export const PRODUCT_CATEGORY_OPTIONS = (
  Object.entries(PRODUCT_CATEGORY_LABELS) as [ProductCategory, string][]
).map(([value, label]) => ({ value, label }));

export type AuthCredentials = {
  user: string;
  password: string;
};

export type AuthResponse = {
  user: string;
  role: string;
  token: string;
};

export type CreateProductPayload = {
  name: string;
  price: number;
  description: string;
  type: ProductCategory;
  image: File;
};

export type UpdateProductPayload = {
  name: string;
  price: number;
  description: string;
  type: ProductCategory;
  image?: File;
};

export type ProductRecord = {
  id: number;
  name: string;
  price: number;
  description: string;
  type: ProductCategory;
  imageUrl?: string | null;
  isVisible?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProductVisibilityUpdate = Pick<AdminMenuItemType, 'id' | 'isVisible'>;
