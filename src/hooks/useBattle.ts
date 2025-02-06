import { useGlobalContext } from "../context";
import { battleProvider } from "../service";
import { useNotificationStore } from "./useNotification";
import useCards from "./useCards";
import useLoading from "./useLoading";

const useBattle = () => {
    const { state, update, updateWithFunction }: any = useGlobalContext();
    const { getCardImage } = useCards();
    const { RecruitAvailableTrue, RecruitAvailableFalse, SummonLoadingTrue, SummonLoadingFalse } = useLoading();

    const getInitBattle = async () => {
        // PageLoadingTrue();
        // EnemyLoadingTrue();
        const result = await battleProvider.getInitBattle();
        if (result === null) return;
        const _battle = result.data;
        update({ battle: _battle });
        // PageLoadingFalse();

        if (!_battle.enemyCard.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(_battle.enemyCard.name, _battle.enemyCard.id);
            if (_battle.enemyCard.id == cardId) {
                _battle.enemyCard.imgUrl = imgUrl;
                update({ battle: { ..._battle, enemyCard: { ..._battle.enemyCard, imgUrl: imgUrl } } });
            }
        }
        // EnemyLoadingFalse();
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
        SummonLoadingFalse();
        update({ battle: battle, judgement: judgement });

        RecruitAvailableTrue();
        
        if (!battle?.summonedCard?.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle?.summonedCard?.name, battle?.summonedCard?.id);
            if (battle?.summonedCard&&battle?.summonedCard?.id == cardId) {
                battle.summonedCard.imgUrl = imgUrl;
                update({ battle: { ...state.battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
            }

            let index = battle.myCards.findIndex((card: any) => card.id == cardId);
            if (index > -1) {
                battle.myCards[index].imgUrl = imgUrl;
                update({ battle: { ...state.battle, myCards: battle.myCards } });
            }
        }
    }

    const recruitCard = async (summonedCardId: string, replaceCardId: string) => {
        const result = await battleProvider.recruitCard(summonedCardId, replaceCardId);
        if (result === null) return;
        const summonedCard = state.battle.summonedCard;
        const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == replaceCardId);
        const _battle = state.battle;
        _battle.myCards[replaceCardIndex] = summonedCard;
        updateWithFunction((prevState: any) => ({ ...prevState, battle: { ...prevState.battle, myCards: _battle.myCards } }));
        RecruitAvailableFalse();
    }

    const tryAgainBattle = async () => {
        await _getBattle();
        RecruitAvailableFalse();
    }


    const nextRoundBattle = async () => {
        await _getBattle();
        RecruitAvailableFalse();
    }

    const sellCard = async (cardId: string) => {
        RecruitAvailableFalse();
        await battleProvider.sellCard(cardId);
        update({ battle : { ...state.battle, summonedCard : null } });
    }

    const recruitEnemyCard = async (enemyCardId: string, cardId: string) => {
        const enemyCard = state.battle.enemyCard;
        const replaceCardIndex = state.battle.myCards.findIndex((card: any) => card.id == cardId);
        const _battle = state.battle;
        _battle.myCards[replaceCardIndex] = enemyCard;
        updateWithFunction((prevState: any) => ({ ...prevState, battle: { ...prevState.battle, myCards: _battle.myCards } }));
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
        update({ battle: { ...state.battle, summonedCard: card } });
        // BattleLoadingTrue();
        const result = await battleProvider.selectCard(cardId);
        if (result === null) return;
        const { judgement }: any = result.data;
        // BattleLoadingFalse();
        update({ judgement });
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
            update({ battle: { ...state.battle, myCards: _battle.myCards, summonedCard: card } });
        }
    }

    const _getBattle = async () => {
        const result = await battleProvider.getBattle();
        if (result.status === "failed") return;
        const battle = result.data;
        update({ battle: battle, judgement: { ...state.judgement, battleResult: null, reason: null } });

        RecruitAvailableFalse();
        
        if (battle?.enemyCard&&!battle?.enemyCard?.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.enemyCard.name, battle.enemyCard.id);
            if (battle.enemyCard.id == cardId) {
                battle.enemyCard.imgUrl = imgUrl;
                update({ battle: { ...battle, enemyCard: { ...battle.enemyCard, imgUrl: imgUrl } } });
            }
        }
        
        if (battle?.summonedCard&&!battle?.summonedCard?.imgUrl) {
            const { imgUrl, cardId } = await getCardImage(battle.summonedCard.name, battle.summonedCard.id);
            if (battle.summonedCard.id == cardId) {
                battle.summonedCard.imgUrl = imgUrl;
                update({ battle: { ...battle, summonedCard: { ...battle.summonedCard, imgUrl: imgUrl } } });
            }
        }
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