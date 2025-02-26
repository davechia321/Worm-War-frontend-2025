import React from 'react';
import { FooterContent, FooterButtonContainer, CardList, FooterButtonDisabled, FooterButton, BattleCard3, CardImage, CardName1, MintButton } from './index.element';
import questionMark from "../../../../assets/images/question-mark.webp";

interface GameFooterAreaProps {
  battle: any;
  nftCards: any[];
  userInfo: any;
  Price: number;
  enemyPrice: number;
  isActionLoading: boolean;
  recruitId: string | null;
  cardListRef: React.RefObject<HTMLDivElement>;
  onSelect: (cardId: string) => void;
  onSummon: () => void;
  onMakeNFTCard: (cardId: string) => void;
  onRestart: () => void;
  onCancelRecruit: () => void;
  setRecruitId: (id: string) => void;
}

const GameFooterArea: React.FC<GameFooterAreaProps> = ({
  battle,
  nftCards,
  userInfo,
  Price,
  enemyPrice,
  isActionLoading,
  recruitId,
  cardListRef,
  onSelect,
  onSummon,
  onMakeNFTCard,
  onRestart,
  onCancelRecruit,
  setRecruitId
}) => {
  return (
    <FooterContent>
      <CardList ref={cardListRef}>
        {battle?.myCards?.map((card: any) => (
          <BattleCard3
            key={card.id}
            small
            active={true}
            style={(!isActionLoading && card?.owner) ? { border: "4px solid green" } : {}}
            isRecruitableCard={recruitId !== null}
            onClick={() => onSelect(card?.id)}
          >
            <CardImage
              src={card?.imgUrl || questionMark}
              alt={card?.name || "my-card"}
            />
            <CardName1>{card?.name}</CardName1>
            {card.isMintable && (
              <MintButton 
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering the card's onClick
                  onMakeNFTCard(card?.id);
                }}
              >
                Mint Card
              </MintButton>
            )}
          </BattleCard3>
        ))}
      </CardList>

      <FooterButtonContainer>
        {userInfo && userInfo?.gold < Price ? (
          <FooterButtonDisabled disabled>You need more gold than {Price}</FooterButtonDisabled>
        ) : (
          isActionLoading ? (
            <FooterButtonDisabled>Summon ({Price})</FooterButtonDisabled>
          ) : (
            <FooterButton onClick={onSummon}>Summon ({Price})</FooterButton>
          )
        )}

        {userInfo && userInfo?.gold < enemyPrice ? (
          <FooterButtonDisabled disabled>You need more gold than {enemyPrice}</FooterButtonDisabled>
        ) : (
          isActionLoading ? (
            <FooterButtonDisabled>Recruit Enemy ({enemyPrice})</FooterButtonDisabled>
          ) : (
            recruitId === "enemyCard" ? (
              <FooterButton
                onClick={onCancelRecruit}
                style={{
                  background: 'linear-gradient(135deg, #ff4757, #ff6b81)',
                  boxShadow: '0 4px 15px rgba(255,71,87,0.3)'
                }}
              >
                Cancel Recruit
              </FooterButton>
            ) : (
              <FooterButton
                onClick={() => setRecruitId("enemyCard")}
              >Recruit Enemy ({enemyPrice})</FooterButton>
            )
          )
        )}
        <FooterButton
          onClick={onRestart}
          title="Start a new battle from the beginning"
        >
          Restart Battle
        </FooterButton>
      </FooterButtonContainer>

      <CardList ref={cardListRef}>
        {nftCards?.map((nftCard: any) => (
          <BattleCard3
            key={nftCard.id}
            active={nftCard?.energy > 0}
            small
            style={!isActionLoading ? { border: "4px solid green" } : {}}
            isRecruitableCard={recruitId !== null}
            onClick={() => onSelect(nftCard?.id)}
          >
            <CardImage
              src={nftCard?.imgUrl || questionMark}
              alt={nftCard?.name || "my-nft-card"}
            />
            <CardName1>{nftCard?.name}</CardName1>
          </BattleCard3>
        ))}
      </CardList>
    </FooterContent>
  );
};

export default GameFooterArea; 