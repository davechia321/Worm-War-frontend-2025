import React, { useEffect, useRef, useState } from "react";
import { BattleCard3, BattleCard2, BattleCard1, BattleLevel, BattleSection, CardContainer, GameFooter, GamePageContainer, CardName, EnemyCardImage, SummonedCardImage, BattleResultNotification, BattleResultReason, ActionButton, FooterContent, FooterButtonContainer, CardList, FooterButtonDisabled, FooterButton, CardImage, CardName1, ButtonSection, RestartButton, BattleEffects, VSDisplay } from "./index.element";
import useBattle from "../../hooks/useSingleBattle";
import { useNavigate } from "react-router-dom";

import questionMark from "../../assets/images/question-mark.webp";
import useLoading from "../../hooks/useLoading";
import useUser from "../../hooks/useUser";
import useContract from "../../hooks/useContract";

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
    const { summoning, isActionLoading, ActionLoadingTrue, ActionLoadingFalse }: any = useLoading();
    const { nftCards, makeNFTCard, getNFTCards }: any = useContract();
    const [level, setLevel] = useState(1)
    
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
        }
    }, [battle])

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

                <CardContainer>
                    <BattleCard1 summoning={summoning} isPadding={!!battle?.enemyCard?.imgUrl}>
                        <CardName>
                            <h3>{battle?.enemyCard?.name}</h3>
                        </CardName>
                        {
                            judgement?.battleResult !== null && judgement?.battleResult === "true" && (
                                <h2 style={{
                                    display: "flex",
                                    position: "absolute",
                                    color: "rgba(255, 0, 0, 0.7)",
                                    fontSize: "112px",
                                    zIndex: 20,
                                    inset: 0,
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: 0,
                                    userSelect: "none",
                                    transform: "translate(0%, 0%)",
                                }}>
                                    X
                                </h2>
                            )
                        }
                        <EnemyCardImage
                            src={battle?.enemyCard?.imgUrl || questionMark}
                            alt={"enemy-card"}
                            isQuestionMark={!battle?.enemyCard?.imgUrl}
                            isEnemyCard={true}
                            loser={judgement?.battleResult !== null ? (judgement?.battleResult === "false" ? false : true) : false}
                        />
                    </BattleCard1>

                    <VSDisplay />

                    <BattleEffects active={judgement?.battleResult === null}>
                        {[...Array(12)].map((_, i) => (
                            <div key={i} className="sparkle" />
                        ))}
                    </BattleEffects>

                    <BattleCard2 summoning={summoning} isPadding={!!battle?.summonedCard?.imgUrl}>
                        <CardName>{battle?.summonedCard?.name || "Summon or choose a creature below"}</CardName>
                        {
                            judgement?.battleResult !== null && judgement?.battleResult === "false" && (
                                <h2 style={{
                                    position: "absolute",
                                    color: "rgba(255, 0, 0, 0.7)",
                                    fontSize: "112px",
                                    zIndex: 20,
                                    inset: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    margin: 0,
                                    userSelect: "none",
                                    transform: "translate(0%, 0%)",
                                }}>
                                    X
                                </h2>
                            )
                        }
                        <SummonedCardImage

                            src={battle?.summonedCard?.imgUrl || questionMark}
                            alt={"my-card"}
                            isQuestionMark={!battle?.summonedCard?.imgUrl}
                            loser={judgement?.battleResult !== null ? (judgement?.battleResult === "false" ? true : false) : false}
                        />
                    </BattleCard2>

                </CardContainer>
                <>
                    {
                        judgement !== null && (
                            judgement.battleResult !== null && (
                                <>
                                    {
                                        judgement.battleResult === "false" ?
                                            <BattleResultNotification>{battle?.summonedCard?.name} died</BattleResultNotification>
                                            :
                                            <BattleResultNotification>{battle?.summonedCard?.name} win</BattleResultNotification>
                                    }
                                    <BattleResultReason>{judgement.reason}</BattleResultReason>
                                </>
                            )
                        )
                    }
                </>

                <ButtonSection>
                    {recruitId === "summonedCard" ? (
                        <ActionButton variant="retry" onClick={cancelRecruit}>
                            Cancel Recruit
                        </ActionButton>
                    ) : (
                        judgement !== null && (
                            judgement.battleResult !== null ? (
                                judgement.battleResult === "false" ? (
                                    battle?.summonedCard?.imgUrl === null ? (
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
                                            {battle?.summonedCard?.imgUrl === null ? (
                                                <ActionButton variant="sell-disabled">
                                                    Sell
                                                </ActionButton>
                                            ) : (
                                                <ActionButton variant="sell" onClick={sell}>
                                                    Sell
                                                </ActionButton>
                                            )}
                                            {battle?.summonedCard?.imgUrl === null ? (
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

            <GameFooter>
                <FooterContent>
                    <CardList
                        // onWheel={handleWheel}
                        ref={cardListRef}
                    >
                        {
                            battle?.myCards?.map((card: any) => (
                                <BattleCard3
                                    key={card.id}
                                    small
                                    active={true}
                                    style={(!isActionLoading && card?.owner) ? { border: "4px solid green" } : {}}
                                    isRecruitableCard={recruitId !== null ? true : false}
                                    onClick={() => select(card?.id)}
                                    onContextMenu={(e) => {
                                        e.preventDefault();
                                        // setRecruitId("enemyCard");
                                        makeToNFTCard(card?.id);
                                    }}
                                >
                                    <CardImage
                                        src={card?.imgUrl || questionMark}
                                        alt={card?.name || "my-card"}
                                    />

                                    <CardName1>{card?.name}</CardName1>
                                </BattleCard3>
                            ))
                        }
                    </CardList>

                    <FooterButtonContainer>
                        {
                            userInfo && userInfo?.gold < Price ? (
                                <FooterButtonDisabled disabled>You need more gold than {Price}</FooterButtonDisabled>
                            ) : (
                                isActionLoading ? (
                                    <FooterButtonDisabled>Summon ({Price})</FooterButtonDisabled>
                                ) : (
                                    <FooterButton onClick={summon}>Summon ({Price})</FooterButton>
                                )
                            )
                        }

                        {
                            userInfo && userInfo?.gold < enemyPrice ? (
                                <FooterButtonDisabled disabled>You need more gold than {enemyPrice}</FooterButtonDisabled>
                            ) : (
                                isActionLoading ? (
                                    <FooterButtonDisabled>Recruit Enemy ({enemyPrice})</FooterButtonDisabled>
                                ) : (
                                    recruitId === "enemyCard" ? (
                                        <FooterButton
                                            onClick={cancelRecruit}
                                            style={{
                                                background: 'linear-gradient(135deg, #ff4757, #ff6b81)',
                                                boxShadow: '0 4px 15px rgba(255,71,87,0.3)'
                                            }}
                                        >
                                            Cancel Recruit
                                        </FooterButton>
                                    ) : (
                                        <FooterButton
                                            onClick={() => {
                                                setRecruitId("enemyCard");
                                            }}
                                        >Recruit Enemy ({enemyPrice})</FooterButton>
                                    )
                                )
                            )
                        }
                        <FooterButton
                            onClick={restartBattle}
                            title="Start a new battle from the beginning"
                        >
                            Restart Battle
                        </FooterButton>
                    </FooterButtonContainer>

                    <CardList
                        // onWheel={handleWheel}
                        ref={cardListRef}
                    >
                        {
                            nftCards?.map((nftCard: any) => (
                                <BattleCard3
                                    key={nftCard.id}
                                    active={nftCard?.energy > 0 ? true : false}
                                    small
                                    style={!isActionLoading ? { border: "4px solid green" } : {}}
                                    isRecruitableCard={recruitId !== null ? true : false}
                                    onClick={() => select(nftCard?.id)}
                                >
                                    <CardImage
                                        src={nftCard?.imgUrl || questionMark}
                                        alt={nftCard?.name || "my-nft-card"}
                                    />
                                    <CardName1>{nftCard?.name}</CardName1>
                                </BattleCard3>
                            ))
                        }
                    </CardList>
                </FooterContent>
            </GameFooter>
        </GamePageContainer>
    );


};

export default GamePage;