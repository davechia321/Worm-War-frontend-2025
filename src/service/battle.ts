import axios from "axios"
import { serverUrl, userProvider } from "."
import { useNotificationStore } from "../hooks/useNotification"

const battleProvider = {
    getInitBattle: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/battle/init`)

        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },


    getBattle: async () => {
        console.log("getBattle");
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/battle`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },

    summonCard: async () => {
        console.log("summonCard in frontend service");
        await userProvider.setSignature();
        const response = await axios.post(`${serverUrl}/battle/summon`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    selectCard: async (cardId: string) => {
        console.log("selectCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/battle/select`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitCard: async (summonedCardId: string, replaceCardId: string) => {
        console.log("recruitCard in frontend service");
        await userProvider.setSignature();
        const params = { summonedCardId, replaceCardId }
        const response = await axios.post(`${serverUrl}/battle/recruit`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitEnemyCard: async (enemyCardId: string, cardId: string) => {
        console.log("recruitEnemyCard in frontend service");
        await userProvider.setSignature();
        const params = { enemyCardId, cardId }
        const response = await axios.post(`${serverUrl}/battle/recruit/enemy`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    sellCard: async (cardId: string) => {
        console.log("sellCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/battle/sell`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    }
}


export default battleProvider