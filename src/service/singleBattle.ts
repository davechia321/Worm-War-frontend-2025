import axios from "axios"
import { serverUrl, userProvider } from "."
import { useNotificationStore } from "../hooks/useNotification"

const singleBattleProvider = {
    getInitBattle: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/singleBattle/init`)

        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },


    getBattle: async () => {
        console.log("getBattle");
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/singleBattle`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },

    summonCard: async () => {
        console.log("summonCard in frontend service");
        await userProvider.setSignature();
        const response = await axios.post(`${serverUrl}/singleBattle/summon`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    selectCard: async (cardId: string) => {
        console.log("selectCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/singleBattle/select`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitCard: async (summonedCardId: string, replaceCardId: string) => {
        console.log("recruitCard in frontend service");
        await userProvider.setSignature();
        const params = { summonedCardId, replaceCardId }
        const response = await axios.post(`${serverUrl}/singleBattle/recruit`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitEnemyCard: async (enemyCardId: string, cardId: string) => {
        console.log("recruitEnemyCard in frontend service");
        await userProvider.setSignature();
        const params = { enemyCardId, cardId }
        const response = await axios.post(`${serverUrl}/singleBattle/recruit/enemy`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    sellCard: async (cardId: string) => {
        console.log("sellCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/singleBattle/sell`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    deleteBattle: async () => {
        console.log("deleteBattle in frontend service");
        await userProvider.setSignature();
        const response = await axios.delete(`${serverUrl}/singleBattle`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    }
}


export default singleBattleProvider