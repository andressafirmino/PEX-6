import { useContext } from 'react';
import { ItemsContext } from '../../context/items';
import type { MenuItemType } from '../../protocols';
import { useAuth } from '../../context/auth';
import QuantityControls from '../QuantityControls/QuantityControls';
import {
  DescriptionSnack,
  ImageSnack,
  NameSnack,
  PriceSnack,
  SnackContainer,
} from './style';

export default function Snack({ snack }: { snack: MenuItemType }) {
  const { getQuantity, increaseItem, decreaseItem } = useContext(ItemsContext);
  const { isAdmin } = useAuth();
  const quantity = getQuantity(snack.id);
  const selected = quantity > 0;

  return (
    <SnackContainer className={selected ? 'selected' : ''}>
      <ImageSnack src={snack.image} />
      <NameSnack>
        <p>{snack.name}</p>
      </NameSnack>
      <DescriptionSnack>
        <p>{snack.description}</p>
      </DescriptionSnack>
      <PriceSnack>
        <p>
          {new Intl.NumberFormat('pt-BR', {
            style: 'currency',
            currency: 'BRL',
          }).format(snack.price)}
        </p>
        <QuantityControls
          quantity={quantity}
          disabled={isAdmin}
          onIncrease={() => increaseItem(snack)}
          onDecrease={() => decreaseItem(snack.id)}
        />
      </PriceSnack>
    </SnackContainer>
  );
}
