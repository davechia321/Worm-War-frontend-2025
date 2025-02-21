import React from 'react';
import { NFTCardWrapper, NFTImage, NFTTitle, NFTDescription } from './index.element';

interface NFTCardProps {
  image: string;
  title: string;
  description: string;
  onClick: () => void;
}

const NFTCard: React.FC<NFTCardProps> = ({ image, title, description, onClick }) => {
  return (
    <NFTCardWrapper onClick={onClick}>
      <NFTImage src={image} alt={title} />
      <NFTTitle>{title}</NFTTitle>
      {/* <NFTDescription>{description}</NFTDescription> */}
    </NFTCardWrapper>
  );
};

export default NFTCard; 