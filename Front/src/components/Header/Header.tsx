import { Link } from 'react-router-dom';
import { useAuth } from '../../context/auth';
import {
  AdminLink,
  HeaderContainer,
  SubtitleHeader,
  TitleHeader,
} from './style';

export default function Header() {
  const { isAdmin } = useAuth();

  return (
    <HeaderContainer>
      <TitleHeader>É pra já!</TitleHeader>
      <SubtitleHeader>Seu lanche em até 30min</SubtitleHeader>
      {isAdmin ? (
        <AdminLink as={Link} to="/admin/cardapio">
          Área admin
        </AdminLink>
      ) : null}
    </HeaderContainer>
  );
}
