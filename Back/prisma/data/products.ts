type ProductCategory = 'snacks' | 'drinks' | 'desserts';

type SeedProduct = {
  name: string;
  price: number;
  description: string;
  type: ProductCategory;
};

/** Um produto por categoria — sem imagem no repositório (upload via Cloudinary no admin). */
export const seedProducts: SeedProduct[] = [
  {
    name: 'Brigadeiro',
    price: 3,
    description: 'Tradicional doce de chocolate brasileiro com granulado.',
    type: 'desserts',
  },
  {
    name: 'Água sem gás',
    price: 2,
    description: 'Água mineral natural.',
    type: 'drinks',
  },
  {
    name: 'Hambúrguer de forno',
    price: 8,
    description: 'Pão, hambúrguer bovino, queijo e molho da casa.',
    type: 'snacks',
  },
];
