import axios from 'axios';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '../../components/Header/Header';
import { useAuth } from '../../context/auth';
import type {
  AdminMenuItemType,
  AdminMenuType,
  ProductCategory,
  ProductVisibilityUpdate,
} from '../../protocols';
import { createEmptyMenu, PRODUCT_CATEGORY_OPTIONS } from '../../protocols';
import { productsService } from '../../services';
import AdminCategorySection from './AdminCategorySection';
import {
  Actions,
  EmptyCategory,
  Message,
  NavLinks,
  PageContainer,
  Panel,
  SaveButton,
  SecondaryButton,
  Subtitle,
  TextLink,
  Title,
} from './style';
import { flattenMenu, getErrorMessage } from './utils';

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

export default function AdminMenuPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const savingLock = useRef(false);
  const [menu, setMenu] = useState<AdminMenuType>(createEmptyMenu<AdminMenuItemType>());
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [feedback, setFeedback] = useState('');

  const isSaving = saveStatus === 'saving';

  const handleAuthError = useCallback(
    (err: unknown) => {
      if (axios.isAxiosError(err) && err.response?.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return true;
      }
      return false;
    },
    [logout, navigate],
  );

  const loadMenu = useCallback(async () => {
    setLoading(true);
    setFeedback('');
    setSaveStatus('idle');
    try {
      const data = await productsService.getAdminProducts();
      setMenu(data);
    } catch (err) {
      if (handleAuthError(err)) return;
      setSaveStatus('error');
      setFeedback(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [handleAuthError]);

  useEffect(() => {
    void loadMenu();
  }, [loadMenu]);

  const hasProducts = useMemo(() => flattenMenu(menu).length > 0, [menu]);

  function toggleVisibility(category: ProductCategory, productId: number) {
    if (saveStatus === 'success' || saveStatus === 'error') {
      setSaveStatus('idle');
      setFeedback('');
    }
    setMenu((prev) => ({
      ...prev,
      [category]: prev[category].map((item) =>
        item.id === productId ? { ...item, isVisible: !item.isVisible } : item,
      ),
    }));
  }

  async function handleSave() {
    if (savingLock.current || isSaving) return;
    savingLock.current = true;
    setSaveStatus('saving');
    setFeedback('');

    const products: ProductVisibilityUpdate[] = flattenMenu(menu).map((item) => ({
      id: item.id,
      isVisible: item.isVisible,
    }));

    try {
      const updated = await productsService.updateVisibility(products);
      setMenu(updated);
      setSaveStatus('success');
      setFeedback('Visibilidade do cardápio salva.');
    } catch (err) {
      if (handleAuthError(err)) return;
      setSaveStatus('error');
      setFeedback(getErrorMessage(err));
    } finally {
      savingLock.current = false;
    }
  }

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <>
      <Header />
      <PageContainer>
        <Panel>
          <Title>Gerenciar cardápio</Title>
          <Subtitle>
            Marque os produtos que o cliente verá. As alterações só valem após Salvar.
          </Subtitle>

          {loading ? <EmptyCategory>Carregando produtos...</EmptyCategory> : null}

          {!loading && !hasProducts ? (
            <EmptyCategory>Nenhum produto cadastrado ainda.</EmptyCategory>
          ) : null}

          {!loading
            ? PRODUCT_CATEGORY_OPTIONS.map(({ value, label }) => (
                <AdminCategorySection
                  key={value}
                  label={label}
                  products={menu[value]}
                  onToggle={(productId) => toggleVisibility(value, productId)}
                />
              ))
            : null}

          {saveStatus === 'error' && feedback ? (
            <Message $variant="error">{feedback}</Message>
          ) : null}
          {saveStatus === 'success' && feedback ? (
            <Message $variant="success">{feedback}</Message>
          ) : null}

          <Actions>
            <SaveButton
              key={saveStatus}
              type="button"
              onClick={() => void handleSave()}
              disabled={loading || isSaving || !hasProducts}
            >
              {isSaving ? 'Salvando...' : 'Salvar'}
            </SaveButton>
            <SecondaryButton type="button" onClick={handleLogout}>
              Sair
            </SecondaryButton>
          </Actions>

          <NavLinks>
            <TextLink as={Link} to="/admin/cadastro">
              Cadastrar produto
            </TextLink>
            <TextLink as={Link} to="/">
              Ver cardápio do cliente
            </TextLink>
          </NavLinks>
        </Panel>
      </PageContainer>
    </>
  );
}
