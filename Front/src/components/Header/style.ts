import styled from 'styled-components';

export const HeaderContainer = styled.div`
  width: 100%;
  height: 92px;
  background-color: #cf2b2b;
  box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 10px 0 10px 0;
`;

export const TitleHeader = styled.p`
  font-size: 40px;
  font-weight: 400;
  color: #ffffff;
  margin-bottom: 5px;
`;

export const SubtitleHeader = styled.p`
  font-size: 18px;
  font-weight: 400;
  color: #ffffff;
`;

export const AdminLink = styled.a`
  position: absolute;
  top: 16px;
  right: 20px;
  font-size: 14px;
  font-weight: 500;
  color: #ffffff;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;
