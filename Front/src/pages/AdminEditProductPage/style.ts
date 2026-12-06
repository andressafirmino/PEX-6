import styled from 'styled-components';
import { colors } from '../../styles/theme';

export const MetaLine = styled.p`
  font-size: 14px;
  color: ${colors.textMuted};
  margin: 0;

  strong {
    color: ${colors.text};
    font-weight: 500;
  }
`;

export const CurrentImageLabel = styled.span`
  font-size: 14px;
  color: ${colors.text};
`;

export const ImageChoiceGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const ImageChoiceOption = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: ${colors.text};
  cursor: pointer;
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
