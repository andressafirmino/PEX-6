import { useContext, useEffect } from 'react';
import Desserts from '../../components/Desserts/Desserts';
import Drinks from '../../components/Drinks/Drinks';
import FinishButton from '../../components/FinishButton/FinishButton';
import Snacks from '../../components/Snacks/Snacks';
import { useAuth } from '../../context/auth';
import { ItemsContext } from '../../context/items';
import { HomeContainer, PreviewNotice } from './style';

export default function HomePage() {
  const { isAdmin } = useAuth();
  const { setSelectedItems, setSelected } = useContext(ItemsContext);

  useEffect(() => {
    if (!isAdmin) return;
    setSelectedItems([]);
    setSelected(false);
  }, [isAdmin, setSelected, setSelectedItems]);

  return (
    <HomeContainer>
      {isAdmin ? (
        <PreviewNotice>
          Visualização do cardápio do cliente. Para gerenciar itens, use a Área admin.
        </PreviewNotice>
      ) : null}
      <Snacks />
      <Drinks />
      <Desserts />
      {!isAdmin ? <FinishButton /> : null}
    </HomeContainer>
  );
}
