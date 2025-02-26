import styled from 'styled-components';

export const NFTCardWrapper = styled.div`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 20px;
  width: 280px;
  margin: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s ease;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  cursor: grab;
  
  @media (max-width: 667px) and (max-height: 375px) {
    width: 180px;
    padding: 10px;
    margin: 4px;
  }
  
  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: 0 15px 45px rgba(69, 104, 255, 0.2);
    border: 1px solid rgba(69, 104, 255, 0.3);
  }
  
  &:active {
    cursor: grabbing;
  }
`;

export const NFTImage = styled.img`
  width: 100%;
  height: 340px;
  object-fit: cover;
  border-radius: 16px;
  margin-bottom: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease;
  
  @media (max-width: 667px) and (max-height: 375px) {
    height: 160px;
    margin-bottom: 8px;
  }
  
  &:hover {
    transform: scale(1.02);
  }
`;

export const NFTTitle = styled.h3`
  color: #ffffff;
  font-size: 1rem;
  margin: 12px 0;
  font-weight: 600;
  text-align: center;
  background: linear-gradient(135deg, #fff 0%, #4568ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 2px 10px rgba(69, 104, 255, 0.3);
  
  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 0.75rem;
    margin: 6px 0;
  }
`;

export const NFTDescription = styled.p`
  color: rgba(255, 255, 255, 0.8);
  font-size: 1rem;
  text-align: center;
  line-height: 1.5;
  margin-top: 8px;
`; 