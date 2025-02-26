import React, { useEffect, useRef, useState } from "react";
import { BattleLevel, BattleSection, GameFooter, GamePageContainer, ActionButton, ButtonSection } from "./index.element";
import useBattle from "../../hooks/useSingleBattle";
import { useNavigate } from "react-router-dom";

import useLoading from "../../hooks/useLoading";
import useUser from "../../hooks/useUser";
import useContract from "../../hooks/useContract";
import BattleArea from './components/battleArea';
import GameFooterArea from './components/footer';

const GamePage: React.FC = () => {

    const navigate = useNavigate()
    const {
        battle, judgement, backgroundImg,
        getInitBattle,
        summonCard,
        recruitCard,
        tryAgainBattle,
        nextRoundBattle,
        sellCard,
        recruitEnemyCard,
        selectCard,
        deleteBattle,
        getBackgroundImg
    }: any = useBattle();
    const { isRecruitAvailable } = useLoading();
    const { userInfo, getUserInfo, getInitUserInfo } = useUser();
    const [recruitId, setRecruitId] = useState<any>(null);
    const { summoning, isActionLoading, ActionLoadingTrue, ActionLoadingFalse, isImgGenerate }: any = useLoading();
    const { nftCards, makeNFTCard, getNFTCards }: any = useContract();
    const [level, setLevel] = useState(1)
    const [isFooterVisible, setIsFooterVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);
    
    // useEffect(() => {
    //     if (!battle) {
    //         console.log("GamePage")
    //         getInitBattle();
    //     }
    // }, [])
    useEffect(() => {
        getBackgroundImg(battle?.level)
    }, [level])

    useEffect(() => {
        if (!!battle) {
            getNFTCards();
            getUserInfo();
            if((battle?.level % 5) === 0) {
                setLevel(battle.level)
            }
        } else {
            getInitBattle();
            console.log(battle)
        }
    }, [battle])

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY-50;
            
            if (currentScrollY > lastScrollY) {
                // Scrolling down
                setIsFooterVisible(false);
            } else {
                // Scrolling up
                setIsFooterVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    const summon = async () => {

        if (isActionLoading === true) return;
        await summonCard();
    }

    const recruit = async (summonedCardId: string, replaceCardId: string) => {
        await recruitCard(summonedCardId, replaceCardId);
    }

    const sell = async () => {
        if (!battle?.summonedCard?.id) return;
        await sellCard(battle?.summonedCard?.id);

    }

    const recruitEnemy = async (enemyCardId: string, replaceCardId: string) => {
        if (isActionLoading === true) return;
        await recruitEnemyCard(enemyCardId, replaceCardId);
        setRecruitId(null);
    }

    const nextRound = async () => {
        await nextRoundBattle();
    }

    const tryAgain = async () => {
        await tryAgainBattle();
    }

    const select = async (myCardId: string) => {
        if (recruitId === null) {
            if (isActionLoading === true) return;
            await selectCard(myCardId);
        } else if (recruitId === "summonedCard") {
            const summonedCardId: string = battle?.summonedCard?.id;
            await recruit(summonedCardId, myCardId);
        } else if (recruitId === "enemyCard") {
            const enemyCardId: string = battle?.enemyCard?.id;
            await recruitEnemy(enemyCardId, myCardId);
        }
        setRecruitId(null);
    }

    const restartBattle = async () => {
        await deleteBattle();
        await getInitUserInfo();
        console.log('battle', battle, judgement)
    }

    const makeToNFTCard = async (cardId: string) => {
        if (isActionLoading === true) return;
        ActionLoadingTrue();
        await makeNFTCard(cardId);
        await getNFTCards();
        ActionLoadingFalse();
        console.log(nftCards);
    }

    const Price = Math.floor(battle?.level / 5) * 10 + 10;
    const enemyPrice = (Math.floor(battle?.level / 5) * 10 + 100) + 500;

    // Update the handleWheel function with proper TypeScript types
    // const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    //     const container = event.currentTarget;
    //     event.preventDefault();
    //     container.scrollLeft += event.deltaY;
    // };

    const cardListRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const container = cardListRef.current;
        if (!container) return;

        const handleWheel = (event: WheelEvent) => {
            event.preventDefault(); // Prevent default scrolling
            container.scrollLeft += event.deltaY;
        };

        // Add non-passive event listener
        container.addEventListener("wheel", handleWheel, { passive: false });

        return () => {
            container.removeEventListener("wheel", handleWheel);
        };
    }, []);

    const cancelRecruit = () => {
        setRecruitId(null);
    };

    return (
        <GamePageContainer backgroundImg = {backgroundImg}>
            <BattleLevel>Battle Level: {battle?.level}</BattleLevel>

            <BattleSection>
                <div className="corner top-left" />
                <div className="corner top-right" />
                <div className="corner bottom-left" />
                <div className="corner bottom-right" />

                <BattleArea 
                    battle={battle}
                    judgement={judgement}
                    summoning={summoning}
                />

                <ButtonSection>
                    {recruitId === "summonedCard" ? (
                        <ActionButton variant="retry" onClick={cancelRecruit}>
                            Cancel Recruit
                        </ActionButton>
                    ) : (
                        judgement !== null && (
                            judgement.battleResult !== null ? (
                                judgement.battleResult === "false" ? (
                                    !isImgGenerate ? (
                                        <ActionButton variant="retry-disabled">
                                            Try Again
                                        </ActionButton>
                                    ) : (
                                        <ActionButton variant="retry" onClick={tryAgain}>
                                            Try Again
                                        </ActionButton>
                                    )

                                ) : (
                                    !!isRecruitAvailable ? (
                                        <div className='new-card-button'>
                                            {!isImgGenerate ? (
                                                <ActionButton variant="sell-disabled">
                                                    Sell
                                                </ActionButton>
                                            ) : (
                                                <ActionButton variant="sell" onClick={sell}>
                                                    Sell
                                                </ActionButton>
                                            )}
                                            {!isImgGenerate ? (
                                                <ActionButton variant="recruit-disabled">
                                                    Recruit
                                                </ActionButton>
                                            ) : (
                                                <ActionButton
                                                    variant="recruit"
                                                    onClick={() => {
                                                        setRecruitId("summonedCard");
                                                    }}
                                                >
                                                    Recruit
                                                </ActionButton>
                                            )}
                                        </div>
                                    ) : (
                                        battle?.enemyCard?.id === null ? (
                                            <ActionButton variant="next-disabled">
                                                Next Round
                                            </ActionButton>
                                        ) : (
                                            <ActionButton variant="next" onClick={nextRound}>
                                                Next Round
                                            </ActionButton>
                                        )
                                    )

                                )
                            ) : (
                                !!isRecruitAvailable && (
                                    <ActionButton variant="next" onClick={nextRound}>
                                        Next Round
                                    </ActionButton>
                                )

                            )
                        )
                    )}
                </ButtonSection>
            </BattleSection>

            <GameFooter $isVisible={isFooterVisible}>
                <GameFooterArea
                    battle={battle}
                    nftCards={nftCards}
                    userInfo={userInfo}
                    Price={Price}
                    enemyPrice={enemyPrice}
                    isActionLoading={isActionLoading}
                    recruitId={recruitId}
                    cardListRef={cardListRef}
                    onSelect={select}
                    onSummon={summon}
                    onMakeNFTCard={makeToNFTCard}
                    onRestart={restartBattle}
                    onCancelRecruit={cancelRecruit}
                    setRecruitId={setRecruitId}
                />
            </GameFooter>
        </GamePageContainer>
    );


};

export default GamePage;