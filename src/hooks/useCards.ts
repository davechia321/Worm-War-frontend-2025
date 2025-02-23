import { useGlobalContext } from "../context";
import { cardProvider } from "../service";
import { toast } from "react-toastify";


const useCards = () => {
    const { state, update }: any = useGlobalContext();

    // const getCards = async () => {
    //     try {
    //         const cards = await cardProvider.getCards();
    //         update({ cards });
    //     } catch (error: any) {
    //         // toast.error("Failed to get cards");
    //         toast.error(error.message);
    //         console.log(error.message);
    //     }
    // }



    const getCardImage = async (cardName: string, cardId: string) => {
        try {
            console.log("getCardImage", cardName, cardId);
            const cardImage = await cardProvider.getCardImage(cardName, cardId);
            return cardImage;

        } catch (error: any) {
            // toast.error("Failed to get card image");
            toast.error(error.message);
            console.log(error.message);
        }

    }


    
    return {
        cards: state.cards,
        // getCards,
        getCardImage,
    }
}

export default useCards;