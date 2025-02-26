import React, { useState, useRef, useCallback, useEffect } from 'react';
import NFTCard from '../../components/NFTCard';
import NFTModal from '../../components/NFTModal';
import cardImage from '../../assets/backgrounds/question-mark.webp';

import {
  TopPageWrapper,
  NFTCardGrid,
  StartButton,
  Title
} from './index.element';
import { useNavigate } from 'react-router-dom';
import useBattle from '../../hooks/useSingleBattle';
import useCards from '../../hooks/useCards';
import useContract from '../../hooks/useContract';
import useLoading from '../../hooks/useLoading';
import useUser from '../../hooks/useUser';
import PageLoading from '../../components/pageLoading';
import { useGlobalContext } from '../../context';

const TopPage: React.FC = () => {
  const navigate = useNavigate();
  const { state }: any = useGlobalContext();
  const { isWalletConnected } = useUser();
  const { getInitBattle, battle } = useBattle();
  const { nftCards, getNFTCards } = useContract();
  const { getCardImage } = useCards();
  const { isPageLoading, PageLoadingTrue, PageLoadingFalse } = useLoading();
  const [selectedNft, setSelectedNft] = useState<null | {
    image: string;
    title: string;
    description: string;
  }>(null);
  const [shouldAnimate, setShouldAnimate] = useState(false);

  const gridRef = useRef<HTMLDivElement>(null);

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

  const handleCardClick = (nft: any) => {
    setSelectedNft({
      image: nft?.imgUrl || cardImage,
      title: nft?.name || "Unknown",
      description: nft?.description || "Unknown"
    });
  };

  useEffect(() => {
    if(localStorage.getItem("signature") && isWalletConnected) {
      getNFTCards();
    }
  }, [isWalletConnected]);

  useEffect(() => {
    const checkOverflow = () => {
      if (gridRef.current) {
        const isOverflowing = gridRef.current.scrollWidth > gridRef.current.clientWidth;
        setShouldAnimate(isOverflowing);
      }
    };

    checkOverflow();
    window.addEventListener('resize', checkOverflow);

    return () => window.removeEventListener('resize', checkOverflow);
  }, [nftCards]);

  const handleWheel = useCallback((event: WheelEvent) => {
    if (gridRef.current) {
      event.preventDefault();
      gridRef.current.scrollLeft += event.deltaY;
    }
  }, []);

  useEffect(() => {
    const grid = gridRef.current;
    if (grid) {
      grid.addEventListener('wheel', handleWheel, { passive: false });
    }
    return () => {
      if (grid) {
        grid.removeEventListener('wheel', handleWheel);
      }
    };
  }, [handleWheel]);

  if (isPageLoading) {
    return <PageLoading />
  }

  return (
    <TopPageWrapper>
      <Title>Your NFT Collection</Title>
      <NFTCardGrid
        ref={gridRef}
        isPaused={!!selectedNft}
        shouldAnimate={shouldAnimate}
      >
        {
          !!localStorage.getItem("signature") && isWalletConnected ? (
            (nftCards && nftCards.length > 0) ? nftCards?.map((nft: any, index: number) => (
              <>
              <NFTCard
                key={`nft-${index}`}
                image={nft?.imgUrl || cardImage}
                title={nft?.name || "Unknown"}
                description={nft?.description || "Unknown"}
                onClick={() => handleCardClick(nft)}
              />
              <NFTCard
                key={`nft-${index}`}
                image={nft?.imgUrl || cardImage}
                title={nft?.name || "Unknown"}
                description={nft?.description || "Unknown"}
                onClick={() => handleCardClick(nft)}
              />
              <NFTCard
                key={`nft-${index}`}
                image={nft?.imgUrl || cardImage}
                title={nft?.name || "Unknown"}
                description={nft?.description || "Unknown"}
                onClick={() => handleCardClick(nft)}
              />
              <NFTCard
                key={`nft-${index}`}
                image={nft?.imgUrl || cardImage}
                title={nft?.name || "Unknown"}
                description={nft?.description || "Unknown"}
                onClick={() => handleCardClick(nft)}
              />
              </>
            )) : <></>
          ) : (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              padding: '2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
            }}>
              <p style={{
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 500,
                textAlign: 'center'
              }}>Please connect your wallet to view your NFT collection.</p>
            </div>
          )
        }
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