import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/auth';
import {
  BrandBlock,
  BrandSubtitle,
  BrandTitle,
  LayoutShell,
  LogoutButton,
  MainArea,
  NavList,
  Sidebar,
  SidebarLink,
} from './style';

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <LayoutShell>
      <Sidebar>
        <BrandBlock>
          <BrandTitle>É pra já!</BrandTitle>
          <BrandSubtitle>Área administrativa</BrandSubtitle>
        </BrandBlock>

        <NavList>
          <SidebarLink to="/admin/cardapio">Gerenciamento de cardápio</SidebarLink>
          <SidebarLink to="/admin/cadastro">Cadastrar produto</SidebarLink>
          <SidebarLink to="/admin/preview">Ver cardápio do cliente</SidebarLink>
        </NavList>

        <LogoutButton type="button" onClick={handleLogout}>
          Sair
        </LogoutButton>
      </Sidebar>

      <MainArea>
        <Outlet />
      </MainArea>
    </LayoutShell>
  );
}
