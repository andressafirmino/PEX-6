import styled from 'styled-components';
import { colors } from '../../styles/theme';

export const PageContainer = styled.div`
  width: 100%;
  min-height: calc(100vh - 92px);
  margin-top: 92px;
  background-color: ${colors.pageBg};
  display: flex;
  justify-content: center;
  padding: 33px 24px 48px;
  box-sizing: border-box;
`;

export const Panel = styled.div`
  width: 100%;
  max-width: 720px;
  background-color: ${colors.cardBg};
  border: 1px solid ${colors.cardBorder};
  border-radius: 9px;
  padding: 28px 24px;
  box-shadow: 0px 0px 10px -4px rgba(0, 0, 0, 0.25);
  display: flex;
  flex-direction: column;
  gap: 20px;
  align-self: flex-start;
`;

export const Title = styled.h1`
  font-size: 22px;
  font-weight: 500;
  color: ${colors.text};
  margin: 0;
`;

export const Subtitle = styled.p`
  font-size: 14px;
  color: ${colors.textMuted};
  margin: -12px 0 0;
`;

export const CategorySection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const CategoryTitle = styled.h2`
  font-size: 16px;
  font-weight: 500;
  color: ${colors.text};
  margin: 0;
`;

export const ProductRow = styled.label`
  display: grid;
  grid-template-columns: 56px 1fr auto;
  gap: 12px;
  align-items: center;
  padding: 10px 12px;
  border: 1px solid ${colors.cardBorder};
  border-radius: 8px;
  background-color: ${colors.white};
  cursor: pointer;
`;

export const ProductThumb = styled.img`
  width: 56px;
  height: 56px;
  object-fit: contain;
  border-radius: 6px;
  background-color: ${colors.pageBg};
`;

export const ProductThumbPlaceholder = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 6px;
  background-color: ${colors.pageBg};
`;

export const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`;

export const ProductName = styled.span`
  font-size: 15px;
  color: ${colors.text};
  font-weight: 500;
`;

export const ProductMeta = styled.span`
  font-size: 13px;
  color: ${colors.textMuted};
`;

export const VisibilityToggle = styled.input`
  width: 18px;
  height: 18px;
  accent-color: ${colors.accent};
  cursor: pointer;
`;

export const EmptyCategory = styled.p`
  font-size: 14px;
  color: ${colors.textMuted};
  margin: 0;
`;

export const Actions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 4px;
`;

export const SaveButton = styled.button`
  width: 100%;
  height: 40px;
  border: none;
  border-radius: 50px;
  background-color: ${colors.accent};
  color: ${colors.white};
  font-size: 15px;
  cursor: pointer;
  transition: background-color 0.3s;

  &:hover:not(:disabled) {
    background-color: ${colors.accentHover};
  }

  &:disabled {
    background-color: ${colors.disabled};
    cursor: not-allowed;
  }
`;

export const SecondaryButton = styled.button`
  width: 100%;
  height: 40px;
  border: 1px solid ${colors.brand};
  border-radius: 50px;
  background-color: transparent;
  color: ${colors.brand};
  font-size: 15px;
  cursor: pointer;
`;

export const Message = styled.p<{ $variant: 'error' | 'success' }>`
  font-size: 14px;
  margin: 0;
  color: ${(props) => (props.$variant === 'error' ? colors.error : colors.success)};
`;

export const NavLinks = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
`;

export const TextLink = styled.a`
  font-size: 14px;
  color: ${colors.brand};
  cursor: pointer;
`;
