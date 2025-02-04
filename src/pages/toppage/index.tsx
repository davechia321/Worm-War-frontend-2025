import React, { useState, useRef, useCallback } from 'react';
import NFTCard from '../../components/NFTCard';
import NFTModal from '../../components/NFTModal';
import cardImage from '../../assets/backgrounds/bg1.jpg';

import {
  TopPageWrapper,
  NFTCardGrid,
  StartButton,
  Title
} from './index.element';
import { useNavigate } from 'react-router-dom';
import useBattle from '../../hooks/useBattle';
import useCards from '../../hooks/useCards';
import useLoading from '../../hooks/useLoading';
import PageLoading from '../../components/pageLoading';
import { useGlobalContext } from '../../context';

const TopPage: React.FC = () => {
  const navigate = useNavigate();
  const { state }: any = useGlobalContext();
  const { getInitBattle, battle } = useBattle();
  const { getCardImage } = useCards();
  const { isPageLoading, PageLoadingTrue, PageLoadingFalse } = useLoading();
  const [selectedNft, setSelectedNft] = useState<null | {
    image: string;
    title: string;
    description: string;
  }>(null);

  const gridRef = useRef<HTMLDivElement>(null);

  const nfts = [
    {
      image: cardImage,
      title: 'Ember Dragon Alpha',
      description: 'Legendary fire-breathing dragon with golden scales'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Beta',
      description: 'Mythical ember dragon with crystal wings'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Gamma',
      description: 'Ancient ember dragon guardian of the eternal flame'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Delta',
      description: 'Celestial ember dragon of the astral planes'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Epsilon',
      description: 'Shadow ember dragon of the twilight realm'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Zeta',
      description: 'Storm ember dragon of the thunder peaks'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Eta',
      description: 'Frost ember dragon of the eternal winter'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Theta',
      description: 'Chaos ember dragon of the void'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Iota',
      description: 'Nature ember dragon of the ancient forest'
    },
    {
      image: cardImage,
      title: 'Ember Dragon Kappa',
      description: 'Divine ember dragon of the celestial order'
    }
  ];

  const handleStart = async () => {
    if(localStorage.getItem("signature")&&localStorage.getItem("signature")!==""){
      if(!state.isWalletConnected){
        alert("Please login again.");
        localStorage.removeItem("signature");
        return;
      } else {
        PageLoadingTrue();
        await getInitBattle();
        navigate('/game');
        PageLoadingFalse();
      }
    }
  };

  const handleCardClick = (nft: { image: string; title: string; description: string }) => {
    setSelectedNft(nft);
  };

  const quadNfts = [...nfts, ...nfts];

  if (isPageLoading) {
    return <PageLoading />
  }

  return (
    <TopPageWrapper>
      <Title>Your NFT Collection</Title>
      <NFTCardGrid
        ref={gridRef}
        isPaused={!!selectedNft}
      >
        {quadNfts.map((nft, index) => (
          <NFTCard
            key={`nft-${index}`}
            image={nft.image}
            title={nft.title}
            description={nft.description}
            onClick={() => handleCardClick(nft)}
          />
        ))}
      </NFTCardGrid>
      <StartButton onClick={handleStart}>
        Get Started
      </StartButton>
      <NFTModal
        isOpen={!!selectedNft}
        onClose={() => setSelectedNft(null)}
        nft={selectedNft || { image: '', title: '', description: '' }}
      />
    </TopPageWrapper>
  );
};

export default TopPage; 