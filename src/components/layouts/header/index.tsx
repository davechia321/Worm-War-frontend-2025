import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  HeaderWrapper,
  Logo,
  Nav,
  Overlay,
  HamburgerButton,
  Gold,
  NavLinkButton,
  HeaderContent,
  HeaderTopText
} from './index.element';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import useUser from '../../../hooks/useUser';
import useBattle from '../../../hooks/useSingleBattle';
import { useEthersSigner } from '../../../utils/getSigner';
import { useSocket } from '../../../hooks/socketServer';
import useNFTcard from '../../../hooks/useContract';
import FooterComponent from '../footer';

const HeaderComponent: React.FC = () => {
  const signer = useEthersSigner();
  const { battle } = useBattle();
  const { userInfo, login, getUserInfo, walletConnectState, walletDisconnect, isWalletConnected } = useUser();
  const { setSocket } = useSocket();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getAdminReward } = useNFTcard();
  const navigate = useNavigate();
  const [isLogoHovered, setIsLogoHovered] = useState(false);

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
    <HeaderWrapper>
      <HeaderTopText>copyright 2025 Hogwarz Battle. All rights reserved.</HeaderTopText>
      <HeaderContent>
        <Logo to="/">Hogwarz</Logo>
        <HamburgerButton onClick={toggleMenu} isOpen={isOpen}>
          <span />
          <span />
          <span />
        </HamburgerButton>
        <Nav isOpen={isOpen}>
          {!!isWalletConnected && userInfo?.address && (
            <>
              <Gold>GOLD: {userInfo?.gold}</Gold>
              <NavLinkButton onClick={() => navigate("/")}>
                Home
              </NavLinkButton>
              <NavLinkButton onClick={() => navigate("/game")}>
                Battle {battle?.battleId}
              </NavLinkButton>
              <NavLinkButton onClick={() => navigate("./contract-panel")}>
                Notification
              </NavLinkButton>
              {userInfo?.address === process.env.REACT_APP_ADMIN_PUBLIC_KEY && (
                <NavLinkButton onClick={() => getAdminReward()}>
                  Get Admin Reward
                </NavLinkButton>
              )}
            </>
          )}
          {isWalletConnected ? (
            <NavLinkButton onClick={disconnect}>Disconnect</NavLinkButton>
          ) : (
            <ConnectButton />
          )}
        </Nav>
        <Overlay isOpen={isOpen} onClick={closeMenu} />
      </HeaderContent>
    </HeaderWrapper>
  );
};

export default HeaderComponent;
