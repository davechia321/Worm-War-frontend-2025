import styled from 'styled-components';

export const FooterWrapper = styled.footer`
  background-color: #1a1a1a;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #ffffff;
  font-size: 0.9vh;
  letter-spacing: 0.5px;
  // position: fixed;
  // width: 100%;
  // top: 0;
  // left: 0;
  // right: 0;
  border-top: 1px solid #333333;
`;

export const CopyrightText = styled.p`
  margin: 0;
  text-align: center;
  opacity: 0.8;
  transition: opacity 0.3s ease;
  
  &:hover {
    opacity: 1;
  }
`;
