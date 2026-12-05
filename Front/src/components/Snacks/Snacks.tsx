import { useContext } from 'react';
import Snack from '../Snack/Snack';
import TextOptions from '../TextOptions/TextOptions';
import { SnackOption, SnacksContainer } from './style';
import { ItemsContext } from '../../context/items';
import { useAuth } from '../../context/auth';

export default function Snacks() {
  const { menu, setSelectedItems } = useContext(ItemsContext);
  const { isAdmin } = useAuth();

  function toggleItems(name: string) {
    if (isAdmin) return;

    const item = menu.snacks.find((snack) => snack.name === name);
    if (!item) return;

    setSelectedItems((prevItems) => {
      const isSelected = prevItems.some((selected) => selected.name === name);

      return isSelected
        ? prevItems.filter((selected) => selected.name !== name)
        : [...prevItems, item];
    });
  }

  return (
    <SnacksContainer>
      <TextOptions text="Escolha seu lanche" />
      <SnackOption>
        {menu.snacks.length > 0 &&
          menu.snacks.map((snack, i) => (
            <div
              key={i}
              onClick={() => toggleItems(snack.name)}
              style={isAdmin ? { cursor: 'default' } : undefined}
            >
              <Snack snack={snack} />
            </div>
          ))}
      </SnackOption>
    </SnacksContainer>
  );
}