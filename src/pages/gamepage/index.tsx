import React, { useEffect, useState } from "react";
import { BattleCard3, BattleCard2, BattleCard1, BattleLevel, BattleSection, CardContainer, GameFooter, GamePageContainer, CardName, EnemyCardImage, SummonedCardImage, BattleResultNotification, BattleResultReason, ActionButton, FooterContent, CardList, FooterButtonDisabled, FooterButton, CardImage, CardName1, ButtonSection } from "./index.element";
import useBattle from "../../hooks/useBattle";

import questionMark from "../../assets/images/question-mark.webp";
import useLoading from "../../hooks/useLoading";
import useUser from "../../hooks/useUser";
import useContract from "../../hooks/useContract";

const GamePage: React.FC = () => {

    const {
        battle, judgement,
        getInitBattle,
        summonCard,
        recruitCard,
        tryAgainBattle,
        nextRoundBattle,
        sellCard,
        recruitEnemyCard,
        selectCard,
        enemyImgUrl,
        summonedImgUrl
    }: any = useBattle();
    const { isRecruitAvailable } = useLoading();
    const { userInfo } = useUser();
    const [gameAction, setGameAction] = useState(false);
    const [recruitId, setRecruitId] = useState<any>(null);
    const { summoning }: any = useLoading();
    const { makeToNFTCard }: any = useContract();


    useEffect(() => {
        if (!battle) {
            console.log("GamePage")
            getInitBattle();
        }
    }, [])


    const summon = async () => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        await summonCard();
        setGameAction(false);
        // }

    }


    const recruit = async (summonedCardId: string, replaceCardId: string) => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        await recruitCard(summonedCardId, replaceCardId);
        setGameAction(false);
        setRecruitId(null);
        // }
    }

    const sell = async () => {
        if (gameAction === true) return;
        setGameAction(true);
        await sellCard(battle?.summonedCard?.id);
        setGameAction(false);
        console.log(isRecruitAvailable, gameAction);
    }


    const recruitEnemy = async (enemyCardId: string, replaceCardId: string) => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        await recruitEnemyCard(enemyCardId, replaceCardId);
        setGameAction(false);
        setRecruitId(null);
        // }
    }

    const nextRound = async () => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        await nextRoundBattle();
        setGameAction(false);
        console.log("nextRound", battle);
        // }
    }


    const tryAgain = async () => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        await tryAgainBattle();
        setGameAction(false);
        console.log("tryAgain", battle);
        // }
    }

    const select = async (myCardId: string) => {
        if (gameAction === true) return;
        // else {
        setGameAction(true);
        if (recruitId === null) {
            await selectCard(myCardId);
        } else if (recruitId === "summonedCard") {
            const summonedCardId: string = battle?.summonedCard?.id;
            await recruit(summonedCardId, myCardId);
        } else if (recruitId === "enemyCard") {
            const enemyCardId: string = battle?.enemyCard?.id;
            await recruitEnemy(enemyCardId, myCardId);
        }
        setGameAction(false);
        setRecruitId(null);
        // }
    }

    const Price = Math.floor(battle?.level / 5) * 10 + 10;
    const enemyPrice = (Math.floor(battle?.level / 5) * 1 + 100) + 2000;

    return (
        <GamePageContainer>
            <BattleLevel>Battle Level: {battle?.level}</BattleLevel>

            <BattleSection>
                <div className="corner top-left" />
                <div className="corner top-right" />
                <div className="corner bottom-left" />
                <div className="corner bottom-right" />

                <CardContainer>

                    <BattleCard1 summoning={summoning}>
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
                                }}>
                                    X
                                </h2>
                            )
                        }
                        <EnemyCardImage
                            src={enemyImgUrl || questionMark}
                            alt={"enemy-card"}
                            isQuestionMark={!enemyImgUrl}
                            isEnemyCard={true}
                            loser={judgement?.battleResult !== null ? (judgement?.battleResult === "false" ? false : true) : false}
                        />

                    </BattleCard1>

                    <BattleCard2 summoning={summoning}>
                        <CardName>{battle?.summonedCard?.name || "Summon or choose a creature below"}</CardName>
                        {
                            judgement?.battleResult !== null && judgement?.battleResult === "false" && (
                                <h2 style={{
                                    zIndex: 1000,
                                    position: "absolute",
                                    top: "80px",
                                    right: "70px",
                                    color: "red",

                                    fontSize: "160px",
                                    fontWeight: "bold"

                                }}>
                                    X
                                </h2>
                            )
                        }
                        <SummonedCardImage

                            src={summonedImgUrl || questionMark}
                            alt={"my-card"}
                            isQuestionMark={!summonedImgUrl}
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
                    {
                        judgement !== null && (
                            judgement.battleResult !== null ? (
                                judgement.battleResult === "false" ? (
                                    !summonedImgUrl ? (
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
                                            {!summonedImgUrl ? (
                                                <ActionButton variant="sell-disabled">
                                                    Sell
                                                </ActionButton>

                                            ) : (
                                                <ActionButton variant="sell" onClick={sell}>
                                                    Sell
                                                </ActionButton>
                                            )}
                                            {!summonedImgUrl ? (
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
                                        battle.enemyCard === null ? (
                                            <ActionButton variant="next-disabled">
                                                Next Round

                                            </ActionButton>
                                        ) : (
                                            <ActionButton variant="next" disabled={gameAction} onClick={nextRound}>
                                                Next Round
                                            </ActionButton>
                                        )
                                    )

                                )
                            ) : (
                                !!isRecruitAvailable && (
                                    <ActionButton variant="next" disabled={gameAction} onClick={nextRound}>
                                        Next Round
                                    </ActionButton>
                                )

                            )
                        )
                    }
                </ButtonSection>

            </BattleSection>


            <GameFooter>
                <FooterContent>
                    <CardList>
                        {
                            battle?.myCards?.map((card: any) => (
                                <BattleCard3
                                    key={card.id}
                                    small
                                    style={(!gameAction && card?.owner) ? { border: "4px solid green" } : {}}
                                    isRecruitableCard={recruitId !== null ? true : false}
                                    onClick={() => select(card?.id)}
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
                    <div onClick={() => {
                        makeToNFTCard(battle?.enemyCard);
                    }}>
                        NFTCard
                    </div>

                    <div style={{ color: "white" }}>{isRecruitAvailable}</div>
                    <div>


                        {
                            userInfo && userInfo?.gold < Price ? (
                                <FooterButtonDisabled disabled>You need more gold than {Price}</FooterButtonDisabled>
                            ) : (
                                gameAction || !!judgement.battleResult ? (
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
                                gameAction || !!judgement.battleResult ? (
                                    <FooterButtonDisabled>Recruit Enemy ({enemyPrice})</FooterButtonDisabled>
                                ) : (
                                    <FooterButton
                                        onClick={() => {
                                            setRecruitId("enemyCard");
                                        }}
                                    >Recruit Enemy ({enemyPrice})</FooterButton>
                                )
                            )
                        }
                    </div>
                </FooterContent>
            </GameFooter>
        </GamePageContainer>
    );


};

export default GamePage;