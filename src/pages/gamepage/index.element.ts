import styled, { css, keyframes } from 'styled-components';
import backgroundImage from "../../assets/backgrounds/background.jpg";

const glowAnimation = keyframes`
  0% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
  50% { box-shadow: 0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.3), 0 0 30px rgba(255,255,255,0.2); }
  100% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
`;

const floatAnimation1 = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(10px); }
  100% { transform: translateX(0px); }
`;

const floatAnimation2 = keyframes`
  0% { transform: translateX(0px); }
  50% { transform: translateX(-10px); }
  100% { transform: translateX(0px); }
`;

const floatAnimation3 = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const cardShadowAnimation = keyframes`
  // 0% { box-shadow: 0 0 10px rgba(46,213,115,0.3); }
  // 50% { box-shadow: 0 0 20px rgba(46,213,115,0.5); }
  // 100% { box-shadow: 0 0 10px rgba(46,213,115,0.3); }
`;

const recruitableCardAnimation = keyframes`
  0% { box-shadow: 0 0 10px rgba(30,144,255,0.3); } 
  50% { box-shadow: 0 0 60px rgba(30,144,255,0.6), 0 0 30px rgba(30,144,255,0.4); }
  100% { box-shadow: 0 0 10px rgba(30,144,255,0.3); }
`;

const questionMarkAnimation = keyframes`
  0% { transform: rotate(0deg); }
  // 50% { transform: rotate(-180deg); }
  100% { transform: rotate(-360deg); }
`;

const flipAnimation = keyframes`
  // 0% { transform: rotateY(0deg); }
  // 100% { transform: rotateY(-180deg); }
`;

const multiplyMarkAnimation = keyframes`
  0% { opacity: 0; transform: scale(0.8); }
  100% { opacity: 1; transform: scale(1); }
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

const battleEffectAnimation = keyframes`
  0% { transform: scale(0.8); opacity: 0; }
  50% { transform: scale(1.2); opacity: 0.7; }
  100% { transform: scale(0.8); opacity: 0; }
`;

const sparkleAnimation = keyframes`
  0% { transform: translate(0, 0) scale(0); opacity: 0; }
  50% { transform: translate(var(--tx), var(--ty)) scale(1); opacity: 1; }
  100% { transform: translate(calc(var(--tx) * 2), calc(var(--ty) * 2)) scale(0); opacity: 0; }
`;

const vsAnimation = keyframes`
  0% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
  50% { transform: translate(-50%, -50%) scale(1.1); opacity: 1; }
  100% { transform: translate(-50%, -50%) scale(1); opacity: 0.7; }
`;

const battleCardBase = css`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.1);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  position: relative;
  // overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    transform: rotate(45deg);
    pointer-events: none;
  }

  &:hover {
    transform: scale(1.05) translateY(-10px);
    border: 2px solid rgba(255, 255, 255, 0.3);
    animation: ${glowAnimation} 2s ease-in-out infinite;
  }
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

  @media (max-width: 1440px) {
    padding: 2rem 1rem;
  }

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

export const CardContainer = styled.div`
  display: flex;
  gap: 10rem;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 1.5rem;

  // Add energy beam effect between cards
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 60%;
    height: 4px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 215, 0, 0.5),
      rgba(255, 140, 0, 0.5),
      transparent
    );
    filter: blur(2px);
    opacity: 0.7;
  }

  @media (max-width: 1024px) {
    gap: 3rem;
    padding: 1rem;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;

    &::before {
      width: 4px;
      height: 60%;
      background: linear-gradient(
        180deg,
        transparent,
        rgba(255, 215, 0, 0.5),
        rgba(255, 140, 0, 0.5),
        transparent
      );
    }
  }
`;

export const BattleCard1 = styled.div<{ small?: boolean; summoning?: boolean; isPadding?: boolean }>`
  ${battleCardBase}
  border-radius: ${props => props.small ? '12px' : '20px'};
    padding: ${props => !!props.isPadding ? '1rem' : '0rem'};
  width: ${props => props.small ? '100px' : '220px'};
  height: ${props => props.small ? '120px' : '270px'};
  
  @media (max-width: 1024px) {
    width: ${props => props.small ? '90px' : '200px'};
    height: ${props => props.small ? '135px' : '250px'};
  }

  @media (max-width: 768px) {
    width: ${props => props.small ? '80px' : '200px'};
    height: ${props => props.small ? '120px' : '240px'};
  }

  ${props => props.summoning && css`
    animation: ${floatAnimation1} 0.2s ease-in-out infinite;
  `}
`;

export const BattleCard2 = styled.div<{ small?: boolean; summoning?: boolean; isPadding?: boolean }>`
  ${battleCardBase}
  border-radius: ${props => props.small ? '12px' : '20px'};
  padding: ${props => !!props.isPadding ? '1rem' : '0rem'};
  width: ${props => props.small ? '100px' : '220px'};
  height: ${props => props.small ? '120px' : '270px'};
  
  @media (max-width: 1024px) {
    width: ${props => props.small ? '90px' : '200px'};
    height: ${props => props.small ? '135px' : '250px'};
  }

  @media (max-width: 768px) {
    width: ${props => props.small ? '80px' : '200px'};
    height: ${props => props.small ? '120px' : '240px'};
  }

  ${props => props.summoning && css`
    animation: ${floatAnimation2} 0.2s ease-in-out infinite;
  `}
`;

export const BattleCard3 = styled.div<{ small?: boolean; isRecruitActive?: boolean; isRecruitableCard?: boolean; active?: boolean }>`
  ${battleCardBase}
  border-radius: ${props => props.small ? '12px' : '20px'};
  min-padding: ${props => props.small ? '0.5rem' : '1rem'};
  min-width: ${props => props.small ? '100px' : '250px'};
  min-height: ${props => props.small ? '120px' : '300px'};
  max-padding: ${props => props.small ? '0.5rem' : '1rem'};
  max-width: ${props => props.small ? '100px' : '250px'};
  max-height: ${props => props.small ? '120px' : '300px'};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  
  ${props => !props.active && css`
    opacity: 0.5;
    pointer-events: none;
  `}

  @media (max-width: 1024px) {
    width: ${props => props.small ? '90px' : '220px'};
    height: ${props => props.small ? '135px' : '270px'};
  }

  @media (max-width: 768px) {
    width: ${props => props.small ? '80px' : '200px'};
    height: ${props => props.small ? '120px' : '240px'};
  }

  animation: ${props => props.isRecruitableCard
    ? css`${recruitableCardAnimation} 1.5s ease-in-out infinite`
    : css`${floatAnimation3} 3s ease-in-out infinite`
  };

  ${props => props.isRecruitActive && css`
    box-shadow: 0 0 20px dodgerblue;
  `}
`;

export const CardImage = styled.img`
  width: 100%;
  height: 100%;
  max-height: 75%;
  object-fit: cover;
  border-radius: 12px;
  transition: transform 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  aspect-ratio: 1;
`;

export const EnemyCardImage = styled(CardImage) <{ isQuestionMark: boolean; isEnemyCard?: boolean; loser?: boolean }>`
  padding: ${props => props.isQuestionMark ? '10px' : '0px'};
  border-radius: ${props => props.isQuestionMark ? '50%' : '20px'};
  background: ${props => props.isQuestionMark ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  width: ${props => props.isQuestionMark ? '200px' : '100%'};
  height: ${props => props.isQuestionMark ? '200px' : '100%'};
  max-height: ${props => props.isQuestionMark ? 'none' : '75%'};
  object-fit: ${props => props.isQuestionMark ? 'contain' : 'cover'};
  margin: ${props => props.isQuestionMark ? 'auto' : '0'};
  display: block;
  aspect-ratio: 1;

  @media (max-width: 1024px) {
    width: ${props => props.isQuestionMark ? '150px' : '100%'};
    height: ${props => props.isQuestionMark ? '150px' : '100%'};
  }

  @media (max-width: 768px) {
    width: ${props => props.isQuestionMark ? 'min(120px, 100%)' : '100%'};
    height: ${props => props.isQuestionMark ? 'min(120px, 100%)' : '100%'};
  }

  
  img& {
    transform-origin: center;
    ${props => props.loser && css`
      opacity: 0.5;
      filter: grayscale(100%);
    `}
    ${props => !props.isQuestionMark && css`
      height: 80%;
    `}
    ${props => props.isEnemyCard && css`
      transform: rotateY(-180deg);
    `}
    animation: ${props => props.isQuestionMark
    ? css`${questionMarkAnimation} 1.5s linear infinite`
    : props.isEnemyCard
      ? css`${flipAnimation} 0.5s ease-out forwards`
      : 'none'};
  }
`;

export const SummonedCardImage = styled(CardImage) <{ isQuestionMark: boolean; isEnemyCard?: boolean; loser?: boolean }>`
  padding: ${props => props.isQuestionMark ? '10px' : '0px'};
  border-radius: ${props => props.isQuestionMark ? '50%' : '20px'};
  background: ${props => props.isQuestionMark ? 'rgba(255, 255, 255, 0.1)' : 'transparent'};
  width: ${props => props.isQuestionMark ? '200px' : '100%'};
  height: ${props => props.isQuestionMark ? '200px' : '100%'};
  max-height: ${props => props.isQuestionMark ? 'none' : '75%'};
  object-fit: ${props => props.isQuestionMark ? 'contain' : 'cover'};
  margin: ${props => props.isQuestionMark ? 'auto' : '0'};
  display: block;
  aspect-ratio: 1;

  @media (max-width: 1024px) {
    width: ${props => props.isQuestionMark ? '150px' : '100%'};
    height: ${props => props.isQuestionMark ? '150px' : '100%'};
  }

  @media (max-width: 768px) {
    width: ${props => props.isQuestionMark ? 'min(120px, 100%)' : '100%'};
    height: ${props => props.isQuestionMark ? 'min(120px, 100%)' : '100%'};
  }

  
  img& {
    transform-origin: center;
    ${props => props.loser && css`
      opacity: 0.5;
      filter: grayscale(100%);
    `}
    ${props => !props.isQuestionMark && css`
      height: 80%;
    `}
    ${props => props.isEnemyCard && css`
      transform: rotateY(-180deg);
    `}
    animation: ${props => props.isQuestionMark
    ? css`${questionMarkAnimation} 1.5s linear infinite`
    : props.isEnemyCard
      ? css`${flipAnimation} 0.5s ease-out forwards`
      : 'none'};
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
`;

export const CardName = styled.div`
  color:rgb(255, 251, 192);  // Light purple color
  text-align: center;
  margin-top: 1rem;
  font-size: 16px;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  text-shadow: 
    0 0 10px rgba(165, 180, 252, 0.5),
    0 0 20px rgba(165, 180, 252, 0.3);
  
  h3 {
    margin: 0;
    font-size: 16px;
  }
`;

export const CardName1 = styled.span`
  color:rgb(255, 238, 238);  // Light purple color
  text-align: center;
  margin-top: 1rem;
  font-size: 12px;
  text-wrap: nowrap;
  font-family: 'Poppins', sans-serif;
  text-shadow: 
    0 0 10px rgba(165, 180, 252, 0.5),
    0 0 20px rgba(165, 180, 252, 0.3);
  
  h3 {
    margin: 0;
    font-size: 1.4rem;
  }
`;

export const ButtonSection = styled.div`
  // display: flex;
  // // gap: 1.5rem;
  // // margin-top: 0.5rem;
  // z-index: 1;
  // background: rgba(255,255,255,0.05);
  // padding: 1.5rem 2rem;
  // border-radius: 20px;
  // backdrop-filter: blur(10px);
  // flex-wrap: wrap;
  // justify-content: center;

  @media (max-width: 768px) {
    gap: 1rem;
    padding: 1rem;
    width: 100%;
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

export const FooterContent = styled.div`
  max-width: 1400px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 1rem;
  position: relative;

  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    gap: 1rem;
  }
`;

export const FooterButtonContainer = styled.div`
  display: flex;
  // flex-direction: row;
  justify-content: space-between;
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: row;
  gap: 1rem;
  padding: 1rem;
  max-width: 26%;
  width: 26%;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;

  overflow-x: auto;
  scroll-snap-type: x mandatory;
  white-space: nowrap;
  scrollbar-width: none; /* Hide scrollbar */
  
  /* Hide scrollbar but keep functionality */
  scrollbar-width: none; /* Firefox */
  -ms-overflow-style: none; /* IE and Edge */
  &::-webkit-scrollbar {
    display: none; /* Chrome, Safari, Opera */
  }

  @media (max-width: 1024px) {
    max-width: calc(100vw - 200px);
  }

  @media (max-width: 768px) {
    max-width: 100%;
    padding: 0.5rem;
  }
`;

export const FooterButton = styled.button`
  max-width: 150px;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #2ed573, #7bed9f);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-weight: 600;
  cursor: pointer;
  margin-left: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(46,213,115,0.3);

  @media (max-width: 768px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.8rem;
  }

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const FooterButtonDisabled = styled.button`
  max-width: 150px;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #1a472a, #2d5a3f);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  cursor: not-allowed;
  margin-left: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.7;
  box-shadow: 0 4px 15px rgba(26,71,42,0.3);

  @media (max-width: 768px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.8rem;
  }
`;

export const BattleResultNotification = styled.span`
  color: #ffd700;  // Changed to gold color
  text-align: center;
  margin-top: 0.2rem;
  font-size: 24px;  // Increased from 24px
  font-weight: 600;  // Increased from 600
  display: inline;
  text-shadow: 
    0 0 20px rgba(255, 215, 0, 0.5),
    0 0 40px rgba(255, 215, 0, 0.3),
    0 0 60px rgba(255, 215, 0, 0.2);  // Enhanced glow effect
  font-family: 'Poppins', sans-serif;
  letter-spacing: 1px;
  
  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

export const BattleResultReason = styled.span`
  color: #e2e8f0;  // Changed to lighter color
  text-align: center;
  font-size: 20px;  // Increased from 20px
  font-weight: 400;  // Increased from 400
  text-shadow: 
    0 0 15px rgba(226, 232, 240, 0.5),
    0 0 30px rgba(226, 232, 240, 0.3);  // Enhanced glow effect
  font-family: 'Poppins', sans-serif;
  margin-top: 0.1rem;
  display: block;
  width: 50%;
  
  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

export const MultiplyMarkOverlay = styled.div<{ isVisible: boolean }>`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 0, 0, 0.3);
  display: ${props => props.isVisible ? 'flex' : 'none'};
  justify-content: center;
  align-items: center;
  z-index: 2;
  animation: ${multiplyMarkAnimation} 0.3s ease-out;

  &::before {
    content: '×';
    color: white;
    font-size: 8rem;
    font-weight: bold;
    text-shadow: 0 0 20px rgba(255, 0, 0, 0.5);
  }
`;

export const RestartButton = styled.button`
  padding: 0.8rem 1.5rem;
  border-radius: 12px;
  background: linear-gradient(135deg, #ff6b6b, #ff8787);
  border: none;
  color: white;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  text-transform: uppercase;
  letter-spacing: 1px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(255, 107, 107, 0.3);
  min-width: 150px;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      120deg,
      transparent,
      rgba(255, 255, 255, 0.4),
      transparent
    );
    transition: 0.5s;
  }
  
  &:hover {
    transform: translateY(-3px) scale(1.05);
    box-shadow: 0 6px 20px rgba(255, 107, 107, 0.4);
    
    &::before {
      left: 100%;
    }
  }

  &:active {
    transform: translateY(1px) scale(0.98);
  }

  @media (max-width: 768px) {
    padding: 0.6rem 1.2rem;
    font-size: 0.9rem;
  }
`;

export const BattleEffects = styled.div<{ active: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 200px;
  height: 200px;
  pointer-events: none;
  z-index: 10;
  opacity: ${props => props.active ? 1 : 0};
  transition: opacity 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle, 
      rgba(255, 215, 0, 0.3),
      rgba(255, 140, 0, 0.2),
      transparent 70%
    );
    border-radius: 50%;
    animation: ${battleEffectAnimation} 1.5s ease-in-out infinite;
  }

  // Add sparkles
`;

export const VSDisplay = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 5;
  font-size: 4rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.8);
  text-shadow: 
    0 0 10px rgba(255, 255, 255, 0.3),
    0 0 20px rgba(255, 255, 255, 0.2);
  animation: ${vsAnimation} 2s ease-in-out infinite;
  user-select: none;
  font-family: 'Poppins', sans-serif;

  &::before {
    content: 'VS';
  }

  @media (max-width: 768px) {
    font-size: 2.5rem;
  }
`;

export const MintButton = styled.button`
  position: absolute;
  bottom: 5px;
  left: 50%;
  transform: translateX(-50%);
  padding: 4px 8px;
  border-radius: 6px;
  background: linear-gradient(135deg, #2ed573, #7bed9f);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 2px 8px rgba(46,213,115,0.3);
  transition: all 0.3s ease;

  &:hover {
    opacity: 0.9;
    transform: translateX(-50%) scale(1.05);
  }

  &:active {
    transform: translateX(-50%) scale(0.95);
  }
`;