import { useContext, useEffect } from 'react';
import Desserts from '../../components/Desserts/Desserts';
import Drinks from '../../components/Drinks/Drinks';
import FinishButton from '../../components/FinishButton/FinishButton';
import Snacks from '../../components/Snacks/Snacks';
import { useAuth } from '../../context/auth';
import { ItemsContext } from '../../context/items';
import { HomeContainer, PreviewNotice } from './style';

type HomePageProps = {
  embedded?: boolean;
};

export default function HomePage({ embedded = false }: HomePageProps) {
  const { isAdmin } = useAuth();
  const { setSelectedItems, setSelected } = useContext(ItemsContext);
  const isPreview = isAdmin || embedded;

  useEffect(() => {
    if (!isPreview) return;
    setSelectedItems([]);
    setSelected(false);
  }, [isPreview, setSelected, setSelectedItems]);

  return (
    <HomeContainer $embedded={embedded}>
      {isPreview ? (
        <PreviewNotice>
          {embedded
            ? 'Visualização do cardápio do cliente. Pedidos ficam desabilitados nesta prévia.'
            : 'Visualização do cardápio do cliente. Para gerenciar itens, use a Área admin.'}
        </PreviewNotice>
      ) : null}
      <Snacks />
      <Drinks />
      <Desserts />
      {!isPreview ? <FinishButton /> : null}
    </HomeContainer>
  );
}
