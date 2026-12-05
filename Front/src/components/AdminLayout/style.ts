import { NavLink } from 'react-router-dom';
import styled from 'styled-components';
import { colors } from '../../styles/theme';

const SIDEBAR_WIDTH = '240px';

export const LayoutShell = styled.div`
  display: flex;
  height: 100vh;
  overflow: hidden;
  background-color: ${colors.pageBg};

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Sidebar = styled.aside`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 20;
  width: ${SIDEBAR_WIDTH};
  height: 100vh;
  background-color: ${colors.brand};
  color: ${colors.white};
  display: flex;
  flex-direction: column;
  padding: 24px 16px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    position: sticky;
    width: 100%;
    height: auto;
    padding: 16px;
    box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  }
`;

export const BrandBlock = styled.div`
  margin-bottom: 28px;
  padding: 0 8px;

  @media (max-width: 768px) {
    margin-bottom: 16px;
  }
`;

export const BrandTitle = styled.p`
  font-size: 28px;
  font-weight: 400;
  color: ${colors.white};
  margin: 0 0 4px;
`;

export const BrandSubtitle = styled.p`
  font-size: 13px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
`;

export const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;

  @media (max-width: 768px) {
    flex: none;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }
`;

export const SidebarLink = styled(NavLink)`
  display: block;
  padding: 12px 14px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  color: ${colors.white};
  text-decoration: none;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
  }

  &.active {
    background-color: rgba(255, 255, 255, 0.22);
  }

  @media (max-width: 768px) {
    flex: 1 1 auto;
    text-align: center;
    padding: 10px 12px;
    font-size: 14px;
  }
`;

export const LogoutButton = styled.button`
  margin-top: auto;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid rgba(255, 255, 255, 0.55);
  border-radius: 8px;
  background-color: transparent;
  color: ${colors.white};
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
  }

  @media (max-width: 768px) {
    margin-top: 12px;
  }
`;

export const MainArea = styled.main`
  flex: 1;
  min-width: 0;
  margin-left: ${SIDEBAR_WIDTH};
  height: 100vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    width: 100%;
    margin-left: 0;
    height: auto;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
`;
