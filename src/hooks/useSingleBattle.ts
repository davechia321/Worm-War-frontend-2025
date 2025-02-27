import { useGlobalContext } from "../context";
import { singleBattleProvider } from "../service";
import { toast } from "react-toastify";
import useCards from "./useCards";
import useLoading from "./useLoading";

const useBattle = () => {
    const { state, update }: any = useGlobalContext();
    const { getCardImage } = useCards();
    const { ActionLoadingTrue, ActionLoadingFalse, RecruitAvailableTrue, RecruitAvailableFalse, SummonLoadingTrue, SummonLoadingFalse, ImgGenerateFalse, ImgGenerateTrue } = useLoading();

    const getInitBattle = async () => {
        try {
            ImgGenerateFalse();
            const result = await singleBattleProvider.getInitBattle();
            const _battle = result;
            update({ battle: _battle });
            // after get init battle, added imgUrl
            if (!!_battle.enemyCard.imgUrl) {
                ImgGenerateTrue();
                return;
            };
            const { imgUrl, cardId } = await getCardImage(_battle.enemyCard.name, _battle.enemyCard.id);

            if (_battle.enemyCard.id !== cardId) return;
            ImgGenerateTrue();
            update({ battle: { ..._battle, enemyCard: { ..._battle.enemyCard, imgUrl: imgUrl } } });
        } catch (error: any) {
            // toast.error("Failed to get init battle");
            toast.error(error.message);
            console.log(error.message);
            ImgGenerateTrue();
        }
    }



    const summonCard = async () => {
        try {

            if (!!state.battle.summonedCard && !!state.battle.summonedCard.id) {
                throw new Error("summoned card is not null");
            }
            if (!state.battle.enemyCard || state.battle.enemyCard.name === "") {
                throw new Error("enemy card is not exist");
            }
            ImgGenerateFalse();
            ActionLoadingTrue();
            SummonLoadingTrue();
            const result = await singleBattleProvider.summonCard();
            const { battle, judgement }: any = result;
            console.log("battle", battle)
            SummonLoadingFalse();

            update({ battle: battle, judgement: judgement });

            RecruitAvailableTrue();
            // after summon card, added imgUrl
            if (!!battle?.summonedCard?.imgUrl) {
                ImgGenerateTrue();
                return;
            };
            const { imgUrl, cardId } = await getCardImage(battle?.summonedCard?.name, battle?.summonedCard?.id);

            if (battle?.summonedCard && battle?.summonedCard?.id !== cardId) return;
            ImgGenerateTrue();
            update({ battle: { ...state.battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
        } catch (error: any) {
            // toast.error("Failed to summon card");
            toast.error(error.message);
            console.log(error.message);
            ImgGenerateTrue();
        }
    }



    const recruitCard = async (summonedCardId: string, replaceCardId: string) => {
        try {
            console.log(summonedCardId, replaceCardId);

            const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == replaceCardId);
            if (replaceCardIndex === -1) {
                throw new Error("You can't recruit card");
            }

            ActionLoadingTrue();
            const summonedCard = state.battle.summonedCard;
            const _battle = state.battle;
            _battle.myCards[replaceCardIndex] = summonedCard;
            update({ battle: { ...state.battle, myCards: _battle.myCards } });
            await singleBattleProvider.recruitCard(summonedCardId, replaceCardId);

            RecruitAvailableFalse();

        } catch (error: any) {
            // toast.error("Failed to recruit card");
            toast.error(error.message);
            console.log(error.message);
        }

    }



    const sellCard = async (cardId: string) => {
        try {
            console.log(state.loading);
            ActionLoadingTrue();
            RecruitAvailableFalse();
            console.log("state.loading changed", state.loading);
            await singleBattleProvider.sellCard(cardId);
            update({ battle: { ...state.battle, summonedCard: null } });
        } catch (error: any) {
            // toast.error("Failed to sell card");
            toast.error(error.message);

            console.log(error.message);
        }

    }



    const tryAgainBattle = async () => {
        try {
            ActionLoadingTrue();
            await _getBattle();
            ActionLoadingFalse();
            RecruitAvailableFalse();
        } catch (error: any) {
            // toast.error("Failed to try again battle");
            toast.error(error.message);

            console.log(error.message);
        }

    }


    const nextRoundBattle = async () => {
        try {
            ActionLoadingTrue();
            await _getBattle();
            ActionLoadingFalse();
            RecruitAvailableFalse();
        } catch (error: any) {
            // toast.error("Failed to next round battle");
            toast.error(error.message);

            console.log(error.message);
        }
    }

    const recruitEnemyCard = async (enemyCardId: string, cardId: string) => {
        try {
            const enemyCard = state.battle.enemyCard;
            const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
            if (replaceCardIndex === -1) {
                throw new Error("You can't recruit enemy card");
            }
            ActionLoadingTrue();
            const _battle = state.battle;
            _battle.myCards[replaceCardIndex] = enemyCard;
            update({ battle: { ...state.battle, myCards: _battle.myCards } });
            await singleBattleProvider.recruitEnemyCard(enemyCardId, cardId);
            RecruitAvailableTrue();
        } catch (error: any) {
            // toast.error("Failed to recruit enemy card");
            toast.error(error.message);

            console.log(error.message);
        }

    }

    const selectCard = async (cardId: string) => {
        try {
            const _myCards = state.battle.myCards;
            const index = _myCards.findIndex((card: any) => card.id == cardId);
            let card: any;
            if (index === -1) {
                card = state.nftCards.find((nft: any) => nft.id == cardId);
                if(card.energy === 0){
                    throw new Error("energy is not enough");
                }
            } else {
                card = _myCards[index];
            }

            if (card.name === "Summon to recruit") {
                throw new Error("card not found");
            }
            if (state.battle.summonedCard && !state.battle.summonedCard.name) {
                throw new Error("summoned card is not null");
            }
            if (!state.battle.enemyCard || state.battle.enemyCard.name === "") {
                throw new Error("enemy card is not exist");
            }

            ActionLoadingTrue();
            SummonLoadingTrue();
            update({ battle: { ...state.battle, summonedCard: card } });

            const result = await singleBattleProvider.selectCard(cardId);
            const { judgement }: any = result;
            update({ judgement });

            SummonLoadingFalse();

            if (judgement.battleResult == "true") return;

            const cardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
            const _battle = state.battle;

            _battle.myCards[cardIndex] = {
                id: (cardIndex + 1).toString(),
                name: "Summon to recruit",
                imgUrl: null
            };

            update({ battle: { ...state.battle, myCards: _battle.myCards, summonedCard: card } });
        } catch (error: any) {
            // toast.error("Failed to select card");
            toast.error(error.message);

            SummonLoadingFalse();
            console.log(error.message);
        }
    }

    const deleteBattle = async () => {
        try {
            await singleBattleProvider.deleteBattle();
            update({
                battle: null, judgement: {
                    battleResult: null,
                    reason: null
                }, loading: {
                    isPageLoading: false,
                    summoning: false,
                    isActionLoading: false,
                    isRecruitAvailable: false,
                }
            });
        } catch (error: any) {
            // toast.error("Failed to delete battle");
            toast.error(error.message);

            console.log(error.message);
        }
    }

    const getBackgroundImg = async (level: number) => {
        try {
            const background = await singleBattleProvider.getBackgroundImg(level)
            console.log("background", background)
            update({
                backgroundImg : background.imgUrl
            })
        } catch (error : any) {
            // toast.error("Failed to getBackgroundImg");
            toast.error(error.message);

            console.log(error.message)
        }
    }

    const _getBattle = async () => {
        try {
            ActionLoadingTrue();
            const result = await singleBattleProvider.getBattle();
            const battle = result;
            update({ battle: battle, judgement: { ...state.judgement, battleResult: null, reason: null } });

            RecruitAvailableFalse();

            if (battle?.enemyCard && !battle?.enemyCard?.imgUrl) {
                ImgGenerateFalse();
                const { imgUrl, cardId } = await getCardImage(battle.enemyCard.name, battle.enemyCard.id);
                if (battle.enemyCard.id == cardId) {
                    battle.enemyCard.imgUrl = imgUrl;
                    update({ battle: { ...battle, enemyCard: { ...battle.enemyCard, imgUrl: imgUrl } } });
                }
                ImgGenerateTrue();
            }

            if (battle?.summonedCard && !battle?.summonedCard?.imgUrl) {
                ImgGenerateFalse();
                const { imgUrl, cardId } = await getCardImage(battle.summonedCard.name, battle.summonedCard.id);
                if (battle.summonedCard.id == cardId) {
                    battle.summonedCard.imgUrl = imgUrl;
                    update({ battle: { ...battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
                }
                ImgGenerateTrue();
            }
            ActionLoadingFalse();
        } catch (error: any) {
            // toast.error("Failed to get battle");
            toast.error(error.message);
            ImgGenerateTrue();
            console.log(error.message);
        }

    }

    return {
        battle: state.battle,
        judgement: state.judgement,
        approaching: state.approaching,
        backgroundImg : state.backgroundImg,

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
    }
}

export default useBattle;