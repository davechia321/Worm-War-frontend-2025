import styled, { css, keyframes } from 'styled-components';

const glowAnimation = keyframes`
  0% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
  50% { box-shadow: 0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.3), 0 0 30px rgba(255,255,255,0.2); }
  100% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
`;

const battleFlashAnimation = keyframes`
  0% { background: rgba(255, 255, 255, 0.02); }
  50% { background: rgba(255, 255, 255, 0.1); }
  100% { background: rgba(255, 255, 255, 0.02); }
`;

const vsTextAnimation = keyframes`
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.05; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.1; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.05; }
`;

export const GamePageContainer = styled.div<{ backgroundImg?: string }>`
  position: relative;
  min-height: calc(100vh - 160px);
  margin: 40px 0;
  background: ${props => `url(${props.backgroundImg}) no-repeat center center fixed`};
  background-size: cover;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow-x: hidden;
  overflow-y: auto;

  @media (max-width: 1440px) {
    padding: 2rem 1rem;
  }

  // @media (max-width: 667px) and (max-height: 375px) {
  //   min-height: 100vh;
  //   margin: 0;
  //   padding: 2vh 2vw;
  //   justify-content: flex-start;
  // }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: 
      radial-gradient(circle at 20% 30%, rgba(103, 58, 183, 0.1) 0%, transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(156, 39, 176, 0.1) 0%, transparent 40%);
    pointer-events: none;
  }
`;

export const BattleSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: 95%;
  max-width: 1200px;
  min-height: 500px;
  position: relative;
  padding: 3rem 3rem;
  background: rgba(255, 255, 255, 0.02);
  border-radius: 30px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 
    0 0 40px rgba(103, 58, 183, 0.1),
    0 0 80px rgba(156, 39, 176, 0.05);
  backdrop-filter: blur(10px);
  animation: ${battleFlashAnimation} 3s ease-in-out infinite;

  @media (max-width: 1024px) {
    min-height: 450px;
    padding: 2.5rem 2rem;
    gap: 2rem;
  }

  @media (max-width: 768px) {
    width: 98%;
    min-height: 400px;
    padding: 2rem 1.5rem;
    gap: 1.5rem;
  }

  // @media (max-width: 667px) and (max-height: 375px) {
  //   min-height: 55vh;
  //   max-height: 60vh;
  //   padding: 1vh 2vw;
  //   width: calc(100% - 4vw);
  //   gap: 1vh;
  //   margin: 1vh auto;
    
  //   &::before {  // VS text
  //     font-size: 12vw;
  //     opacity: 0.03;
  //   }

  //   .corner {
  //     width: 4vw;
  //     height: 4vw;
      
  //     &.top-left, &.top-right {
  //       top: 1vh;
  //     }
      
  //     &.bottom-left, &.bottom-right {
  //       bottom: 1vh;
  //     }
      
  //     &.top-left, &.bottom-left {
  //       left: 1vw;
  //     }
      
  //     &.top-right, &.bottom-right {
  //       right: 1vw;
  //     }
  //   }
  // }

  &::before {
    content: 'VS';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 8rem;
    font-weight: 900;
    background: linear-gradient(135deg, 
      rgba(255, 255, 255, 0.1),
      rgba(103, 58, 183, 0.2)
    );
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-shadow: 0 0 30px rgba(255,255,255,0.1);
    z-index: 0;
    animation: ${vsTextAnimation} 3s ease-in-out infinite;
  }

  &::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 30px;
    padding: 1px;
    background: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.1),
      rgba(103, 58, 183, 0.3),
      rgba(156, 39, 176, 0.3),
      rgba(255, 255, 255, 0.1)
    );
    -webkit-mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    pointer-events: none;
  }

  // Enhanced corner decorations
  .corner {
    position: absolute;
    display: none;
    width: 50px;
    height: 50px;
    border: 2px solid rgba(255, 255, 255, 0.2);
    transition: all 0.3s ease;
    
    &.top-left {
      top: 20px;
      left: 20px;
      border-right: none;
      border-bottom: none;
      border-radius: 12px 0 0 0;
      box-shadow: -2px -2px 10px rgba(255, 255, 255, 0.1);
    }
    
    &.top-right {
      top: 20px;
      right: 20px;
      border-left: none;
      border-bottom: none;
      border-radius: 0 12px 0 0;
      box-shadow: 2px -2px 10px rgba(255, 255, 255, 0.1);
    }
    
    &.bottom-left {
      bottom: 20px;
      left: 20px;
      border-right: none;
      border-top: none;
      border-radius: 0 0 0 12px;
      box-shadow: -2px 2px 10px rgba(255, 255, 255, 0.1);
    }
    
    &.bottom-right {
      bottom: 20px;
      right: 20px;
      border-left: none;
      border-top: none;
      border-radius: 0 0 12px 0;
      box-shadow: 2px 2px 10px rgba(255, 255, 255, 0.1);
    }
  }

  &:hover {
    .corner {
      border-color: rgba(255, 255, 255, 0.3);
      box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
    }
  }

  // Add energy lines
  &::before, &::after {
    content: '';
    position: absolute;
    width: 100%;
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 255, 255, 0.2),
      transparent
    );
    animation: ${glowAnimation} 2s ease-in-out infinite;
  }

  &::before {
    top: 0;
  }

  &::after {
    bottom: 0;
  }
`;


export const BattleLevel = styled.div`
  color:rgb(255, 251, 192);  // Light purple color
  text-align: center;
  margin-top: 1rem;
  font-weight: 600;
  font-size: 2rem;
  font-family: 'Poppins', sans-serif;
  text-shadow: 
    0 0 10px rgba(165, 180, 252, 0.5),
    0 0 20px rgba(165, 180, 252, 0.3);
  
  h3 {
    margin: 0;
    font-size: 1.4rem;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    margin-top: 7vh;
    font-size: 3vh;
  }
`;


export const ButtonSection = styled.div`
  display: flex;
  // // gap: 1.5rem;
  // // margin-top: 0.5rem;
  // z-index: 1;
  // background: rgba(255,255,255,0.05);
  // padding: 1.5rem 2rem;
  // border-radius: 20px;
  // backdrop-filter: blur(10px);
  flex-wrap: wrap;
  justify-content: center;

  @media (max-width: 768px) {
    gap: 1rem;
    padding: 1rem;
    width: 100%;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    gap: 1vh;
    padding: 1vh;
    
    .new-card-button {
      gap: 1vw;
    }
  }

  .new-card-button {
    display: flex;
    gap: 1.5rem;

    @media (max-width: 768px) {
      gap: 1rem;
      width: 100%;
      justify-content: center;
    }
  }
`;

export const ActionButton = styled.button<{ variant?: string }>`
  padding: 1rem 2rem;
  border-radius: 12px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  
  @media (max-width: 768px) {
    padding: 0.8rem 1.5rem;
    font-size: 0.9rem;
    width: ${props => props.variant === 'retry' || props.variant === 'next' ? '100%' : 'auto'};
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 1vh 2vw;
    font-size: 1.8vh;
    border-radius: 1vh;
    max-width: 15vw;
  }

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: translateY(1px);
  }
  
  ${props => {
    switch (props.variant) {
      case 'retry':
        return `
          background: linear-gradient(135deg, #ff4757, #ff6b81);
          color: white;
          box-shadow: 0 4px 15px rgba(255,71,87,0.3);
        `;
      case 'retry-disabled':
        return `
          background: linear-gradient(135deg, #ff4757, #ff6b81);
          color: white;
          box-shadow: 0 4px 15px rgba(138, 55, 62, 0.3);
          cursor: not-allowed;
          opacity: 0.7;
        `;
      case 'sell':
        return `
          background: linear-gradient(135deg, #ffa502, #ffb731);
          color: white;
          box-shadow: 0 4px 15px rgba(255,165,2,0.3);
        `;
      case 'sell-disabled':
        return `
          background: linear-gradient(135deg, #8B7355, #A0522D);
          color: rgba(255, 255, 255, 0.6);
          cursor: not-allowed;
          opacity: 0.7;
        `;
      case 'recruit':
        return `
          background: linear-gradient(135deg, #2ed573, #7bed9f);
          color: white;
          box-shadow: 0 4px 15px rgba(46,213,115,0.3);
        `;
      case 'recruit-disabled':
        return `
          background: linear-gradient(135deg, #1a472a, #2d5a3f);
          color: rgba(255, 255, 255, 0.6);
          cursor: not-allowed;
          opacity: 0.7;
        `;
      case 'next':
        return `
          background: linear-gradient(135deg, #1e90ff, #70a1ff);
          color: white;
          box-shadow: 0 4px 15px rgba(30,144,255,0.3);
        `;
      case 'next-disabled':
        return `
          background: linear-gradient(135deg, #1e90ff, #70a1ff);
          color: white;
          box-shadow: 0 4px 15px rgba(44, 77, 109, 0.3);
          cursor: not-allowed;
          opacity: 0.7;
        `;
      default:
        return `
          background: linear-gradient(135deg, #f1f2f6, #dfe4ea);
          color: #2f3542;
        `;
    }
  }}
`;

export const GameFooter = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 150px;

  @media (max-width: 768px) {
    height: 120px;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    height: 25vh;
    padding: 1vh 1vw;
  }

  background: linear-gradient(
    to bottom,
    transparent,
    rgba(26, 16, 52, 0.95) 20%
  );
  backdrop-filter: blur(20px);
  padding: 1.5rem;
  border-top: 1px solid rgba(255,255,255,0.1);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      to right,
      transparent,
      rgba(255,255,255,0.2),
      transparent
    );
  }
`;
