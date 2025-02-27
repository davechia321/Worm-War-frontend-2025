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
import { useAccount } from 'wagmi';
const TopPage: React.FC = () => {
  const navigate = useNavigate();
  const { state }: any = useGlobalContext();
  const { isConnected } = useAccount();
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
    if(!!localStorage.getItem("signature")){
      if(!isConnected){
        alert("Please login again.");
        localStorage.removeItem("signature");
        return;
      } else {
        PageLoadingTrue();
        await getInitBattle();
        navigate('/game');
        PageLoadingFalse();
      }
    } else {
      alert("Please login again.");
      localStorage.removeItem("signature");
      return;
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
    if(localStorage.getItem("signature") && isConnected) {
      getNFTCards();
    }
  }, [isConnected]);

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

  useEffect(() => {
    const createMagicParticle = () => {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = '2px';
      particle.style.height = '2px';
      particle.style.background = `rgba(${Math.random() * 255}, ${Math.random() * 255}, 255, 0.7)`;
      particle.style.borderRadius = '50%';
      particle.style.pointerEvents = 'none';
      
      // Random starting position
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.top = Math.random() * 100 + 'vh';
      
      // Add animation
      particle.animate([
        { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
        { transform: 'translateY(-100vh) rotate(360deg)', opacity: 0 }
      ], {
        duration: Math.random() * 3000 + 2000,
        easing: 'ease-out'
      });

      document.querySelector('.TopPageWrapper')?.appendChild(particle);
      
      setTimeout(() => particle.remove(), 5000);
    };

    const interval = setInterval(createMagicParticle, 200);
    return () => clearInterval(interval);
  }, []);

  if (isPageLoading) {
    return <PageLoading />
  }

  return (
    <TopPageWrapper className="TopPageWrapper">
      <Title>Your NFT Collection</Title>
      <NFTCardGrid
        ref={gridRef}
        isPaused={!!selectedNft}
        shouldAnimate={shouldAnimate}
      >
        {
          !!localStorage.getItem("signature") && isConnected ? (
            (nftCards && nftCards.length > 0) ? nftCards?.map((nft: any, index: number) => (
                <NFTCard
                  key={`nft-${index}`}
                  image={nft?.imgUrl || cardImage}
                  title={nft?.name || "Unknown"}
                  description={nft?.description || "Unknown"}
                  onClick={() => handleCardClick(nft)}
                />
            )) : <></>
          ) : (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '2vh 10vh',
              height: '40vh',
              // backgroundColor: 'rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
            }}>
              <p style={{
                color: '#fff',
                fontSize: '0.8rem',
                fontWeight: 500,
                textAlign: 'center',
                margin: 'auto'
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