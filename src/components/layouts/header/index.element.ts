import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const HeaderWrapper = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 4rem;
  background: rgba(16, 24, 48, 0.95);
  backdrop-filter: blur(8px);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;

  @media (max-width: 768px) {
    padding: 1rem 2rem;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    // padding: 5px 2rem;
    // height: 10px;
    // min-height: 10px;
  }

  @media (max-width: 896px) and (max-height: 414px) {
    // padding: 5px 2rem;
    // height: 10px;
    // min-height: 10px;
  }
`;

export const Logo = styled(Link)`
  font-size: 2rem;
  font-weight: 700;
  color: #ffffff;
  text-decoration: none;
  letter-spacing: 1px;

  @media (max-width: 667px) and (max-height: 375px) {
    font-size: 1.2rem;
  }

  @media (max-width: 896px) and (max-height: 414px) {
    font-size: 1.2rem;
  }
`;

export const Nav = styled.nav<{ isOpen: boolean }>`
  display: flex;
  gap: 1.5rem;
  align-items: center;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 250px;
    flex-direction: column;
    background: rgba(16, 24, 48, 0.98);
    padding: 5rem 1.5rem;
    transform: translateX(${({ isOpen }) => (isOpen ? '0' : '100%')});
    transition: transform 0.3s ease;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding-top: 2rem;
  }

  @media (max-width: 896px) and (max-height: 414px) {
    padding-top: 2rem;
  }
`;

export const NavLinkButton = styled.button`
  color: #ffffff;
  font-size: 1rem;
  font-weight: 500;
  padding: 0.7rem 1.5rem;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.3);
  }

  @media (max-width: 768px) {
    width: 100%;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 0.4rem 1rem;
    font-size: 0.5rem;
  }

  @media (max-width: 896px) and (max-height: 414px) {
    padding: 0.4rem 1rem;
    font-size: 0.9rem;
  }
`;

export const HamburgerButton = styled.button<{ isOpen: boolean }>`
  display: none;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
  z-index: 1001;

  @media (max-width: 768px) {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 0.3rem;
    
    span {
      width: 20px;
      height: 1px;
    }
  }

  @media (max-width: 896px) and (max-height: 414px) {
    padding: 0.3rem;
    
    span {
      width: 20px;
      height: 1px;
    }
  }

  span {
    display: block;
    width: 24px;
    height: 2px;
    background: #ffffff;
    transition: all 0.3s ease;

    &:nth-child(1) {
      transform: ${({ isOpen }) =>
        isOpen ? 'rotate(45deg) translate(6px, 6px)' : 'rotate(0)'};
    }

    &:nth-child(2) {
      opacity: ${({ isOpen }) => (isOpen ? '0' : '1')};
    }

    &:nth-child(3) {
      transform: ${({ isOpen }) =>
        isOpen ? 'rotate(-45deg) translate(6px, -6px)' : 'rotate(0)'};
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
    background: rgba(0, 0, 0, 0.5);
    opacity: ${({ isOpen }) => (isOpen ? '1' : '0')};
    visibility: ${({ isOpen }) => (isOpen ? 'visible' : 'hidden')};
    transition: all 0.3s ease;
    z-index: 999;
  }
`;

export const Gold = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: #FFD700;
  padding: 0.7rem 1.5rem;
  background: rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 215, 0, 0.3);
  border-radius: 8px;

  &::before {
    content: '🪙';
    font-size: 1.2rem;
  }

  @media (max-width: 768px) {
    width: 100%;
    justify-content: center;
  }

  @media (max-width: 667px) and (max-height: 375px) {
    padding: 0.4rem 1rem;
    font-size: 0.9rem;

    &::before {
      font-size: 1rem;
    }
  }

  @media (max-width: 896px) and (max-height: 414px) {
    padding: 0.4rem 1rem;
    font-size: 0.9rem;

    &::before {
      font-size: 1rem;
    }
  }
`;
