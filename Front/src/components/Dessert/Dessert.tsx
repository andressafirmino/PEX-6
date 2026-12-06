import { useContext } from 'react';
import { ItemsContext } from '../../context/items';
import type { MenuItemType } from '../../protocols';
import { useAuth } from '../../context/auth';
import QuantityControls from '../QuantityControls/QuantityControls';
import {
  DescriptionDessert,
  DessertContainer,
  ImageDessert,
  NameDessert,
  PriceDessert,
} from './style';

export default function Dessert({ dessert }: { dessert: MenuItemType }) {
  const { getQuantity, increaseItem, decreaseItem } = useContext(ItemsContext);
  const { isAdmin } = useAuth();
  const quantity = getQuantity(dessert.id);
  const selected = quantity > 0;

  return (
    <DessertContainer className={selected ? 'selected' : ''}>
      <ImageDessert src={dessert.image} />
      <NameDessert>
        <p>{dessert.name}</p>
      </NameDessert>
      <DescriptionDessert>
        <p>{dessert.description}</p>
      </DescriptionDessert>
      <PriceDessert>
        <p>
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(dessert.price)}
        </p>
        <QuantityControls
          quantity={quantity}
          disabled={isAdmin}
          onIncrease={() => increaseItem(dessert)}
          onDecrease={() => decreaseItem(dessert.id)}
        />
      </PriceDessert>
    </DessertContainer>
  );
}
