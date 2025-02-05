import axios from "axios"
import { serverUrl, userProvider } from "."
import { useNotificationStore } from "../hooks/useNotification"

const battleProvider = {
    getInitBattle: async () => {
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/battle/init`)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    getBattle: async () => {
        console.log("getBattle");
        await userProvider.setSignature();
        const response = await axios.get(`${serverUrl}/battle`)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    summonCard: async () => {
        console.log("summonCard in frontend service");
        await userProvider.setSignature();
        const response = await axios.post(`${serverUrl}/battle/summon`)
        if(response.data) {

            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    selectCard: async (cardId: string) => {
        console.log("selectCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/battle/select`, params)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    recruitCard: async (summonedCardId: string, replaceCardId: string) => {
        console.log("recruitCard in frontend service");
        await userProvider.setSignature();
        const params = { summonedCardId, replaceCardId }
        const response = await axios.post(`${serverUrl}/battle/recruit`, params)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    recruitEnemyCard: async (enemyCardId: string, cardId: string) => {
        console.log("recruitEnemyCard in frontend service");
        await userProvider.setSignature();
        const params = { enemyCardId, cardId }
        const response = await axios.post(`${serverUrl}/battle/recruit/enemy`, params)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    },

    sellCard: async (cardId: string) => {
        console.log("sellCard in frontend service");
        await userProvider.setSignature();
        const params = { cardId }
        const response = await axios.post(`${serverUrl}/battle/sell`, params)
        if(response.data) {
            if (response.data.status === "failed") {
                useNotificationStore.getState().showNotification(response.data.message, 'error');
                return null;
            } else {
                useNotificationStore.getState().showNotification(response.data.message, 'success');
                return response.data;
            }
        }
        return null;
    }
}

export default battleProvider