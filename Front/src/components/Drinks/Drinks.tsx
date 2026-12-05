import { useContext } from 'react';
import TextOptions from '../TextOptions/TextOptions';
import { DrinkOption, DrinksContainer } from './style';
import Drink from '../Drink/Drink';
import { ItemsContext } from '../../context/items';

export default function Drinks() {
  const { menu } = useContext(ItemsContext);

  return (
    <DrinksContainer>
      <TextOptions text="Escolha sua bebida" />
      <DrinkOption>
        {menu.drinks.map((drink) => (
          <Drink key={drink.id} drink={drink} />
        ))}
      </DrinkOption>
    </DrinksContainer>
  );
}
