import type { AdminMenuItemType } from '../../protocols';
import {
  ProductInfo,
  ProductMeta,
  ProductName,
  ProductRow,
  ProductThumb,
  ProductThumbPlaceholder,
  VisibilityToggle,
} from './style';

type AdminProductRowProps = {
  product: AdminMenuItemType;
  onToggle: () => void;
};

export default function AdminProductRow({ product, onToggle }: AdminProductRowProps) {
  return (
    <ProductRow>
      {product.image ? (
        <ProductThumb src={product.image} alt={product.name} />
      ) : (
        <ProductThumbPlaceholder aria-hidden />
      )}
      <ProductInfo>
        <ProductName>{product.name}</ProductName>
        <ProductMeta>
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(product.price)}
          {product.isVisible ? ' · Visível' : ' · Oculto'}
        </ProductMeta>
      </ProductInfo>
      <VisibilityToggle
        type="checkbox"
        checked={product.isVisible}
        onChange={onToggle}
        aria-label={`Exibir ${product.name} no cardápio`}
      />
    </ProductRow>
  );
}
