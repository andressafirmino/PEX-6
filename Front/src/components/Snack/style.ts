import styled from 'styled-components';

export const SnackContainer = styled.div`
  width: 172px;
  height: 216px;
  display: flex;
  flex-direction: column;
  background-color: rgb(255, 255, 255);
  box-shadow: 0px 0px 10px -4px rgba(0, 0, 0, 0.25);
  border-radius: 9px;
  margin-right: 5px;
  flex-shrink: 0;
  padding: 14px;
  position: relative;
  z-index: 0;
`;

export const ImageSnack = styled.img`
  width: 144px;
  height: 87px;
  border-radius: 5px;
  border: solid 1px rgb(232, 217, 217);
  margin-bottom: 3px;
  object-fit: contain;
`;

export const NameSnack = styled.div`
  height: 35px;
  p {
    font-size: 15px;
    font-weight: 700;
    color: #333333;
    word-wrap: break-word;
    white-space: normal;
  }
`;

export const DescriptionSnack = styled.div`
  height: 60px;
  display: flex;
  align-items: center;
  p {
    font-size: 14px;
    font-weight: 300;
    color: #a6a6a6;
    word-wrap: break-word;
    white-space: normal;
  }
`;

export const PriceSnack = styled.div`
  min-height: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  p {
    font-size: 16px;
    font-weight: 400;
    color: #000000;
    word-wrap: break-word;
    white-space: normal;
  }
`;
