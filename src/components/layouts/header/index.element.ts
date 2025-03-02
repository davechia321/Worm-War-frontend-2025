import styled from 'styled-components';
import { Link } from 'react-router-dom';

interface HeaderWrapperProps {
  scrolled?: boolean;
}

export const HeaderWrapper = styled.header`
  position: fixed;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 1vh 4vh;
  background: linear-gradient(
    180deg,
    rgba(20, 10, 48, 0.97) 0%,
    rgba(15, 7, 35, 0.95) 100%
  );
  backdrop-filter: blur(10px);
  box-shadow: 
    0 2px 15px rgba(0, 0, 0, 0.4),
    0 0 40px rgba(20, 10, 48, 0.2),
    inset 0 1px rgba(255, 255, 255, 0.02);
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 215, 0, 0.15);

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(255, 215, 0, 0.2),
      rgba(255, 215, 0, 0.1),
      transparent
    );
    opacity: 0.5;
    filter: blur(1px);
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: 
      radial-gradient(
        circle at 20% 0%,
        rgba(255, 215, 0, 0.03) 0%,
        transparent 50%
      ),
      radial-gradient(
        circle at 80% 0%,
        rgba(255, 215, 0, 0.02) 0%,
        transparent 50%
      );
    pointer-events: none;
    opacity: 0.8;
  }
`;

export const HeaderTopText = styled.h5`
  font-size: 1vh;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
  letter-spacing: 2px;
  margin-bottom: 1vh;
  box-sizing: border-box;
  border-bottom: 1px solid rgba(255, 215, 0, 0.2);
  width: 100%;
  text-align: end;
  padding-bottom: 0.5vh;
  font-family: 'Cinzel', serif;
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
`;

export const HeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
  position: relative;
  z-index: 1;
`;

export const Logo = styled(Link)`
  width: 7vh;
  height: 7vh;
  object-fit: contain;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  
  /* Magical gradient text */
  /* Magical border */
  &::before {
    content: '';
    position: absolute;
    inset: -3px;
    background: linear-gradient(
      45deg,
      #FFD700,
      #FF4500,
      #9400D3,
      #4B0082
    );
    border-radius: 8px;
    opacity: 0;
    transition: opacity 0.4s ease;
    z-index: -1;
  }

  /* Magical glow */
  text-shadow: 
    0 0 20px rgba(255, 215, 0, 0.4),
    0 0 40px rgba(255, 215, 0, 0.2);

  /* Hover effects */
  transition: all 0.4s ease;
  &:hover {
    transform: scale(1.05);
    letter-spacing: 4px;
    text-shadow: 
      0 0 30px rgba(255, 215, 0, 0.6),
      0 0 60px rgba(255, 215, 0, 0.3);

    &::before {
      opacity: 0.15;
    }

    &::after {
      color: #FFA500;
      letter-spacing: 3vh;
      text-shadow: 0 0 15px #FFA500;
    }
  }

  /* Gradient animation */
  @keyframes magicShine {
    0% {
      background-position: 0% 50%;
    }
    100% {
      background-position: 200% 50%;
    }
  }
`;

export const Nav = styled.nav<{ isOpen: boolean }>`
  display: flex;
  gap: 2vh;
  align-items: center;
  padding: 1vh 2vh;
  border-radius: 10px;

  @media (max-width: 870px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 25vh;
    flex-direction: column;
    background: rgba(20, 10, 48, 0.95);
    transform: translateX(${({ isOpen }) => (isOpen ? '0' : '100%')});
    transition: transform 0.3s ease;
    padding-top: 10vh;
  }
`;

export const NavLinkButton = styled.button`
  color: #fff;
  font-size: 1.8vh;
  font-weight: 600;
  padding: 1.2vh 2.4vh;
  background: transparent;
  border: none;
  border-radius: 12px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  backdrop-filter: blur(4px);
  letter-spacing: 0.5px;

  /* Subtle glow */
  // box-shadow: 0 0 15px rgba(147, 51, 234, 0.08);

  /* Magical star */
  &::after {
    content: '✦';
    position: absolute;
    right: 1.2vh;
    top: 50%;
    font-size: 1.4vh;
    transform: translateY(-50%) scale(0);
    opacity: 0;
    transition: all 0.3s ease;
    color: #FFD700;
  }

  &:hover {
    background: rgba(147, 51, 234, 0.18);
    transform: translateY(-1px);
    color: #FFD700;
    text-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
    box-shadow: 0 0 20px rgba(147, 51, 234, 0.12);

    &::after {
      transform: translateY(-50%) scale(1);
      opacity: 1;
    }
  }

  &:active {
    transform: translateY(0);
  }
`;

export const HamburgerButton = styled.button<{ isOpen: boolean }>`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 1vh;
  z-index: 1001;
  gap: 0.4vh;
  transition: all 0.3s ease;
  border-radius: 8px;

  @media (max-width: 870px) {
    display: flex;
    flex-direction: column;
  }

  span {
    display: block;
    width: 2.6vh;
    height: 0.25vh;
    background: #FFD700;
    border-radius: 4px;
    transition: all 0.3s ease;
    opacity: 0.9;

    &:nth-child(1) {
      transform: ${({ isOpen }) =>
        isOpen ? 'rotate(45deg) translate(5px, 5px)' : 'rotate(0)'};
    }

    &:nth-child(2) {
      opacity: ${({ isOpen }) => (isOpen ? '0' : '0.9')};
    }

    &:nth-child(3) {
      transform: ${({ isOpen }) =>
        isOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'rotate(0)'};
    }
  }

  &:hover span {
    opacity: 1;
    box-shadow: 0 0 8px rgba(255, 215, 0, 0.3);
  }
`;

export const Overlay = styled.div<{ isOpen: boolean }>`
  display: none;
  
  @media (max-width: 870px) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
    transition: all 0.3s ease;
    z-index: 999;
  }
`;

export const Gold = styled.div`
  font-size: 2vh;
  font-weight: 600;
  color: #FFD700;
  padding: 1.2vh 2.4vh;
  background: rgba(25, 5, 65, 0.3);
  border: none;
  border-radius: 12px;
  position: relative;
  backdrop-filter: blur(4px);
  letter-spacing: 0.5px;

  /* Subtle glow */
  // box-shadow: 0 0 15px rgba(255, 215, 0, 0.08);
  text-shadow: 0 0 8px rgba(255, 215, 0, 0.3);

  /* Coin icon */
  // &::after {
  //   content: '🪙';
  //   position: absolute;
  //   right: 1.2vh;
  //   top: 50%;
  //   transform: translateY(-50%);
  //   font-size: 1.8vh;
  //   opacity: 0.9;
  // }
`;
