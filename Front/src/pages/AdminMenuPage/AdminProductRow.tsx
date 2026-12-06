import { Link } from 'react-router-dom';
import type { AdminMenuItemType } from '../../protocols';
import {
  EditLink,
  ProductActions,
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
      <ProductActions>
        <EditLink
          as={Link}
          to={`/admin/produtos/${product.id}/editar`}
          aria-label={`Editar ${product.name}`}
          title="Editar produto"
        >
          ✎
        </EditLink>
        <VisibilityToggle
          type="checkbox"
          checked={product.isVisible}
          onChange={onToggle}
          aria-label={`Exibir ${product.name} no cardápio`}
        />
      </ProductActions>
    </ProductRow>
  );
}
