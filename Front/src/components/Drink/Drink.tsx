import { useContext } from 'react';
import { ItemsContext } from '../../context/items';
import type { MenuItemType } from '../../protocols';
import { useAuth } from '../../context/auth';
import QuantityControls from '../QuantityControls/QuantityControls';
import {
  DescriptionDrink,
  DrinkContainer,
  ImageDrink,
  NameDrink,
  PriceDrink,
} from './style';

export default function Drink({ drink }: { drink: MenuItemType }) {
  const { getQuantity, increaseItem, decreaseItem } = useContext(ItemsContext);
  const { isAdmin } = useAuth();
  const quantity = getQuantity(drink.id);
  const selected = quantity > 0;

  return (
    <DrinkContainer className={selected ? 'selected' : ''}>
      <ImageDrink src={drink.image} />
      <NameDrink>
        <p>{drink.name}</p>
      </NameDrink>
      <DescriptionDrink>
        <p>{drink.description}</p>
      </DescriptionDrink>
      <PriceDrink>
        <p>
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(drink.price)}
        </p>
        <QuantityControls
          quantity={quantity}
          disabled={isAdmin}
          onIncrease={() => increaseItem(drink)}
          onDecrease={() => decreaseItem(drink.id)}
        />
      </PriceDrink>
    </DrinkContainer>
  );
}
