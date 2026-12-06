import styled from 'styled-components';

export const HomeContainer = styled.div<{ $embedded?: boolean }>`
  width: 100%;
  max-width: 100%;
  background-color: #f0f0f0;
  display: flex;
  flex-direction: column;
  padding: 33px;
  overflow-x: hidden;
  box-sizing: border-box;

  ${({ $embedded }) =>
    $embedded
      ? `
    min-height: 100%;
    margin: 0;
  `
      : `
    height: 100vh;
    margin: 92px 0 30px 0;
  `}
`;

export const PreviewNotice = styled.p`
  margin: 0 0 12px;
  font-size: 14px;
  color: #666666;
`;
