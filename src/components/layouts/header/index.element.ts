import styled, { keyframes } from 'styled-components';
import { Link } from 'react-router-dom';

const glitchAnimation = keyframes`
  0% {
    clip-path: inset(50% 0 30% 0);
    transform: translate(-5px, 5px);
  }
  20% {
    clip-path: inset(15% 0 65% 0);
    transform: translate(5px, -5px);
  }
  40% {
    clip-path: inset(70% 0 5% 0);
    transform: translate(5px, 5px);
  }
  60% {
    clip-path: inset(25% 0 55% 0);
    transform: translate(-5px, -5px);
  }
  80% {
    clip-path: inset(85% 0 5% 0);
    transform: translate(5px, 5px);
  }
  100% {
    clip-path: inset(50% 0 30% 0);
    transform: translate(-5px, 5px);
  }
`;

const pulseAnimation = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
`;

const scanlineAnimation = keyframes`
  0% { transform: translateY(-100%); }
  100% { transform: translateY(100%); }
`;

const neonFlicker = keyframes`
  0%, 100% { opacity: 1; }
  41.99% { opacity: 1; }
  42% { opacity: 0; }
  43% { opacity: 0; }
  43.01% { opacity: 1; }
  47.99% { opacity: 1; }
  48% { opacity: 0; }
  49% { opacity: 0; }
  49.01% { opacity: 1; }
`;

const borderFlow = keyframes`
  0% { background-position: 0 0; }
  100% { background-position: 400% 0; }
`;

export const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.2rem 4rem;
  background: rgba(16, 24, 48, 0.95);
  backdrop-filter: blur(12px);
  box-shadow: 0 4px 30px rgba(69, 104, 238, 0.15),
              inset 0 0 30px rgba(69, 104, 238, 0.05);
  border-bottom: 2px solid rgba(69, 104, 238, 0.2);
  z-index: 1000;
  transition: all 0.3s ease;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(69, 104, 238, 1),
      transparent
    );
    opacity: 0.7;
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: repeating-linear-gradient(
      0deg,
      rgba(69, 104, 238, 0.03),
      rgba(69, 104, 238, 0.03) 1px,
      transparent 1px,
      transparent 2px
    );
    animation: ${scanlineAnimation} 8s linear infinite;
    pointer-events: none;
  }

  @media (max-width: 768px) {
    padding: 1rem 2rem;
  }
`;

export const Logo = styled(Link)`
  font-size: 2.4rem;
  font-weight: 900;
  color: #ffffff;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 4px;
  transition: all 0.3s ease;
  z-index: 1001;
  position: relative;
  font-family: 'Orbitron', sans-serif;
  text-shadow: 0 0 10px rgba(69, 104, 238, 0.7);
  
  &::before, &::after {
    content: 'WORM WAR';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.8;
  }

  &::before {
    color: #4568ee;
    animation: ${glitchAnimation} 4s infinite linear alternate-reverse;
  }

  &::after {
    color: #45a0ee;
    animation: ${glitchAnimation} 4s infinite linear alternate;
    animation-delay: -1s;
  }

  &:hover {
    color: #ffffff;
    animation: ${pulseAnimation} 2s infinite;
  }
`;

export const Nav = styled.nav<{ isOpen: boolean }>`
  display: flex;
  gap: 2rem;
  align-items: center;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 300px;
    flex-direction: column;
    background: rgba(16, 24, 48, 0.98);
    padding: 6rem 2rem 2rem;
    transform: translateX(${({ isOpen }) => (isOpen ? '0' : '100%')});
    transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    gap: 2rem;
    border-left: 2px solid rgba(69, 104, 238, 0.2);
  }
`;

export const NavLink = styled(Link)`
  color: #ffffff;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 0.8rem 2.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
  background: rgba(13, 12, 34, 0.8);
  border: 2px solid transparent;
  text-transform: uppercase;
  letter-spacing: 2px;
  font-family: 'Orbitron', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 200px;
  overflow: hidden;
  backdrop-filter: blur(4px);

  &::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 12px;
    padding: 2px;
    background: linear-gradient(
      90deg, 
      #4568ee, 
      #45a0ee, 
      #4568ee, 
      #45a0ee
    );
    -webkit-mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    background-size: 400% auto;
    animation: ${borderFlow} 8s linear infinite;
  }

  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transform: rotate(45deg);
    transition: 0.5s;
    opacity: 0;
  }

  &:hover {
    color: #ffffff;
    text-shadow: 
      0 0 10px rgba(69, 104, 238, 1),
      0 0 20px rgba(69, 104, 238, 0.8),
      0 0 30px rgba(69, 104, 238, 0.6);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 
      0 0 20px rgba(69, 104, 238, 0.5),
      0 0 40px rgba(69, 104, 238, 0.3),
      0 0 60px rgba(69, 104, 238, 0.2),
      inset 0 0 15px rgba(69, 104, 238, 0.3);
    background: rgba(69, 104, 238, 0.1);
    animation: ${neonFlicker} 3s infinite;
    
    &::before {
      opacity: 1;
      background-size: 400% auto;
    }

    &::after {
      left: 150%;
      opacity: 0.7;
    }
  }

  &.active {
    color: #ffffff;
    background: linear-gradient(
      45deg,
      rgba(69, 104, 238, 0.2),
      rgba(69, 160, 238, 0.2)
    );
    text-shadow: 
      0 0 10px rgba(69, 104, 238, 1),
      0 0 20px rgba(69, 104, 238, 0.8),
      0 0 30px rgba(69, 104, 238, 0.6);
    box-shadow: 
      0 0 20px rgba(69, 104, 238, 0.5),
      0 0 40px rgba(69, 104, 238, 0.3),
      0 0 60px rgba(69, 104, 238, 0.2),
      inset 0 0 15px rgba(69, 104, 238, 0.3);
    animation: ${pulseAnimation} 2s infinite;

    &::before {
      opacity: 1;
      background-size: 400% auto;
    }
  }

  @media (max-width: 768px) {
    min-width: 160px;
    font-size: 1rem;
    padding: 0.7rem 2rem;
  }
`;

export const NavLinkButton = styled.button`
  color: #ffffff;
  text-decoration: none;
  font-size: 1.1rem;
  font-weight: 600;
  padding: 0.8rem 2.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
  position: relative;
  background: rgba(13, 12, 34, 0.8);
  border: 2px solid rgba(69, 104, 238, 0.2);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-family: 'Orbitron', sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 200px;
  overflow: hidden;
  backdrop-filter: blur(4px);
  cursor: pointer;
  &::before {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: 12px;
    padding: 2px;
    background: linear-gradient(
      90deg, 
      #4568ee, 
      #45a0ee, 
      #4568ee, 
      #45a0ee
    );
    -webkit-mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    mask: 
      linear-gradient(#fff 0 0) content-box, 
      linear-gradient(#fff 0 0);
    -webkit-mask-composite: xor;
    mask-composite: exclude;
    background-size: 400% auto;
    animation: ${borderFlow} 8s linear infinite;
  }

  &::after {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: linear-gradient(
      transparent,
      rgba(255, 255, 255, 0.3),
      transparent
    );
    transform: rotate(45deg);
    transition: 0.5s;
    opacity: 0;
  }

  &:hover {
    color: #ffffff;
    text-shadow: 
      0 0 10px rgba(69, 104, 238, 1),
      0 0 20px rgba(69, 104, 238, 0.8),
      0 0 30px rgba(69, 104, 238, 0.6);
    transform: translateY(-2px) scale(1.02);
    box-shadow: 
      0 0 20px rgba(69, 104, 238, 0.5),
      0 0 40px rgba(69, 104, 238, 0.3),
      0 0 60px rgba(69, 104, 238, 0.2),
      inset 0 0 15px rgba(69, 104, 238, 0.3);
    background: rgba(69, 104, 238, 0.1);
    animation: ${neonFlicker} 3s infinite;
    
    &::before {
      opacity: 1;
      background-size: 400% auto;
    }

    &::after {
      left: 150%;
      opacity: 0.7;
    }
  }

  &.active {
    color: #ffffff;
    background: linear-gradient(
      45deg,
      rgba(69, 104, 238, 0.2),
      rgba(69, 160, 238, 0.2)
    );
    text-shadow: 
      0 0 10px rgba(69, 104, 238, 1),
      0 0 20px rgba(69, 104, 238, 0.8),
      0 0 30px rgba(69, 104, 238, 0.6);
    box-shadow: 
      0 0 20px rgba(69, 104, 238, 0.5),
      0 0 40px rgba(69, 104, 238, 0.3),
      0 0 60px rgba(69, 104, 238, 0.2),
      inset 0 0 15px rgba(69, 104, 238, 0.3);
    animation: ${pulseAnimation} 2s infinite;

    &::before {
      opacity: 1;
      background-size: 400% auto;
    }
  }

  @media (max-width: 768px) {
    min-width: 160px;
    font-size: 1rem;
    padding: 0.7rem 2rem;
  }
`;

export const HamburgerButton = styled.button<{ isOpen: boolean }>`
  display: none;
  background: rgba(69, 104, 238, 0.1);
  border: 2px solid rgba(69, 104, 238, 0.3);
  border-radius: 8px;
  cursor: pointer;
  padding: 0.8rem;
  z-index: 1001;
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    width: 3rem;
    height: 3rem;
  }

  &:hover {
    border-color: #4568ee;
    box-shadow: 0 0 15px rgba(69, 104, 238, 0.3);
    background: rgba(69, 104, 238, 0.2);
  }

  span {
    display: block;
    width: 100%;
    height: 2px;
    background: #4568ee;
    transition: all 0.3s ease;
    box-shadow: 0 0 10px rgba(69, 104, 238, 0.8);

    &:nth-child(1) {
      transform: ${({ isOpen }) =>
    isOpen ? 'rotate(45deg) translate(0.7rem, 0.7rem)' : 'rotate(0)'};
    }

    &:nth-child(2) {
      opacity: ${({ isOpen }) => (isOpen ? '0' : '1')};
    }

    &:nth-child(3) {
      transform: ${({ isOpen }) =>
    isOpen ? 'rotate(-45deg) translate(0.7rem, -0.7rem)' : 'rotate(0)'};
    }
  }
`;

export const Overlay = styled.div<{ isOpen: boolean }>`
  display: none;
  
  @media (max-width: 768px) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(16, 24, 48, 0.85);
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
    transition: all 0.3s ease;
    z-index: 999;
    backdrop-filter: blur(8px);
  }
`;

export const Gold = styled.div`
  font-size: 1.2rem;
  font-weight: 700;
  color: #ffffff;
`;