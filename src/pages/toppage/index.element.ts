import styled, { keyframes, css } from 'styled-components';

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px #4568ff, 0 0 10px #4568ff, 0 0 15px #4568ff; }
  50% { box-shadow: 0 0 10px #6B8AFF, 0 0 20px #6B8AFF, 0 0 30px #6B8AFF; }
  100% { box-shadow: 0 0 5px #4568ff, 0 0 10px #4568ff, 0 0 15px #4568ff; }
`;

const magicalBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export const TopPageWrapper = styled.div`
  width: 100%;
  // height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 18.5vh 10vh;
  overflow: auto;
  background: linear-gradient(
    45deg, 
    rgba(25, 25, 66, 0.8),
    rgba(46, 46, 96, 0.8),
    rgba(65, 65, 125, 0.8)
  );
  background-size: 400% 400%;
  animation: ${magicalBackground} 15s ease infinite;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='50' cy='50' r='2' fill='rgba(255,255,255,0.2)'/%3E%3C/svg%3E") repeat;
    opacity: 0.3;
    z-index: 0;
  }
`;

export const NFTCardGrid = styled.div<{ isPaused: boolean; shouldAnimate: boolean }>`
  display: flex;
  gap: 2vh;
  padding: 2vh;
  width: 90%;
  overflow-x: auto;
  align-items: flex-start;
  justify-content: center;
  flex: 1;
  min-height: 45vh;
  margin: 0 auto;
  scroll-behavior: smooth;
  position: relative;
  backdrop-filter: blur(5px);
  background: rgba(255, 255, 255, 0.05);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  
  & > * {
    flex: 0 0 20rem;
    animation: ${float} 6s ease-in-out infinite;
  }

  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none;
  scrollbar-width: none;
`;

export const StartButton = styled.button`
  background: linear-gradient(45deg, #4568ff, #6B8AFF, #4568ff);
  background-size: 200% auto;
  border: none;
  border-radius: 30px;
  padding: 2vh 4vh;
  font-size: 1.3vh;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  font-weight: bold;
  letter-spacing: 2px;
  position: relative;
  overflow: hidden;
  animation: ${glow} 3s infinite;
  margin-top: 4vh;

  &:hover {
    background-position: right center;
    transform: translateY(-3px) scale(1.05);
    letter-spacing: 3px;
  }

  &:active {
    transform: translateY(0) scale(0.95);
  }

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: rgba(255, 255, 255, 0.1);
    transform: rotate(45deg);
    transition: all 0.3s ease;
  }

  &:hover::before {
    transform: rotate(45deg) translateY(-50%);
  }
`;

export const Title = styled.h1`
  color: white;
  font-size: 3.5vh;
  margin-top: 5vh;
  margin-bottom: 3vh;
  text-align: center;
  font-weight: bold;
  text-transform: uppercase;
  letter-spacing: 3px;
  position: relative;
  text-shadow: 0 0 10px rgba(69, 104, 255, 0.5),
               0 0 20px rgba(69, 104, 255, 0.3),
               0 0 30px rgba(69, 104, 255, 0.2);
  
  &::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 60%;
    height: 2px;
    background: linear-gradient(90deg, 
      transparent, 
      rgba(69, 104, 255, 0.8), 
      transparent
    );
  }
`; 