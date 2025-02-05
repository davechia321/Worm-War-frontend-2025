import { useGlobalContext } from "../context";
import { battleProvider } from "../service";
import { useNotificationStore } from "./useNotification";
import useCards from "./useCards";
import useLoading from "./useLoading";

const useBattle = () => {
    const { state, update }: any = useGlobalContext();
    const { getCardImage } = useCards();
    const { RecruitAvailableTrue, RecruitAvailableFalse, SummonLoadingTrue, SummonLoadingFalse } = useLoading();

    const getInitBattle = async () => {
        const result = await battleProvider.getInitBattle();
        if (result === null) return;
        const _battle = result.data;
        await update({ battle: _battle, enemyImgUrl: _battle?.enemyCard?.imgUrl, summonedImgUrl: _battle?.summonedCard?.imgUrl });

        if (!state.enemyImgUrl) {
            const { imgUrl, cardId } = await getCardImage(_battle.enemyCard.name, _battle.enemyCard.id);
            if (_battle.enemyCard.id == cardId) {
                _battle.enemyCard.imgUrl = imgUrl;
                update({ enemyImgUrl: imgUrl, battle: { ...state.battle, enemyCard: { ...state.battle.enemyCard, imgUrl: imgUrl } } });
            }
        }

    }


    const summonCard = async () => {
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
        console.log("summonCard in useBattle", battle, judgement);
        SummonLoadingFalse();
        console.log("battle in useBattle", battle);
        await update({ battle: battle, judgement: judgement, enemyImgUrl: battle?.enemyCard?.imgUrl });

        RecruitAvailableTrue();

        if (!state.summonedImgUrl) {
            console.log("summonedCard Img", state.battle);
            const { imgUrl, cardId } = await getCardImage(battle?.summonedCard?.name, battle?.summonedCard?.id);
            if (battle?.summonedCard && battle?.summonedCard?.id == cardId) {

                update({ battle: { ...state.battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } }, summonedImgUrl: imgUrl });
            }

        }

    }


    const recruitCard = async (summonedCardId: string, replaceCardId: string) => {
        const summonedCard = state.battle.summonedCard;
        const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == replaceCardId);
        const _battle = state.battle;
        _battle.myCards[replaceCardIndex] = summonedCard;
        update({ battle: { ...state.battle, myCards: _battle.myCards }, summonedImgUrl: summonedCard.imgUrl });
        await battleProvider.recruitCard(summonedCardId, replaceCardId);
        RecruitAvailableFalse();
    }


    const tryAgainBattle = async () => {
        console.log("tryAgainBattle");
        await _getBattle();
        RecruitAvailableFalse();
    }



    const nextRoundBattle = async () => {
        console.log("nextRoundBattle");
        // await update({ judgement: { ...state.judgement, battleResult: null, reason: null } });
        await _getBattle();
        RecruitAvailableFalse();
    }


    const sellCard = async (cardId: string) => {

        RecruitAvailableFalse();
        update({ battle: { ...state.battle, summonedCard: null }, summonedImgUrl: null });
        await battleProvider.sellCard(cardId);
    }


    const recruitEnemyCard = async (enemyCardId: string, cardId: string) => {

        const enemyCard = state.battle.enemyCard;
        const _myCards = state.battle.myCards;
        const selectedCardIndex = _myCards.findIndex((card: any) => card.id == cardId);

        if (selectedCardIndex !== -1) {
            _myCards[selectedCardIndex] = enemyCard;
            update({ battle: { ...state.battle, myCards: _myCards } });
        }
        await battleProvider.recruitEnemyCard(enemyCardId, cardId);
        RecruitAvailableTrue();


    }

    const selectCard = async (cardId: string) => {
        SummonLoadingTrue();
        const card = state.battle.myCards.find((card: any) => card.id == cardId);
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
        console.log("selectCard", card);
        await update({ battle: { ...state.battle, summonedCard: card }, summonedImgUrl: card.imgUrl });
        const result = await battleProvider.selectCard(cardId);
        if (result === null) return;
        const { judgement }: any = result.data;
        await update({ judgement });



        SummonLoadingFalse();
        if (judgement.battleResult == "false") {
            useNotificationStore.getState().showNotification("false", "error");
            const cardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
            const _battle = state.battle;
            _battle.myCards[cardIndex] = {
                id: (cardIndex + 1).toString(),
                name: "Summon to recruit",
                imgUrl: null
            };
            update({ battle: { ...state.battle, myCards: _battle.myCards, summonedCard: card }, summonedImgUrl: card.imgUrl });
        }



    }

    const _getBattle = async () => {
        const result = await battleProvider.getBattle();
        if (result.status === "failed") return;
        const battle = result.data;
        console.log("battle in _getBattle", battle);

        await update({ battle: {...state.battle, battle}, judgement: { ...state.judgement, battleResult: null, reason: null }, enemyImgUrl: battle?.enemyCard?.imgUrl, summonedImgUrl: battle?.summonedCard?.imgUrl });


        if (battle?.enemyCard && !battle.enemyCard.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.enemyCard.name, battle.enemyCard.id);
            if (battle.enemyCard.id == cardId) {
                battle.enemyCard.imgUrl = imgUrl;
                update({ enemyImgUrl: imgUrl, battle: { ...state.battle, enemyCard: { ...battle.enemyCard, imgUrl: imgUrl } } });
            }
        }

        if (battle?.summonedCard && !battle.summonedCard.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.summonedCard.name, battle.summonedCard.id);
            if (battle.summonedCard.id == cardId) {

                battle.summonedCard.imgUrl = imgUrl;
                update({ summonedImgUrl: imgUrl, battle: { ...state.battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
            }

        }

    }



    return {
        battle: state.battle,
        judgement: state.judgement,
        approaching: state.approaching,
        enemyImgUrl: state.enemyImgUrl,
        summonedImgUrl: state.summonedImgUrl,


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