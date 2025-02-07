import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  HeaderWrapper,
  Logo,
  Nav,
  Overlay,
  HamburgerButton,
  NavLinkButton
} from './index.element';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import useUser from '../../../hooks/useUser';
import { useEthersSigner } from '../../../utils/getSigner';
import useBattle from '../../../hooks/useBattle';

const HeaderComponent: React.FC = () => {
  const signer = useEthersSigner();
  const { battle } = useBattle();
  const { userInfo, login, getUserInfo, walletConnectState, walletDisconnect, isWalletConnected } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);


  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setScrolled(offset > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  useEffect(() => {
    walletConnectState();
    if(!!signer) {
      if(!localStorage.getItem("signature")) {

        login();
      } else {
        getUserInfo();
      }
    }
  }, [signer]);

  useEffect(() => {
    if(userInfo?.gold) {
      getUserInfo();
      console.log("userInfo?.gold", userInfo);
    }
  }, [userInfo?.gold]);

  return (
    <>
      <HeaderWrapper style={{
        padding: scrolled ? '0.7rem 4rem' : '1rem 4rem',
        background: scrolled
          ? 'rgba(13, 12, 34, 0.98)'
          : 'rgba(13, 12, 34, 0.95)'
      }}>
        <Logo to="/">Worm War</Logo>
        <HamburgerButton onClick={toggleMenu} isOpen={isOpen}>
          <span />
          <span />
          <span />
        </HamburgerButton>
        <Nav isOpen={isOpen}>

          <NavLinkButton>GOLD: {userInfo?.gold}</NavLinkButton>
          {isWalletConnected ? (
            <button onClick={walletDisconnect}>Disconnect</button>
          ) : (
            <ConnectButton />
          )}
        </Nav>

        <Overlay isOpen={isOpen} onClick={closeMenu} />
      </HeaderWrapper>

    </>
  );
};

export default HeaderComponent;
