import styled from 'styled-components';
import { colors } from '../../styles/theme';

export const QuantityControlsContainer = styled.div`
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 6px;
`;

export const QuantityButton = styled.button`
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 50%;
  background-color: ${colors.accent};
  color: ${colors.white};
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;

  &:hover {
    background-color: ${colors.accentHover};
  }
`;

export const QuantityValue = styled.span`
  min-width: 14px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  color: ${colors.text};
`;
