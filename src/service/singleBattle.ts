import axios from "axios"
import { userProvider } from "."
import { config } from "../config"

const singleBattleProvider = {
    getInitBattle: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/singleBattle/init`)

        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },


    getBattle: async () => {
        console.log("getBattle");
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/singleBattle`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }

        return response.data.data;
    },

    summonCard: async () => {
        console.log("summonCard in frontend service");
        await userProvider.setSignature();
        const response = await axios.post(`${config.serverUrl}/singleBattle/summon`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    selectCard: async (cardId: string) => {
        console.log("selectCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${config.serverUrl}/singleBattle/select`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitCard: async (summonedCardId: string, replaceCardId: string) => {
        console.log("recruitCard in frontend service");
        await userProvider.setSignature();
        const params = { summonedCardId, replaceCardId }
        const response = await axios.post(`${config.serverUrl}/singleBattle/recruit`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },


    recruitEnemyCard: async (enemyCardId: string, cardId: string) => {
        console.log("recruitEnemyCard in frontend service");
        await userProvider.setSignature();
        const params = { enemyCardId, cardId }
        const response = await axios.post(`${config.serverUrl}/singleBattle/recruit/enemy`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    sellCard: async (cardId: string) => {
        console.log("sellCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${config.serverUrl}/singleBattle/sell`, params)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    deleteBattle: async () => {
        console.log("deleteBattle in frontend service");
        await userProvider.setSignature();
        const response = await axios.delete(`${config.serverUrl}/singleBattle`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message);
        }
        return response.data.data;
    },

    getBackgroundImg : async (level: number) => {
        console.log("getBackgroundImg in frontend service");
        await userProvider.setSignature();
        const response = await axios.get(`${config.serverUrl}/singleBattle/getBackground/${level}`)
        if(response.data.status === "failed") {
            throw new Error(response.data.message)
        }

        return response.data.data
    }
}


export default singleBattleProvider