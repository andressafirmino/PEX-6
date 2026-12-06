import { prisma } from '@/config';
import { Products, ProductUpdateData, ProductVisibilityUpdate } from '@/protocols';

async function getVisibleProducts() {
  return prisma.products.findMany({
    where: { isVisible: true },
    orderBy: { id: 'asc' },
  });
}

async function getAllProducts() {
  return prisma.products.findMany({
    orderBy: { id: 'asc' },
  });
}

async function getProductById(id: number) {
  return prisma.products.findUnique({
    where: { id },
  });
}

async function postProduct(newProduct: Products) {
  return prisma.products.create({
    data: {
      name: newProduct.name,
      price: newProduct.price,
      description: newProduct.description,
      type: newProduct.type,
      imageUrl: newProduct.imageUrl,
      isVisible: newProduct.isVisible ?? false,
    },
  });
}

async function updateProduct(id: number, data: ProductUpdateData) {
  return prisma.products.update({
    where: { id },
    data: {
      name: data.name,
      price: data.price,
      description: data.description,
      type: data.type,
      ...(data.imageUrl !== undefined ? { imageUrl: data.imageUrl } : {}),
    },
  });
}

async function updateVisibility(updates: ProductVisibilityUpdate[]) {
  await prisma.$transaction(
    updates.map((item) =>
      prisma.products.update({
        where: { id: item.id },
        data: { isVisible: item.isVisible },
      }),
    ),
  );
}

export const productsRepository = {
  getVisibleProducts,
  getAllProducts,
  getProductById,
  postProduct,
  updateProduct,
  updateVisibility,
};
