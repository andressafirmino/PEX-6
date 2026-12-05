import { prisma } from '@/config';
import { Products, ProductVisibilityUpdate } from '@/protocols';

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
  postProduct,
  updateVisibility,
};
