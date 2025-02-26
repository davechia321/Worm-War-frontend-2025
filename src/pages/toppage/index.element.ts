import styled, { keyframes, css } from 'styled-components';

const scrollLeft = keyframes`
  0% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-33.33%); /* Move by one set of cards */
  }
`;

export const TopPageWrapper = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  overflow-y: auto;

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 1rem;
  }
`;

export const NFTCardGrid = styled.div<{ isPaused: boolean; shouldAnimate: boolean }>`
  display: flex;
  gap: 2rem;
  padding: 2rem;
  overflow-x: auto;
  width: 100%;
  flex-wrap: wrap;
  justify-content: center;
  align-items: flex-start;
  flex: 1;
  max-width: 1600px;
  margin: 0 auto;

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 1rem;
    gap: 1rem;
    max-width: 100%;
  }

  /* Hide scrollbar but keep functionality */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

export const StartButton = styled.button`
  background: linear-gradient(45deg, #4568ff, #6B8AFF);
  border: none;
  border-radius: 30px;
  padding: 16px 48px;
  font-size: 1.2rem;
  color: white;
  cursor: pointer;
  margin-top: 100px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  text-transform: uppercase;
  font-weight: bold;
  letter-spacing: 1px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(69, 104, 255, 0.3);
  }

  &:active {
    transform: translateY(0);
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 10px 32px;
    font-size: 1rem;
    margin-top: 10px;
  }
`;

export const Title = styled.h1`
  color: white;
  font-size: 2.5rem;
  margin-bottom: 10px;
  text-align: center;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 667px) and (max-height: 375px) {
    margin-top: 10vh;
    font-size: 0.8rem;
    margin-bottom: 5px;
  }
`; 