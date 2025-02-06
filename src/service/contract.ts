import { serverUrl, userProvider } from ".";
import axios from "axios";
import { useNotificationStore } from "../hooks/useNotification";



const contractProvider = {

    getNFTCards: async () => {
        await userProvider.setSignature();
        const result = await axios.get(`${serverUrl}/contract/getNFTCards`);
        if (result.data) {
            if (result.data.status === "failed") {
                useNotificationStore.getState().showNotification(result.data.message, 'error');
                return null;
            }
        }
        return result.data;
    },



    makeNFTCard: async (cardId: string) => {

        await userProvider.setSignature();
        const result = await axios.post(`${serverUrl}/contract/makeNFTCard`, { cardId });
        if (result.data) {
            if (result.data.status === "failed") {
                useNotificationStore.getState().showNotification(result.data.message, 'error');
                return null;
            }
        }
        return result.data;
    },

    getSignature: async (cardId: string) => {
        await userProvider.setSignature();
        const result = await axios.get(`${serverUrl}/contract/getSignature/${cardId}`);
        return result.data;
    }




}



export default contractProvider;