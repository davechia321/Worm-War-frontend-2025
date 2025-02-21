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
  flex: 1;
  max-width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  position: relative;
  overflow: hidden;
`;

export const NFTCardGrid = styled.div<{ isPaused?: boolean; shouldAnimate?: boolean }>`
  display: flex;
  gap: 32px;
  width: fit-content;
  padding: 40px 0;
  overflow-x: auto;
  overflow-y: hidden;
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
  animation: ${props => props.shouldAnimate ? css`${scrollLeft} 100s linear infinite` : 'none'};
  animation-play-state: ${props => props.isPaused ? 'paused' : 'running'};
  cursor: grab;
  user-select: none;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  
  /* Smooth scrolling */
  scroll-snap-type: x proximity;
  scroll-padding: 0 20px;
  
  &:active {
    cursor: grabbing;
    animation-play-state: paused;
    scroll-behavior: auto;
  }
  
  /* Hide scrollbar but keep functionality */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    display: none;
  }
  
  /* Prevent card squishing on smaller screens */
  & > * {
    flex: 0 0 auto;
    scroll-snap-align: center;
  }

  /* Reset animation position when it ends */
  @keyframes resetPosition {
    from { transform: translateX(-33.33%); }
    to { transform: translateX(0); }
  }

  &:hover {
    animation-play-state: paused;
  }

  /* Momentum-based scrolling for touch devices */
  @media (hover: none) {
    -webkit-overflow-scrolling: touch;
    scroll-behavior: smooth;
  }
`;

export const StartButton = styled.button`
  background: linear-gradient(45deg, #4568ff, #6B8AFF);
  border: none;
  border-radius: 30px;
  padding: 16px 48px;
  font-size: 1.2rem;
  color: white;
  cursor: pointer;
  margin-top: 00px;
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
  margin-bottom: 10px;
  text-align: center;
  font-weight: bold;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`; 