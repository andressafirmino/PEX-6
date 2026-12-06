import { useContext } from 'react';
import TextOptions from '../TextOptions/TextOptions';
import { DessertOption, DessertsContainer } from './style';
import Dessert from '../Dessert/Dessert';
import { ItemsContext } from '../../context/items';

export default function Desserts() {
  const { menu } = useContext(ItemsContext);

  return (
    <DessertsContainer>
      <TextOptions text="Escolha sua sobremesa" />
      <DessertOption>
        {menu.desserts.map((dessert) => (
          <Dessert key={dessert.id} dessert={dessert} />
        ))}
      </DessertOption>
    </DessertsContainer>
  );
}
