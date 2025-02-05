import { useGlobalContext } from "../context";
import { cardProvider } from "../service";

const useCards = () => {
    const { state, update }: any = useGlobalContext();

    const getCards = async () => {
        const cards = await cardProvider.getCards();
        update({ cards });
    }

    const getCardImage = async (cardName: string, cardId: string) => {
        console.log("getCardImage", cardName, cardId);
        const cardImage = await cardProvider.getCardImage(cardName, cardId);
        return cardImage;
    }
    
    return {
        cards: state.cards,
        getCards,
        getCardImage,
    }
}

export default useCards;