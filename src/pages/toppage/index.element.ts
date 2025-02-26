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
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  overflow: auto;
`;

export const NFTCardGrid = styled.div<{ isPaused: boolean; shouldAnimate: boolean }>`
  display: flex;
  gap: 2rem;
  padding: 2rem;
  width: 90%; // Account for parent padding
  overflow-x: auto;
  align-items: flex-start;
  justify-content: flex-start;
  flex: 1;
  height: 45vh;
  margin: 0 auto;
  scroll-behavior: smooth;
  
  /* Ensure cards don't shrink */
  & > * {
    flex: 0 0 20rem; // Fixed width of 20rem, no growing or shrinking
  }
  
  /* For better touch scrolling on mobile */
  -webkit-overflow-scrolling: touch;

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
  padding: 1rem 2rem;
  font-size: 1.2rem;
  color: white;
  cursor: pointer;
  // margin-top: 10vh;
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
`;

export const Title = styled.h1`
  color: white;
  font-size: 2.5rem;
  margin-top: 10vh;
  margin-bottom: 0.2rem;
  text-align: center;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`; 