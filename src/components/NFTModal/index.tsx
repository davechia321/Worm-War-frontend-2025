import React from 'react';
import {
  ModalOverlay,
  ModalContent,
  NFTImage,
  NFTTitle,
  NFTDescription,
  CloseButton
} from './index.element';

interface NFTModalProps {
  isOpen: boolean;
  onClose: () => void;
  nft: {
    image: string;
    title: string;
    description: string;
  };
}

const NFTModal: React.FC<NFTModalProps> = ({ isOpen, onClose, nft }) => {
  if (!isOpen) return null;
  console.log(nft);
  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={e => e.stopPropagation()}>
        <CloseButton onClick={onClose}>&times;</CloseButton>
        <NFTImage src={nft?.image} alt={nft?.title} />
        <NFTTitle>{nft?.title}</NFTTitle>
        {/* <NFTDescription>{nft?.description}</NFTDescription> */}
      </ModalContent>
    </ModalOverlay>
  );
};

export default NFTModal; 