import axios from "axios"
import { serverUrl, userProvider } from "./index"
import { useNotificationStore } from "../hooks/useNotification";

const cardProvider = {
    getCards: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/cards`);
        return response.data
    },

    getCardImage: async (cardName: string, cardId: string) => {
        console.log(cardName, cardId);
        const response = await axios.get(`${serverUrl}/card/img/${cardName}/${cardId}`);
        if(response.data.message == "Request failed with status code 429" || response.data.status == "failed"){
            useNotificationStore.getState().showNotification("image creater failed", "error");
            return null;
        }
        return response.data.data
    },
}

export default cardProvider