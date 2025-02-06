import { useGlobalContext } from "../context";
import { battleProvider } from "../service";
import { useNotificationStore } from "./useNotification";
import useCards from "./useCards";
import useLoading from "./useLoading";

const useBattle = () => {
    const { state, update }: any = useGlobalContext();
    const { getCardImage } = useCards();
    const { ActionLoadingTrue, ActionLoadingFalse, RecruitAvailableTrue, RecruitAvailableFalse, SummonLoadingTrue, SummonLoadingFalse } = useLoading();

    const getInitBattle = async () => {
        const result = await battleProvider.getInitBattle();
        if (result === null) return;
        const _battle = result.data;
        update({ battle: _battle });

        // after get init battle, added imgUrl
        if (!!_battle.enemyCard.imgUrl) return;

        const { imgUrl, cardId } = await getCardImage(_battle.enemyCard.name, _battle.enemyCard.id);

        if (_battle.enemyCard.id !== cardId) return;
        update({ battle: { ..._battle, enemyCard: { ..._battle.enemyCard, imgUrl: imgUrl } } });
    }

    const summonCard = async () => {
        ActionLoadingTrue();
        if (state.battle.summonedCard && state.battle.summonedCard.name !== "") {
            alert("summoned card is not null");
            return;
        }
        if (!state.battle.enemyCard || state.battle.enemyCard.name === "") {
            alert("enemy card is not exist");
            return;
        }
        SummonLoadingTrue();
        const result = await battleProvider.summonCard();
        if (result === null) return;
        const { battle, judgement }: any = result.data;
        SummonLoadingFalse();
        update({ battle: battle, judgement: judgement });

        RecruitAvailableTrue();
        // after summon card, added imgUrl
        if (!!battle?.summonedCard?.imgUrl) return;

        const { imgUrl, cardId } = await getCardImage(battle?.summonedCard?.name, battle?.summonedCard?.id);
        if (battle?.summonedCard && battle?.summonedCard?.id !== cardId) return;
        update({ battle: { ...state.battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
    }

    const recruitCard = async (summonedCardId: string, replaceCardId: string) => {
        if (state.loading.isActionLoading === false) {
            ActionLoadingTrue();
        }
        console.log(summonedCardId, replaceCardId);
        const result = await battleProvider.recruitCard(summonedCardId, replaceCardId);
        if (result === null) return;
        const summonedCard = state.battle.summonedCard;
        const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == replaceCardId);
        const _battle = state.battle;
        _battle.myCards[replaceCardIndex] = summonedCard;
        update({ battle: { ...state.battle, myCards: _battle.myCards } });
        RecruitAvailableFalse();
    }

    const tryAgainBattle = async () => {
        if (state.loading.isActionLoading === false) {
            ActionLoadingTrue();
        }
        await _getBattle();
        console.log(state.loading);
        // update({ loading: { ...state.loading, isActionLoading: false, summoning: false } });
        ActionLoadingFalse();
        RecruitAvailableFalse();
        console.log("state.loading changed", state.loading);
    }

    const nextRoundBattle = async () => {
        if (state.loading.isActionLoading === false) {
            ActionLoadingTrue();
        }
        await _getBattle();
        console.log(state.loading);
        ActionLoadingFalse();
        RecruitAvailableFalse();
        // update({ loading: { ...state.loading, isActionLoading: false, summoning: false } });
        console.log("state.loading changed", state.loading);
    }

    const sellCard = async (cardId: string) => {
        console.log(state.loading);
        if (state.loading.isActionLoading === false) {
            ActionLoadingTrue();
        }
        RecruitAvailableFalse();
        // update({ loading: { ...state.loading, isActionLoading: true, summoning: true } });
        console.log("state.loading changed", state.loading);

        await battleProvider.sellCard(cardId);
        update({ battle: { ...state.battle, summonedCard: null } });
    }

    const recruitEnemyCard = async (enemyCardId: string, cardId: string) => {
        ActionLoadingTrue();
        const enemyCard = state.battle.enemyCard;
        const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
        const _battle = state.battle;
        _battle.myCards[replaceCardIndex] = enemyCard;
        update({ battle: { ...state.battle, myCards: _battle.myCards } });
        await battleProvider.recruitEnemyCard(enemyCardId, cardId);
        RecruitAvailableTrue();
    }

    const selectCard = async (cardId: string) => {
        ActionLoadingTrue();
        SummonLoadingTrue();
        // const card = state.battle.myCards.find((card: any) => card.id == cardId);
        const _myCards = state.battle.myCards;
        const index = _myCards.findIndex((card: any) => card.id == cardId);
        let card: any;

        if (index === -1) {
            card = state.nftCards.find((nft: any) => nft.id == cardId);
        } else {
            card = _myCards[index];
        }

        if (card.name === "Summon to recruit") {
            useNotificationStore.getState().showNotification("card not found", "success");
            SummonLoadingFalse();
            return;
        }
        if (state.battle.summonedCard && state.battle.summonedCard.name !== "") {
            alert("summoned card is not null");
            SummonLoadingFalse();
            return;
        }
        if (!state.battle.enemyCard || state.battle.enemyCard.name === "") {
            alert("enemy card is not exist");
            SummonLoadingFalse();
            return;
        }

        update({ battle: { ...state.battle, summonedCard: card } });

        const result = await battleProvider.selectCard(cardId);
        if (result === null) return;
        const { judgement }: any = result.data;
        update({ judgement });

        SummonLoadingFalse();

        if (judgement.battleResult == "true") return;

        useNotificationStore.getState().showNotification("false", "error");
        const cardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
        const _battle = state.battle;
        _battle.myCards[cardIndex] = {
            id: (cardIndex + 1).toString(),
            name: "Summon to recruit",
            imgUrl: null
        };

        update({ battle: { ...state.battle, myCards: _battle.myCards, summonedCard: card } });
    }


    const _getBattle = async () => {
        if (state.loading.isActionLoading === false) {
            ActionLoadingTrue();
        }
        const result = await battleProvider.getBattle();
        if (result.status === "failed") return;
        const battle = result.data;
        update({ battle: battle, judgement: { ...state.judgement, battleResult: null, reason: null } });

        RecruitAvailableFalse();

        if (battle?.enemyCard && !battle?.enemyCard?.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.enemyCard.name, battle.enemyCard.id);
            if (battle.enemyCard.id == cardId) {
                battle.enemyCard.imgUrl = imgUrl;
                update({ battle: { ...battle, enemyCard: { ...battle.enemyCard, imgUrl: imgUrl } } });
            }
        }

        if (battle?.summonedCard && !battle?.summonedCard?.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.summonedCard.name, battle.summonedCard.id);
            if (battle.summonedCard.id == cardId) {
                battle.summonedCard.imgUrl = imgUrl;
                update({ battle: { ...battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
            }
        }
        ActionLoadingFalse();
    }

    const _addImgUrl = async () => {

    }



    return {
        battle: state.battle,
        judgement: state.judgement,
        approaching: state.approaching,

        getInitBattle,
        summonCard,
        recruitCard,
        tryAgainBattle,
        nextRoundBattle,
        sellCard,
        recruitEnemyCard,
        selectCard
    }
}

export default useBattle;