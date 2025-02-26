import styled, { css, keyframes } from "styled-components";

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

const questionMarkAnimation = keyframes`
  0% { transform: rotate(0deg); }
  // 50% { transform: rotate(-180deg); }
  100% { transform: rotate(-360deg); }
`;

const flipAnimation = keyframes`
  // 0% { transform: rotateY(0deg); }
  // 100% { transform: rotateY(-180deg); }
`;

const battleEffectAnimation = keyframes`
  0% { transform: scale(0.8); opacity: 0; }
  50% { transform: scale(1.2); opacity: 0.7; }
  100% { transform: scale(0.8); opacity: 0; }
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

  @media (max-width: 667px) and (max-height: 375px) {
    gap: 5vw;
    padding: 2vh;
    flex-direction: row;
    align-items: center;
    height: 90vh;
    
    &::before {
      width: 30%;
      height: 2px;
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

  @media (max-width: 667px) and (max-height: 375px) {
    width: 30vh;
    height: 35vh;
    padding: ${props => !!props.isPadding ? '0.5vh' : '0'};
    border-radius: 10px;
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

  @media (max-width: 667px) and (max-height: 375px) {
    width: 30vh;
    height: 35vh;
    padding: ${props => !!props.isPadding ? '0.5vh' : '0'};
    border-radius: 10px;
  }

  ${props => props.summoning && css`
    animation: ${floatAnimation2} 0.2s ease-in-out infinite;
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

  @media (max-width: 667px) and (max-height: 375px) {
    width: ${props => props.isQuestionMark ? '25vh' : '100%'};
    height: ${props => props.isQuestionMark ? '25vh' : '100%'};
    padding: ${props => props.isQuestionMark ? '1vh' : '0'};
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

  @media (max-width: 667px) and (max-height: 375px) {
    width: ${props => props.isQuestionMark ? '25vh' : '100%'};
    height: ${props => props.isQuestionMark ? '25vh' : '100%'};
    padding: ${props => props.isQuestionMark ? '1vh' : '0'};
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

  @media (max-width: 667px) and (max-height: 375px) {
    margin-top: 0.5vh;
    font-size: 1.8vh;
    
    h3 {
      font-size: 1.8vh;
      margin: 0.5vh 0;
    }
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

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 2.5vh;
    margin-top: 1vh;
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

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 2vh;
    width: 80%;
    margin-top: 0.5vh;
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

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 4vh;
  }
`;

