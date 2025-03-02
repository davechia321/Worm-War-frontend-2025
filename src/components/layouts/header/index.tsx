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
import { useAccount, useChainId } from 'wagmi';

import useUser from '../../../hooks/useUser';
import useBattle from '../../../hooks/useSingleBattle';
import { useEthersSigner } from '../../../utils/getSigner';
import useNFTcard from '../../../hooks/useContract';
import FooterComponent from '../footer';
import { config } from '../../../config';
import logo from '../../../assets/images/logo.png';

const HeaderComponent: React.FC = () => {
  const { isConnected } = useAccount()
  const signer = useEthersSigner();
  const { battle } = useBattle();
  const { userInfo, login, getUserInfo, walletDisconnect } = useUser();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { getAdminReward } = useNFTcard();
  const navigate = useNavigate();
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const chainId = useChainId()

  useEffect(() => {
    if (chainId !== config.CHAIN_ID && isConnected) {
      switchNetwork()
    }
  }, [chainId, isConnected])

  async function switchNetwork() {
    if(window.ethereum){
      try{
        await window.ethereum.request({
          method: 'wallet_switchEthereumChain',
          params: [{ chainId: `0x${config.CHAIN_ID.toString(16)}` }],
        })
      } catch (error: any) {
        if (error.code === 4902) {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [{
              chainId: `0x${config.CHAIN_ID.toString(16)}`,
              chainName: 'holesky',
              nativeCurrency: { name: 'ETH', symbol: 'ETH', decimals: 18 },
              rpcUrls: ['https://holesky.drpc.org'],
              blockExplorerUrls: ['https://holesky.etherscan.io'],
            }]
          })
        }
      }
    }
  }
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
    // walletConnectState();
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
        <Logo to="/">
          <img src={logo} alt="logo" />
        </Logo>
        <HamburgerButton onClick={toggleMenu} isOpen={isOpen}>
          <span />
          <span />
          <span />
        </HamburgerButton>
        <Nav isOpen={isOpen}>
          {!!isConnected && userInfo?.address && (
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
          {isConnected ? (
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
