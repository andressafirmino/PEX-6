import { useContext } from 'react';
import Snack from '../Snack/Snack';
import TextOptions from '../TextOptions/TextOptions';
import { SnackOption, SnacksContainer } from './style';
import { ItemsContext } from '../../context/items';

export default function Snacks() {
  const { menu } = useContext(ItemsContext);

  return (
    <SnacksContainer>
      <TextOptions text="Escolha seu lanche" />
      <SnackOption>
        {menu.snacks.map((snack) => (
          <Snack key={snack.id} snack={snack} />
        ))}
      </SnackOption>
    </SnacksContainer>
  );
}
