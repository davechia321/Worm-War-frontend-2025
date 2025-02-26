import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeaderWrapper,
  Logo,
  Nav,
  Overlay,
  HamburgerButton,
  Gold,
  NavLinkButton
} from './index.element';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import useUser from '../../../hooks/useUser';
import useBattle from '../../../hooks/useSingleBattle';
import { useEthersSigner } from '../../../utils/getSigner';
import { useSocket } from '../../../hooks/socketServer';
import useNFTcard from '../../../hooks/useContract';

const HeaderComponent: React.FC = () => {
  const signer = useEthersSigner();
  const { battle } = useBattle();
  const { userInfo, login, getUserInfo, walletConnectState, walletDisconnect, isWalletConnected } = useUser();
  const { setSocket } = useSocket();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getAdminReward } = useNFTcard();
  const navigate = useNavigate();


  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  const disconnect = async () => {
    await walletDisconnect();
    navigate("/");
  }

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
    if (!!signer) {
      if (!localStorage.getItem("signature")) {
        login();
      } else {
        getUserInfo();
      }
      // setSocket();
    } else {
      navigate("/");
    }
  }, [signer]);

  useEffect(() => {
    if (userInfo?.gold) {
      getUserInfo();
      console.log("userInfo?.gold", userInfo);
    }

  }, []);

  return (
    <>
      <HeaderWrapper 
        scrolled={scrolled}
        style={{
          padding: scrolled ? '0.7rem 4rem' : '1rem 4rem',
          background: scrolled
            ? 'rgba(13, 12, 34, 0.88)'
            : 'rgba(13, 12, 34, 0.85)'
        }}
      >
        <Logo to="/">Hogwarz</Logo>
        <HamburgerButton onClick={toggleMenu} isOpen={isOpen}>
          <span />
          <span />
          <span />
        </HamburgerButton>
        <Nav isOpen={isOpen}>

          {!!isWalletConnected && userInfo?.address && (
            <>
            <NavLinkButton onClick={() => navigate("/game")}>Battle&nbsp;{battle?.battleId}</NavLinkButton>
            <NavLinkButton onClick={() => navigate("./contract-panel")}>notification</NavLinkButton>
              {!!userInfo && userInfo?.address === process.env.REACT_APP_ADMIN_PUBLIC_KEY &&
                <>
                <NavLinkButton onClick={() => getAdminReward()}>getAdminReward</NavLinkButton>
                </>
              }
              <Gold>GOLD: {userInfo?.gold}</Gold>
            </>
          )}

          {isWalletConnected ? (
            <NavLinkButton onClick={disconnect}>Disconnect</NavLinkButton>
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
