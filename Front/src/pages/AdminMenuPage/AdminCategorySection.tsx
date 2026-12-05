import type { AdminMenuItemType } from '../../protocols';
import AdminProductRow from './AdminProductRow';
import { CategorySection, CategoryTitle, EmptyCategory } from './style';

type AdminCategorySectionProps = {
  label: string;
  products: AdminMenuItemType[];
  onToggle: (productId: number) => void;
};

export default function AdminCategorySection({
  label,
  products,
  onToggle,
}: AdminCategorySectionProps) {
  return (
    <CategorySection>
      <CategoryTitle>{label}</CategoryTitle>
      {products.length === 0 ? (
        <EmptyCategory>Sem itens nesta categoria.</EmptyCategory>
      ) : (
        products.map((product) => (
          <AdminProductRow
            key={product.id}
            product={product}
            onToggle={() => onToggle(product.id)}
          />
        ))
      )}
    </CategorySection>
  );
}
