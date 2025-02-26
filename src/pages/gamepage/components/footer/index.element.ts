import styled, { css, keyframes } from "styled-components";

const glowAnimation = keyframes`
  0% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
  50% { box-shadow: 0 0 10px rgba(255,255,255,0.4), 0 0 20px rgba(255,255,255,0.3), 0 0 30px rgba(255,255,255,0.2); }
  100% { box-shadow: 0 0 5px rgba(255,255,255,0.3), 0 0 10px rgba(255,255,255,0.2), 0 0 15px rgba(255,255,255,0.1); }
`;

const recruitableCardAnimation = keyframes`
  0% { box-shadow: 0 0 10px rgba(30,144,255,0.3); } 
  50% { box-shadow: 0 0 60px rgba(30,144,255,0.6), 0 0 30px rgba(30,144,255,0.4); }
  100% { box-shadow: 0 0 10px rgba(30,144,255,0.3); }
`;

const floatAnimation3 = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

export const FooterContent = styled.div`
  margin: 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 1rem;
  position: relative;
  overflow-y: auto;
  gap: 1rem;
`;

export const FooterButtonContainer = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;

  @media (max-width: 550px) {
    flex-direction: column;
    gap: 0.3rem;
  }
`;

export const CardList = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  max-width: 35%;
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
`;

export const FooterButton = styled.button`
  padding: 0.5rem 1rem;
  max-width: 10rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #2ed573, #7bed9f);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-weight: 600;
  font-size: calc(10px + 0.3vmin);
  cursor: pointer;
  margin-left: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  box-shadow: 0 4px 15px rgba(46,213,115,0.3);

  &:hover {
    opacity: 0.9;
  }

  &:active {
    transform: translateY(1px);
  }
`;

export const FooterButtonDisabled = styled.button`
  padding: 0.5rem 1rem;
  max-width: 10rem;
  border-radius: 10px;
  background: linear-gradient(135deg, #1a472a, #2d5a3f);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
  font-size: calc(10px + 0.3vmin);
  cursor: not-allowed;
  margin-left: 1rem;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.7;
  box-shadow: 0 4px 15px rgba(26,71,42,0.3);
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
  // height: 100%;
  max-height: 75%;
  object-fit: cover;
  border-radius: 12px;
  transition: transform 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  aspect-ratio: 1;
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

export const CardName1 = styled.span`
  color:rgb(255, 238, 238);  // Light purple color
  text-align: center;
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