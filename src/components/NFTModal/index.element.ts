import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const scaleUp = keyframes`
  from {
    transform: scale(0.3);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
`;

export const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.9);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  animation: ${fadeIn} 0.4s ease-out;
  padding: 20px;
  overflow-y: auto;
`;

export const ModalContent = styled.div`
  background: linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%);
  padding: 3rem;
  border-radius: 20px;
  width: auto;
  max-width: 80%;
  position: relative;
  animation: ${scaleUp} 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin: auto;

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 1rem;
    max-width: 80%;
  }
`;

export const NFTImage = styled.img`
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 70vh;
  object-fit: contain;
  border-radius: 15px;
  margin-bottom: 2rem;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  transform: scale(1);
  transition: transform 0.3s ease;

  @media (max-width: 667px) and (max-height: 375px) {
    margin-bottom: 1rem;
    max-height: 40vh;
  }

  &:hover {
    transform: scale(1.02);
  }
`;

export const NFTTitle = styled.h2`
  font-size: 2rem;
  color: #ffffff;
  margin-bottom: 1rem;
  text-align: center;

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 1rem;
    margin-bottom: 0.5rem;
  }
`;

export const NFTDescription = styled.p`
  color: #cccccc;
  font-size: 1.1rem;
  line-height: 1.6;
  text-align: center;
  margin-bottom: 1rem;

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 0.875rem;
    line-height: 1.4;
    margin-bottom: 0.5rem;
  }
`;

export const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: pointer;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s, transform 0.2s;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: scale(1.1);
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 667px) and (max-height: 375px) {
    top: 0.3rem;
    right: 0.3rem;
    width: 15px;
    height: 15px;
    font-size: 1.25rem;
  }
`;